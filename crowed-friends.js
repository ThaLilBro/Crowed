(function () {
  'use strict';

  var LOCAL_STORAGE_PREFIX = 'crowed_friends_local_v1_';
  var FETCH_TIMEOUT_MS = 4500;
  var POLL_INTERVAL_MS = 20000;

  var state = {
    uid: '',
    isLocal: false,
    syncing: false,
    lastSyncedAt: 0,
    friends: [],  // [{ uid, username, displayName, photoURL, bio, passportCode, since }]
    incoming: [], // [{ uid, username, displayName, photoURL, bio, passportCode, sentAt }]
    outgoing: []  // [{ uid, username, displayName, photoURL, bio, passportCode, sentAt }]
  };

  var pollTimerId = 0;

  function getRtdbBaseUrl() {
    if (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG.firebaseDatabaseURL) {
      return String(CLOUD_CONFIG.firebaseDatabaseURL).replace(/\/+$/, '');
    }
    return '';
  }

  function getCurrentProfile() {
    if (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function') {
      return window.CrowedAuth.getActiveProfile();
    }
    return null;
  }

  function cleanHandleKey(raw) {
    return String(raw || '')
      .trim()
      .replace(/^@+/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '');
  }

  function normalizePassportCode(raw) {
    var clean = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (/^CRW\d{4,8}$/.test(clean)) {
      return 'CRW-' + clean.slice(3);
    }
    return clean;
  }

  function fetchWithTimeout(url, options) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options || {});
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        try { controller.abort(); } catch (e) {}
      }, FETCH_TIMEOUT_MS);
    }
    return fetch(url, opts)
      .then(function (res) {
        if (timer) clearTimeout(timer);
        return res;
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function rtdbGet(path) {
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(null);
    return fetchWithTimeout(base + path + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function rtdbPut(path, payload) {
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(false);
    return fetchWithTimeout(base + path + '.json', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return Boolean(r && r.ok); })
      .catch(function () { return false; });
  }

  function rtdbDelete(path) {
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(false);
    return fetchWithTimeout(base + path + '.json', {
      method: 'DELETE'
    })
      .then(function (r) { return Boolean(r && r.ok); })
      .catch(function () { return false; });
  }

  function getLocalStoreKey(uid) {
    return LOCAL_STORAGE_PREFIX + String(uid || 'guest');
  }

  function readLocalStore(uid) {
    if (!uid) return { friends: {}, incoming: {}, outgoing: {} };
    try {
      var raw = localStorage.getItem(getLocalStoreKey(uid));
      if (!raw) return { friends: {}, incoming: {}, outgoing: {} };
      var parsed = JSON.parse(raw);
      return {
        friends: (parsed && parsed.friends && typeof parsed.friends === 'object') ? parsed.friends : {},
        incoming: (parsed && parsed.incoming && typeof parsed.incoming === 'object') ? parsed.incoming : {},
        outgoing: (parsed && parsed.outgoing && typeof parsed.outgoing === 'object') ? parsed.outgoing : {}
      };
    } catch (e) {
      return { friends: {}, incoming: {}, outgoing: {} };
    }
  }

  function writeLocalStore(uid, data) {
    if (!uid) return;
    try {
      localStorage.setItem(getLocalStoreKey(uid), JSON.stringify({
        friends: data.friends || {},
        incoming: data.incoming || {},
        outgoing: data.outgoing || {}
      }));
    } catch (e) {}
  }

  function mapToSortedArray(obj, timeField) {
    if (!obj || typeof obj !== 'object') return [];
    return Object.keys(obj)
      .map(function (key) {
        var rec = obj[key];
        if (!rec || typeof rec !== 'object') return null;
        return Object.assign({ uid: rec.uid || key }, rec);
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return Number(b[timeField] || 0) - Number(a[timeField] || 0);
      });
  }

  function toPublicSummary(profile) {
    if (!profile) return null;
    return {
      uid: String(profile.uid || ''),
      username: String(profile.username || '@comensal'),
      displayName: String(profile.displayName || profile.username || 'Comensal Crowed'),
      photoURL: String(profile.photoURL || ''),
      bio: String(profile.bio || ''),
      passportCode: String(profile.passportCode || '')
    };
  }

  function notifyFriendsUpdated() {
    if (window.CrowedHub && typeof window.CrowedHub.render === 'function') {
      window.CrowedHub.render();
    }
    if (typeof window.refreshCrowedProfileUI === 'function') {
      window.refreshCrowedProfileUI();
    }
  }

  function clearState(silent) {
    state.uid = '';
    state.isLocal = false;
    state.syncing = false;
    state.lastSyncedAt = 0;
    state.friends = [];
    state.incoming = [];
    state.outgoing = [];
    if (!silent) notifyFriendsUpdated();
  }

  function sync(force) {
    var me = getCurrentProfile();
    if (!me || !me.uid) {
      clearState(true);
      return Promise.resolve(getState());
    }

    var isLocal = String(me.uid).indexOf('local_') === 0;
    state.uid = me.uid;
    state.isLocal = isLocal;

    if (isLocal) {
      var localData = readLocalStore(me.uid);
      state.friends = mapToSortedArray(localData.friends, 'since');
      state.incoming = mapToSortedArray(localData.incoming, 'sentAt');
      state.outgoing = mapToSortedArray(localData.outgoing, 'sentAt');
      state.lastSyncedAt = Date.now();
      state.syncing = false;
      notifyFriendsUpdated();
      return Promise.resolve(getState());
    }

    if (!force && state.syncing) {
      return Promise.resolve(getState());
    }

    var now = Date.now();
    if (!force && state.lastSyncedAt && (now - state.lastSyncedAt) < 4000) {
      return Promise.resolve(getState());
    }

    state.syncing = true;
    var uidEnc = encodeURIComponent(me.uid);

    return Promise.all([
      rtdbGet('/crowed_friends/' + uidEnc),
      rtdbGet('/crowed_friend_requests/' + uidEnc),
      rtdbGet('/crowed_friend_requests_sent/' + uidEnc)
    ])
      .then(function (results) {
        if (!getCurrentProfile() || getCurrentProfile().uid !== me.uid) {
          return getState();
        }
        state.friends = mapToSortedArray(results[0], 'since');
        state.incoming = mapToSortedArray(results[1], 'sentAt');
        state.outgoing = mapToSortedArray(results[2], 'sentAt');
        state.lastSyncedAt = Date.now();
        state.syncing = false;
        notifyFriendsUpdated();
        return getState();
      })
      .catch(function () {
        state.syncing = false;
        return getState();
      });
  }

  function onAuthChanged() {
    var me = getCurrentProfile();
    if (!me || !me.uid) {
      clearState(false);
      return;
    }
    sync(true);
  }

  function getRelation(targetUid) {
    var me = getCurrentProfile();
    if (!me || !me.uid) return 'guest';
    if (!targetUid) return 'none';
    if (String(targetUid) === String(me.uid)) return 'self';
    if (state.friends.some(function (f) { return f.uid === targetUid; })) return 'friend';
    if (state.incoming.some(function (r) { return r.uid === targetUid; })) return 'incoming';
    if (state.outgoing.some(function (r) { return r.uid === targetUid; })) return 'outgoing';
    return 'none';
  }

  function searchByHandle(rawQuery) {
    var raw = String(rawQuery || '').trim();
    if (!raw) {
      return Promise.resolve({ ok: false, reason: 'invalid' });
    }

    var isPassport = /^crw[-_ ]?\d{4,8}$/i.test(raw);
    var lookupPromise;

    if (isPassport) {
      var code = normalizePassportCode(raw);
      lookupPromise = rtdbGet('/crowed_passports/' + encodeURIComponent(code));
    } else {
      var handleKey = cleanHandleKey(raw);
      if (!handleKey || handleKey.length < 3) {
        return Promise.resolve({ ok: false, reason: 'invalid' });
      }
      lookupPromise = rtdbGet('/crowed_usernames/' + encodeURIComponent(handleKey));
    }

    return lookupPromise.then(function (indexRecord) {
      if (!indexRecord || !indexRecord.uid) {
        // Si está en sesión local y busca su propio @username o passport, devolverlo
        var me = getCurrentProfile();
        if (me) {
          var myHandle = cleanHandleKey(me.username);
          var qHandle = cleanHandleKey(raw);
          var myPassport = normalizePassportCode(me.passportCode);
          if ((qHandle && myHandle === qHandle) || (isPassport && myPassport === normalizePassportCode(raw))) {
            return {
              ok: true,
              profile: toPublicSummary(me),
              relation: 'self'
            };
          }
        }
        return { ok: false, reason: 'not_found' };
      }

      return rtdbGet('/crowed_users/' + encodeURIComponent(indexRecord.uid))
        .then(function (userDoc) {
          var profile = toPublicSummary(userDoc || {
            uid: indexRecord.uid,
            username: indexRecord.username || ('@' + cleanHandleKey(raw)),
            displayName: indexRecord.username || 'Comensal Crowed',
            passportCode: indexRecord.passportCode || ''
          });
          return {
            ok: true,
            profile: profile,
            relation: getRelation(profile.uid)
          };
        });
    });
  }

  function requireSignedInForAction() {
    var me = getCurrentProfile();
    if (me && me.uid) return me;
    if (typeof showToast === 'function') {
      showToast('Inicia sesión para agregar amigos en Crowed.');
    }
    if (window.CrowedAuth && typeof window.CrowedAuth.openModal === 'function') {
      window.CrowedAuth.openModal('login');
    }
    return null;
  }

  function sendRequest(targetProfile) {
    var me = requireSignedInForAction();
    if (!me) return Promise.resolve({ ok: false, reason: 'auth' });
    var target = toPublicSummary(targetProfile);
    if (!target || !target.uid || target.uid === me.uid) {
      return Promise.resolve({ ok: false, reason: 'invalid' });
    }

    var rel = getRelation(target.uid);
    if (rel === 'friend' || rel === 'outgoing') {
      return Promise.resolve({ ok: true, relation: rel });
    }
    if (rel === 'incoming') {
      return acceptRequest(target.uid);
    }

    var now = Date.now();
    var incomingPayload = Object.assign(toPublicSummary(me), { sentAt: now });
    var outgoingPayload = Object.assign(target, { sentAt: now });

    // Actualización optimista
    state.outgoing = [outgoingPayload].concat(state.outgoing.filter(function (x) { return x.uid !== target.uid; }));
    notifyFriendsUpdated();

    if (String(me.uid).indexOf('local_') === 0) {
      var localData = readLocalStore(me.uid);
      localData.outgoing[target.uid] = outgoingPayload;
      writeLocalStore(me.uid, localData);
      if (typeof showToast === 'function') showToast('Solicitud enviada a ' + target.username);
      return Promise.resolve({ ok: true, relation: 'outgoing' });
    }

    var myEnc = encodeURIComponent(me.uid);
    var targetEnc = encodeURIComponent(target.uid);

    return Promise.all([
      rtdbPut('/crowed_friend_requests/' + targetEnc + '/' + myEnc, incomingPayload),
      rtdbPut('/crowed_friend_requests_sent/' + myEnc + '/' + targetEnc, outgoingPayload)
    ]).then(function () {
      if (typeof showToast === 'function') showToast('Solicitud enviada a ' + target.username);
      return { ok: true, relation: 'outgoing' };
    });
  }

  function acceptRequest(fromUid) {
    var me = requireSignedInForAction();
    if (!me) return Promise.resolve({ ok: false, reason: 'auth' });
    var req = state.incoming.find(function (r) { return r.uid === fromUid; });
    if (!req) return Promise.resolve({ ok: false, reason: 'not_found' });

    var now = Date.now();
    var friendForMe = Object.assign(toPublicSummary(req), { since: now });
    var meForFriend = Object.assign(toPublicSummary(me), { since: now });

    // Actualización optimista
    state.incoming = state.incoming.filter(function (r) { return r.uid !== fromUid; });
    state.outgoing = state.outgoing.filter(function (r) { return r.uid !== fromUid; });
    state.friends = [friendForMe].concat(state.friends.filter(function (f) { return f.uid !== fromUid; }));
    notifyFriendsUpdated();

    if (String(me.uid).indexOf('local_') === 0) {
      var localData = readLocalStore(me.uid);
      delete localData.incoming[fromUid];
      delete localData.outgoing[fromUid];
      localData.friends[fromUid] = friendForMe;
      writeLocalStore(me.uid, localData);
      if (typeof showToast === 'function') showToast('Ahora tú y ' + req.username + ' son amigos');
      return Promise.resolve({ ok: true });
    }

    var myEnc = encodeURIComponent(me.uid);
    var otherEnc = encodeURIComponent(fromUid);

    return Promise.all([
      rtdbPut('/crowed_friends/' + myEnc + '/' + otherEnc, friendForMe),
      rtdbPut('/crowed_friends/' + otherEnc + '/' + myEnc, meForFriend),
      rtdbDelete('/crowed_friend_requests/' + myEnc + '/' + otherEnc),
      rtdbDelete('/crowed_friend_requests_sent/' + otherEnc + '/' + myEnc)
    ]).then(function () {
      if (typeof showToast === 'function') showToast('Ahora tú y ' + req.username + ' son amigos');
      return { ok: true };
    });
  }

  function declineRequest(fromUid) {
    var me = requireSignedInForAction();
    if (!me) return Promise.resolve({ ok: false, reason: 'auth' });

    state.incoming = state.incoming.filter(function (r) { return r.uid !== fromUid; });
    notifyFriendsUpdated();

    if (String(me.uid).indexOf('local_') === 0) {
      var localData = readLocalStore(me.uid);
      delete localData.incoming[fromUid];
      writeLocalStore(me.uid, localData);
      if (typeof showToast === 'function') showToast('Solicitud rechazada');
      return Promise.resolve({ ok: true });
    }

    var myEnc = encodeURIComponent(me.uid);
    var otherEnc = encodeURIComponent(fromUid);

    return Promise.all([
      rtdbDelete('/crowed_friend_requests/' + myEnc + '/' + otherEnc),
      rtdbDelete('/crowed_friend_requests_sent/' + otherEnc + '/' + myEnc)
    ]).then(function () {
      if (typeof showToast === 'function') showToast('Solicitud rechazada');
      return { ok: true };
    });
  }

  function cancelRequest(targetUid) {
    var me = requireSignedInForAction();
    if (!me) return Promise.resolve({ ok: false, reason: 'auth' });

    state.outgoing = state.outgoing.filter(function (r) { return r.uid !== targetUid; });
    notifyFriendsUpdated();

    if (String(me.uid).indexOf('local_') === 0) {
      var localData = readLocalStore(me.uid);
      delete localData.outgoing[targetUid];
      writeLocalStore(me.uid, localData);
      if (typeof showToast === 'function') showToast('Solicitud cancelada');
      return Promise.resolve({ ok: true });
    }

    var myEnc = encodeURIComponent(me.uid);
    var targetEnc = encodeURIComponent(targetUid);

    return Promise.all([
      rtdbDelete('/crowed_friend_requests/' + targetEnc + '/' + myEnc),
      rtdbDelete('/crowed_friend_requests_sent/' + myEnc + '/' + targetEnc)
    ]).then(function () {
      if (typeof showToast === 'function') showToast('Solicitud cancelada');
      return { ok: true };
    });
  }

  function removeFriend(friendUid) {
    var me = requireSignedInForAction();
    if (!me) return Promise.resolve({ ok: false, reason: 'auth' });

    var existing = state.friends.find(function (f) { return f.uid === friendUid; });
    state.friends = state.friends.filter(function (f) { return f.uid !== friendUid; });
    notifyFriendsUpdated();

    if (String(me.uid).indexOf('local_') === 0) {
      var localData = readLocalStore(me.uid);
      delete localData.friends[friendUid];
      writeLocalStore(me.uid, localData);
      if (typeof showToast === 'function') showToast((existing ? existing.username : 'Usuario') + ' eliminado de tus amigos');
      return Promise.resolve({ ok: true });
    }

    var myEnc = encodeURIComponent(me.uid);
    var friendEnc = encodeURIComponent(friendUid);

    return Promise.all([
      rtdbDelete('/crowed_friends/' + myEnc + '/' + friendEnc),
      rtdbDelete('/crowed_friends/' + friendEnc + '/' + myEnc)
    ]).then(function () {
      if (typeof showToast === 'function') showToast((existing ? existing.username : 'Usuario') + ' eliminado de tus amigos');
      return { ok: true };
    });
  }

  function getState() {
    return {
      uid: state.uid,
      isLocal: state.isLocal,
      syncing: state.syncing,
      friends: state.friends.slice(),
      incoming: state.incoming.slice(),
      outgoing: state.outgoing.slice()
    };
  }

  function getCounts() {
    return {
      friends: state.friends.length,
      incoming: state.incoming.length,
      outgoing: state.outgoing.length
    };
  }

  function bootFriends() {
    var me = getCurrentProfile();
    if (me && me.uid) {
      sync(true);
    }

    if (!pollTimerId) {
      pollTimerId = setInterval(function () {
        var cur = getCurrentProfile();
        if (!cur || !cur.uid) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        if (typeof currentView !== 'undefined' && currentView === 'hub') {
          sync(false);
        }
      }, POLL_INTERVAL_MS);
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('focus', function () {
        var cur = getCurrentProfile();
        if (cur && cur.uid) sync(false);
      });
    }
  }

  window.CrowedFriends = {
    sync: sync,
    onAuthChanged: onAuthChanged,
    searchByHandle: searchByHandle,
    sendRequest: sendRequest,
    acceptRequest: acceptRequest,
    declineRequest: declineRequest,
    cancelRequest: cancelRequest,
    removeFriend: removeFriend,
    getRelation: getRelation,
    getState: getState,
    getCounts: getCounts
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootFriends);
  } else {
    bootFriends();
  }
})();
