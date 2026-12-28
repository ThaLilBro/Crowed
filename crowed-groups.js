(function () {
  'use strict';

  var LOCAL_GROUPS_PREFIX = 'crowed_groups_local_v1_';
  var LOCAL_MSGS_PREFIX = 'crowed_group_msgs_local_v1_';
  var FETCH_TIMEOUT_MS = 5000;
  var CHAT_FALLBACK_POLL_MS = 1500;

  var CG_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    thumb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>'
  };

  var SHARE_VENUES = [
    { slug: 'escandon', name: 'Escandón', cuisine: 'Tacos y Hot Dogs', zone: 'Col. Escandón', live: true },
    { slug: 'tacos-rey', name: 'Tacos Rey', cuisine: 'Taquería Tradicional', zone: 'Roma Norte', live: false },
    { slug: 'cafe-onda', name: 'Café Onda', cuisine: 'Café de Especialidad', zone: 'Col. Juárez', live: false },
    { slug: 'bistro-roma', name: 'Bistro Roma', cuisine: 'Fuego & Brasa', zone: 'Roma Sur', live: false },
    { slug: 'ramen-ko', name: 'Ramen Kō', cuisine: 'Izakaya Nocturno', zone: 'Cuauhtémoc', live: false },
    { slug: 'barra-pacifico', name: 'Barra Pacífico', cuisine: 'Aguachile & Tostadas', zone: 'Narvarte', live: false }
  ];

  var DEFAULT_SHARE_DISHES = [
    { id: 'taco_bistec', name: 'Taco de bistec', price: 28, slug: 'escandon', place: 'Escandón' },
    { id: 'taco_longaniza', name: 'Taco de longaniza', price: 28, slug: 'escandon', place: 'Escandón' },
    { id: 'gringa_bistec', name: 'Gringa de bistec', price: 60, slug: 'escandon', place: 'Escandón' },
    { id: 'alambre_bistec', name: 'Alambre de bistec', price: 165, slug: 'escandon', place: 'Escandón' },
    { id: 'hotdog_tocino', name: 'Hot dog con tocino', price: 45, slug: 'escandon', place: 'Escandón' }
  ];

  function getShareDishes() {
    if (typeof PINCH_MENU_ITEMS !== 'undefined' && Array.isArray(PINCH_MENU_ITEMS) && PINCH_MENU_ITEMS.length) {
      return PINCH_MENU_ITEMS.slice(0, 8).map(function (it) {
        return { id: it.id, name: it.name, price: Number(it.price || 0), slug: 'escandon', place: 'Escandón' };
      });
    }
    return DEFAULT_SHARE_DISHES;
  }

  var state = {
    uid: '',
    groups: [],
    loading: false,
    showCreateForm: false,
    activeGroupId: '',
    messages: [],
    chatOpen: false,
    showAddMember: false,
    addMemberStatus: '',
    showSharePanel: false,
    shareTab: 'venues', // 'venues' | 'dishes' | 'order'
    activeOrderId: '', // id of group order when user is browsing menu or adding a round
    roundBuilderOrderId: '', // id of group order with inline quick-round picker open
    roundDraftItems: {}, // { dishId: qty }
    payPanelOrderId: '', // id of group order with payment panel open
    groupOrders: {} // { [orderId]: orderObj }
  };

  var chatPollTimer = 0;
  var chatEventSource = null;
  var chatLiveConnected = false;
  var chatMessagesMap = {};

  function esc(v) {
    if (typeof window.escapeHTML === 'function') return window.escapeHTML(v);
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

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

  function getFriendsList() {
    if (window.CrowedFriends && typeof window.CrowedFriends.getState === 'function') {
      return window.CrowedFriends.getState().friends || [];
    }
    return [];
  }

  function fetchWithTimeout(url, options) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options || {});
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        try { controller.abort(); } catch (_) {}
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
    return fetchWithTimeout(base + path + '.json', { method: 'DELETE' })
      .then(function (r) { return Boolean(r && r.ok); })
      .catch(function () { return false; });
  }

  function saveLocalGroups(uid, list) {
    try {
      localStorage.setItem(LOCAL_GROUPS_PREFIX + uid, JSON.stringify(list || []));
    } catch (_) {}
  }

  function loadLocalGroups(uid) {
    try {
      var raw = localStorage.getItem(LOCAL_GROUPS_PREFIX + uid);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveLocalMessages(groupId, list) {
    try {
      localStorage.setItem(LOCAL_MSGS_PREFIX + groupId, JSON.stringify(list || []));
    } catch (_) {}
  }

  function loadLocalMessages(groupId) {
    try {
      var raw = localStorage.getItem(LOCAL_MSGS_PREFIX + groupId);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function formatShortTime(ts) {
    if (!ts) return '';
    try {
      var d = new Date(ts);
      var h = String(d.getHours()).padStart(2, '0');
      var m = String(d.getMinutes()).padStart(2, '0');
      return h + ':' + m;
    } catch (_) {
      return '';
    }
  }

  function getInitials(name) {
    var clean = String(name || 'G').trim().replace(/^@/, '');
    var parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase() || 'G';
  }

  function notifyHubRender() {
    if (window.CrowedHub && typeof window.CrowedHub.render === 'function') {
      window.CrowedHub.render();
    }
  }

  function syncGroupsFromCloud(forceRender) {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid) {
      state.uid = '';
      state.groups = [];
      return Promise.resolve([]);
    }
    state.uid = prof.uid;
    if (!state.groups.length) {
      state.groups = loadLocalGroups(prof.uid);
    }
    if (!getRtdbBaseUrl()) {
      if (forceRender) notifyHubRender();
      return Promise.resolve(state.groups);
    }

    state.loading = true;
    return rtdbGet('/crowed_user_groups/' + encodeURIComponent(prof.uid)).then(function (indexObj) {
      var ids = indexObj && typeof indexObj === 'object' ? Object.keys(indexObj) : [];
      if (!ids.length) {
        state.groups = [];
        state.loading = false;
        saveLocalGroups(prof.uid, []);
        if (forceRender) notifyHubRender();
        return [];
      }
      return Promise.all(ids.map(function (gid) {
        return rtdbGet('/crowed_groups/' + encodeURIComponent(gid));
      })).then(function (rows) {
        var list = rows.filter(function (g) { return g && g.id; });
        list.sort(function (a, b) { return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0); });
        state.groups = list;
        state.loading = false;
        saveLocalGroups(prof.uid, list);
        if (forceRender) notifyHubRender();
        if (state.chatOpen && state.activeGroupId) renderChatSheet();
        return list;
      });
    });
  }

  function rebuildMessagesFromMap(groupId) {
    var list = [];
    Object.keys(chatMessagesMap).forEach(function (k) {
      var m = chatMessagesMap[k];
      if (m && (m.text || m.type)) {
        if (!m.id) m.id = k;
        list.push(m);
      }
    });
    list.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
    var prevLen = state.messages.length;
    var prevLastId = prevLen ? state.messages[prevLen - 1].id : '';
    state.messages = list.slice(-150);
    var newLastId = state.messages.length ? state.messages[state.messages.length - 1].id : '';
    saveLocalMessages(groupId, state.messages);
    return state.messages.length > prevLen || newLastId !== prevLastId;
  }

  function updateFeedOnly(scrollToBottom) {
    var feed = document.getElementById('cg-chat-feed');
    if (!feed) {
      renderChatSheet(scrollToBottom);
      return;
    }
    var nearBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 120;
    var prof = getCurrentProfile();
    feed.innerHTML = buildMessagesInnerHtml(prof);
    if (scrollToBottom || nearBottom) {
      feed.scrollTop = feed.scrollHeight;
    }
    var dot = document.getElementById('cg-live-dot');
    if (dot) dot.classList.toggle('is-live', chatLiveConnected);
  }

  function fetchGroupMessages(groupId, shouldScrollBottom) {
    if (!groupId) return Promise.resolve([]);
    if (!getRtdbBaseUrl()) {
      state.messages = loadLocalMessages(groupId);
      if (state.chatOpen) updateFeedOnly(shouldScrollBottom);
      return Promise.resolve(state.messages);
    }
    return rtdbGet('/crowed_group_messages/' + encodeURIComponent(groupId)).then(function (obj) {
      if (state.activeGroupId !== groupId) return state.messages;
      var pendingMine = {};
      state.messages.forEach(function (m) {
        if (m && m.pending && m.id) pendingMine[m.id] = m;
      });
      chatMessagesMap = (obj && typeof obj === 'object') ? Object.assign({}, obj) : {};
      Object.keys(pendingMine).forEach(function (pid) {
        if (!chatMessagesMap[pid]) chatMessagesMap[pid] = pendingMine[pid];
      });
      var hasNew = rebuildMessagesFromMap(groupId);
      if (state.chatOpen && state.activeGroupId === groupId) {
        updateFeedOnly(shouldScrollBottom || hasNew);
        syncOrdersForMessages(state.messages);
      }
      return state.messages;
    });
  }

  function handleSsePayload(groupId, rawData) {
    if (!state.chatOpen || state.activeGroupId !== groupId) return;
    var payload;
    try { payload = JSON.parse(rawData); } catch (_) { return; }
    if (!payload || typeof payload !== 'object') return;
    var path = String(payload.path || '/');
    var data = payload.data;

    if (path === '/') {
      var pendingMine = {};
      state.messages.forEach(function (m) {
        if (m && m.pending && m.id) pendingMine[m.id] = m;
      });
      chatMessagesMap = (data && typeof data === 'object') ? Object.assign({}, data) : {};
      Object.keys(pendingMine).forEach(function (pid) {
        if (!chatMessagesMap[pid]) chatMessagesMap[pid] = pendingMine[pid];
      });
    } else {
      var parts = path.replace(/^\/+/, '').split('/').filter(Boolean);
      if (parts.length === 1) {
        var mid = parts[0];
        if (data === null) {
          delete chatMessagesMap[mid];
        } else if (data && typeof data === 'object') {
          chatMessagesMap[mid] = Object.assign({}, data, { pending: false });
        }
      } else if (parts.length === 3 && parts[1] === 'votes') {
        var vmId = parts[0];
        var vUid = parts[2];
        if (chatMessagesMap[vmId]) {
          chatMessagesMap[vmId].votes = chatMessagesMap[vmId].votes && typeof chatMessagesMap[vmId].votes === 'object'
            ? chatMessagesMap[vmId].votes
            : {};
          if (data) chatMessagesMap[vmId].votes[vUid] = true;
          else delete chatMessagesMap[vmId].votes[vUid];
        }
      }
    }

    var hasNew = rebuildMessagesFromMap(groupId);
    updateFeedOnly(hasNew);
  }

  function startChatStream(groupId) {
    stopChatStream();
    var base = getRtdbBaseUrl();
    if (!base || typeof window.EventSource !== 'function') {
      chatLiveConnected = false;
      startChatPolling();
      return;
    }

    try {
      var url = base + '/crowed_group_messages/' + encodeURIComponent(groupId) + '.json';
      chatEventSource = new window.EventSource(url);
      chatEventSource.addEventListener('open', function () {
        chatLiveConnected = true;
        var dot = document.getElementById('cg-live-dot');
        if (dot) dot.classList.add('is-live');
        if (chatPollTimer) {
          clearInterval(chatPollTimer);
          chatPollTimer = 0;
        }
      });
      chatEventSource.addEventListener('put', function (ev) {
        chatLiveConnected = true;
        handleSsePayload(groupId, ev.data);
      });
      chatEventSource.addEventListener('patch', function (ev) {
        chatLiveConnected = true;
        handleSsePayload(groupId, ev.data);
      });
      chatEventSource.addEventListener('error', function () {
        chatLiveConnected = false;
        var dot = document.getElementById('cg-live-dot');
        if (dot) dot.classList.remove('is-live');
        if (!chatPollTimer && state.chatOpen && state.activeGroupId === groupId) {
          startChatPolling();
        }
      });
    } catch (_) {
      chatLiveConnected = false;
      startChatPolling();
    }
  }

  function stopChatStream() {
    if (chatEventSource) {
      try { chatEventSource.close(); } catch (_) {}
      chatEventSource = null;
    }
    chatLiveConnected = false;
    stopChatPolling();
  }

  function startChatPolling() {
    stopChatPolling();
    chatPollTimer = setInterval(function () {
      if (!state.chatOpen || !state.activeGroupId) {
        stopChatPolling();
        return;
      }
      fetchGroupMessages(state.activeGroupId, false);
    }, CHAT_FALLBACK_POLL_MS);
  }

  function stopChatPolling() {
    if (chatPollTimer) {
      clearInterval(chatPollTimer);
      chatPollTimer = 0;
    }
  }

  function toggleCreateForm(forceVal) {
    state.showCreateForm = typeof forceVal === 'boolean' ? forceVal : !state.showCreateForm;
    notifyHubRender();
    if (state.showCreateForm) {
      setTimeout(function () {
        var inp = document.getElementById('cg-new-group-name');
        if (inp) inp.focus();
      }, 40);
    }
  }

  function submitCreateGroup() {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid) {
      if (window.CrowedAuth) window.CrowedAuth.openModal('login');
      return;
    }
    var nameEl = document.getElementById('cg-new-group-name');
    var descEl = document.getElementById('cg-new-group-desc');
    var name = nameEl ? nameEl.value.trim() : '';
    var desc = descEl ? descEl.value.trim() : '';
    if (!name) {
      if (typeof showToast === 'function') showToast('Escribe un nombre para el grupo');
      if (nameEl) nameEl.focus();
      return;
    }

    var now = Date.now();
    var gid = 'grp_' + now.toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    var members = {};
    members[prof.uid] = {
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro Crowed',
      photoURL: prof.photoURL || '',
      joinedAt: now
    };

    var friends = getFriendsList();
    var checks = document.querySelectorAll('.cg-friend-check:checked');
    checks.forEach(function (chk) {
      var fuid = chk.getAttribute('data-uid');
      var f = friends.find(function (x) { return x.uid === fuid; });
      if (f && f.uid) {
        members[f.uid] = {
          uid: f.uid,
          username: f.username || '@amigo',
          displayName: f.displayName || 'Amigo',
          photoURL: f.photoURL || '',
          joinedAt: now
        };
      }
    });

    var newGroup = {
      id: gid,
      name: name,
      description: desc,
      createdBy: prof.uid,
      createdAt: now,
      updatedAt: now,
      members: members,
      lastMessage: {
        text: 'Grupo creado por ' + (prof.username || prof.displayName),
        authorUsername: prof.username || '',
        ts: now
      }
    };

    state.groups.unshift(newGroup);
    state.showCreateForm = false;
    saveLocalGroups(prof.uid, state.groups);
    notifyHubRender();

    var writes = [rtdbPut('/crowed_groups/' + encodeURIComponent(gid), newGroup)];
    Object.keys(members).forEach(function (mUid) {
      writes.push(rtdbPut('/crowed_user_groups/' + encodeURIComponent(mUid) + '/' + encodeURIComponent(gid), true));
    });
    Promise.all(writes).then(function () {
      if (typeof showToast === 'function') showToast('Grupo creado: ' + name);
      openGroupChat(gid);
    });
  }

  function openGroupChat(groupId) {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid) {
      if (window.CrowedAuth) window.CrowedAuth.openModal('login');
      return;
    }
    var g = state.groups.find(function (x) { return x.id === groupId; });
    if (!g) return;

    state.activeGroupId = groupId;
    state.chatOpen = true;
    state.showAddMember = false;
    state.showSharePanel = false;
    state.addMemberStatus = '';
    state.messages = loadLocalMessages(groupId);
    chatMessagesMap = {};
    state.messages.forEach(function (m) {
      if (m && m.id) chatMessagesMap[m.id] = m;
    });

    var ov = document.getElementById('crowed-group-chat-overlay');
    var sh = document.getElementById('crowed-group-chat-sheet');
    if (ov) {
      ov.classList.remove('hidden');
      void ov.offsetWidth;
      ov.classList.add('open');
    }
    if (sh) {
      sh.classList.remove('hidden');
      void sh.offsetWidth;
      sh.classList.add('open');
    }
    renderChatSheet(true);
    fetchGroupMessages(groupId, true);
    startChatStream(groupId);
  }

  function closeGroupChat() {
    state.chatOpen = false;
    state.showAddMember = false;
    state.showSharePanel = false;
    stopChatStream();
    var ov = document.getElementById('crowed-group-chat-overlay');
    var sh = document.getElementById('crowed-group-chat-sheet');
    if (ov) ov.classList.remove('open');
    if (sh) sh.classList.remove('open');
    setTimeout(function () {
      if (!state.chatOpen) {
        if (ov) ov.classList.add('hidden');
        if (sh) sh.classList.add('hidden');
      }
    }, 240);
  }

  function sendMessage() {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid || !state.activeGroupId) return;
    var inp = document.getElementById('cg-chat-input');
    var text = inp ? inp.value.trim() : '';
    if (!text) return;
    inp.value = '';
    if (typeof inp.focus === 'function') inp.focus();

    var gid = state.activeGroupId;
    var now = Date.now();
    var msgId = 'm_' + now.toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var msg = {
      id: msgId,
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro',
      text: text,
      ts: now,
      pending: true
    };

    chatMessagesMap[msgId] = msg;
    state.messages.push(msg);
    saveLocalMessages(gid, state.messages);

    var g = state.groups.find(function (x) { return x.id === gid; });
    if (g) {
      g.updatedAt = now;
      g.lastMessage = { text: text, authorUsername: msg.username, ts: now };
      saveLocalGroups(prof.uid, state.groups);
    }
    updateFeedOnly(true);

    var cloudMsg = {
      id: msgId,
      uid: msg.uid,
      username: msg.username,
      displayName: msg.displayName,
      text: msg.text,
      ts: msg.ts
    };

    rtdbPut('/crowed_group_messages/' + encodeURIComponent(gid) + '/' + encodeURIComponent(msgId), cloudMsg)
      .then(function (ok) {
        if (ok) {
          msg.pending = false;
          if (chatMessagesMap[msgId]) chatMessagesMap[msgId].pending = false;
          saveLocalMessages(gid, state.messages);
          if (state.chatOpen && state.activeGroupId === gid) updateFeedOnly(false);
        }
      });
    if (g) {
      rtdbPut('/crowed_groups/' + encodeURIComponent(g.id) + '/lastMessage', g.lastMessage);
      rtdbPut('/crowed_groups/' + encodeURIComponent(g.id) + '/updatedAt', now);
    }
  }

  function pushStructuredMessage(payload) {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid || !state.activeGroupId) return;
    var now = Date.now();
    var msgId = 'm_' + now.toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var msg = Object.assign({
      id: msgId,
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro',
      ts: now,
      votes: {}
    }, payload);

    state.messages.push(msg);
    state.showSharePanel = false;
    saveLocalMessages(state.activeGroupId, state.messages);

    var g = state.groups.find(function (x) { return x.id === state.activeGroupId; });
    if (g) {
      g.updatedAt = now;
      g.lastMessage = { text: msg.text, authorUsername: msg.username, ts: now };
      saveLocalGroups(prof.uid, state.groups);
    }
    renderChatSheet(true);

    rtdbPut('/crowed_group_messages/' + encodeURIComponent(state.activeGroupId) + '/' + encodeURIComponent(msgId), msg);
    if (g) {
      rtdbPut('/crowed_groups/' + encodeURIComponent(g.id) + '/lastMessage', g.lastMessage);
      rtdbPut('/crowed_groups/' + encodeURIComponent(g.id) + '/updatedAt', now);
    }
  }

  function toggleSharePanel(forceVal) {
    state.showSharePanel = typeof forceVal === 'boolean' ? forceVal : !state.showSharePanel;
    if (state.showSharePanel) state.showAddMember = false;
    renderChatSheet(false);
  }

  function setShareTab(tab) {
    state.shareTab = ['venues', 'dishes', 'order'].indexOf(tab) !== -1 ? tab : 'venues';
    renderChatSheet(false);
  }

  function shareVenueToChat(slug) {
    var v = SHARE_VENUES.find(function (x) { return x.slug === slug; });
    if (!v) return;
    pushStructuredMessage({
      type: 'venue',
      text: 'Propuesta: ' + v.name + ' (' + v.cuisine + ')',
      venue: v
    });
  }

  function shareDishToChat(dishId) {
    var d = getShareDishes().find(function (x) { return x.id === dishId; });
    if (!d) return;
    pushStructuredMessage({
      type: 'dish',
      text: 'Antojo: ' + d.name + ' en ' + d.place + ' ($' + Number(d.price || 0).toFixed(0) + ')',
      dish: d
    });
  }

  function createGroupOrderRecord(groupId, slug, place, table) {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid) return null;
    var now = Date.now();
    var oid = 'gord_' + now.toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var cleanTable = String(table || '').trim().replace(/^mesa\s*/i, '');
    var participants = {};
    participants[prof.uid] = {
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro',
      status: 'viewing',
      subtotal: 0,
      updatedAt: now
    };
    var orderObj = {
      id: oid,
      groupId: groupId,
      slug: slug || 'escandon',
      place: place || 'Escandón',
      table: cleanTable,
      hostUid: prof.uid,
      hostName: prof.username || prof.displayName || 'Anfitrión',
      status: 'open',
      familyMode: false,
      perPersonLimit: 0,
      roundCount: 0,
      participants: participants,
      rounds: {},
      createdAt: now,
      updatedAt: now
    };
    state.groupOrders[oid] = orderObj;
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(oid), orderObj);
    return orderObj;
  }

  function syncOrdersForMessages(msgs) {
    if (!Array.isArray(msgs) || !msgs.length) return;
    var ids = [];
    msgs.forEach(function (m) {
      if (m && m.type === 'group_order' && m.orderMeta && m.orderMeta.orderId) {
        if (ids.indexOf(m.orderMeta.orderId) === -1) ids.push(m.orderMeta.orderId);
      }
    });
    if (!ids.length) return;
    Promise.all(ids.map(function (oid) {
      return rtdbGet('/crowed_group_orders/' + encodeURIComponent(oid)).then(function (data) {
        if (data && data.id) {
          state.groupOrders[oid] = data;
        }
      });
    })).then(function () {
      if (state.chatOpen) updateFeedOnly(false);
    });
  }

  function launchGroupOrderInChat() {
    var tableEl = document.getElementById('cg-order-table');
    var rawTable = tableEl ? tableEl.value.trim() : '';
    var cleanTable = rawTable.replace(/^mesa\s*/i, '');
    var label = cleanTable ? ('Mesa ' + cleanTable) : 'Orden grupal en Escandón';
    var orderObj = createGroupOrderRecord(state.activeGroupId, 'escandon', 'Escandón', cleanTable);
    pushStructuredMessage({
      type: 'group_order',
      text: 'Orden grupal en vivo · ' + label,
      orderMeta: {
        orderId: orderObj ? orderObj.id : '',
        slug: 'escandon',
        place: 'Escandón',
        table: cleanTable
      }
    });
  }

  function openShareMenuPicker() {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid) {
      if (window.CrowedAuth) window.CrowedAuth.openModal('login');
      return;
    }
    syncGroupsFromCloud(false).then(function () {
      renderShareMenuPickerOverlay();
    });
    renderShareMenuPickerOverlay();
  }

  function closeShareMenuPicker() {
    var el = document.getElementById('cg-share-picker-overlay');
    if (el) el.remove();
  }

  function renderShareMenuPickerOverlay() {
    var existing = document.getElementById('cg-share-picker-overlay');
    if (existing) existing.remove();
    var ov = document.createElement('div');
    ov.id = 'cg-share-picker-overlay';
    ov.className = 'cg-picker-overlay';
    ov.onclick = function (ev) {
      if (ev.target === ov) closeShareMenuPicker();
    };

    var slug = (typeof tenantId !== 'undefined' && tenantId) ? tenantId : 'escandon';
    var place = slug === 'escandon' ? 'Escandón' : slug;
    var tbl = (typeof presetTableFromURL !== 'undefined' && presetTableFromURL) ? String(presetTableFromURL) : '';

    var body = state.groups.length
      ? '<div class="cg-picker-list">' +
          state.groups.map(function (g) {
            var mCnt = g.members ? Object.keys(g.members).length : 1;
            return '<button type="button" class="cg-picker-row" onclick="CrowedGroups.shareMenuToGroup(\'' + esc(g.id) + '\')">' +
              '<span class="cg-group-av">' + esc(getInitials(g.name)) + '</span>' +
              '<span class="cg-picker-meta"><strong>' + esc(g.name) + '</strong><span>' + mCnt + (mCnt === 1 ? ' miembro' : ' miembros') + '</span></span>' +
              '<span class="cg-picker-cta">Compartir →</span>' +
            '</button>';
          }).join('') +
        '</div>'
      : '<p class="cg-muted">Aún no tienes grupos. Crea uno en la pestaña Social para compartir esta mesa.</p>';

    ov.innerHTML =
      '<div class="cg-picker-sheet" role="dialog" aria-modal="true" aria-label="Compartir en grupo">' +
        '<div class="cg-picker-head">' +
          '<div><strong>Compartir en grupo</strong><span>' + esc(place) + (tbl ? ' · Mesa ' + esc(tbl) : '') + '</span></div>' +
          '<button type="button" class="cg-icon-btn" onclick="CrowedGroups.closeShareMenuPicker()" aria-label="Cerrar">' + CG_SVG.close + '</button>' +
        '</div>' +
        body +
      '</div>';
    document.body.appendChild(ov);
  }

  function shareMenuToGroup(groupId) {
    closeShareMenuPicker();
    var slug = (typeof tenantId !== 'undefined' && tenantId) ? tenantId : 'escandon';
    var place = slug === 'escandon' ? 'Escandón' : slug;
    var rawTbl = (typeof presetTableFromURL !== 'undefined' && presetTableFromURL) ? String(presetTableFromURL) : '';
    var cleanTable = rawTbl.replace(/^mesa\s*/i, '');

    openGroupChat(groupId);
    var orderObj = createGroupOrderRecord(groupId, slug, place, cleanTable);
    var label = cleanTable ? ('Mesa ' + cleanTable) : ('Orden grupal en ' + place);
    pushStructuredMessage({
      type: 'group_order',
      text: 'Orden grupal en vivo · ' + label,
      orderMeta: {
        orderId: orderObj ? orderObj.id : '',
        slug: slug,
        place: place,
        table: cleanTable
      }
    });
    if (typeof showToast === 'function') showToast('Orden grupal compartida en el chat');
  }

  function openRoundBuilder(orderId) {
    if (!orderId) return;
    if (state.roundBuilderOrderId === orderId) {
      state.roundBuilderOrderId = '';
      state.roundDraftItems = {};
    } else {
      state.roundBuilderOrderId = orderId;
      state.roundDraftItems = {};
    }
    updateFeedOnly(true);
  }

  function adjustRoundDraft(dishId, delta) {
    var cur = Number(state.roundDraftItems[dishId] || 0);
    var next = Math.max(0, cur + delta);
    if (next === 0) delete state.roundDraftItems[dishId];
    else state.roundDraftItems[dishId] = next;
    updateFeedOnly(false);
  }

  function submitQuickRound(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.status === 'closed' || ord.status === 'paid') return;

    var dishes = getShareDishes();
    var items = [];
    var subtotal = 0;
    Object.keys(state.roundDraftItems).forEach(function (did) {
      var qty = Number(state.roundDraftItems[did] || 0);
      if (qty <= 0) return;
      var d = dishes.find(function (x) { return x.id === did; });
      if (!d) return;
      var line = Number(d.price || 0) * qty;
      subtotal += line;
      items.push({ id: d.id, name: d.name, price: Number(d.price || 0), qty: qty });
    });

    if (!items.length) {
      if (typeof showToast === 'function') showToast('Selecciona al menos un platillo para tu ronda');
      return;
    }

    var now = Date.now();
    var prevPExisting = (ord.participants && ord.participants[prof.uid]) || { subtotal: 0 };
    var projected = Number(prevPExisting.subtotal || 0) + subtotal;
    var limit = Number(ord.perPersonLimit || 0);
    var isHost = ord.hostUid === prof.uid;
    var exceedsLimit = !isHost && limit > 0 && projected > limit;
    if (exceedsLimit && !ord.familyMode) {
      if (typeof showToast === 'function') {
        showToast('Superas el límite de $' + limit.toFixed(0) + ' por persona en esta mesa');
      }
      return;
    }

    var nextNum = Number(ord.roundCount || 0) + 1;
    var rid = 'r_' + nextNum + '_' + now.toString(36);
    var needsApproval = !isHost && (ord.familyMode || exceedsLimit);
    var roundObj = {
      id: rid,
      num: nextNum,
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro',
      items: items,
      subtotal: subtotal,
      exceedsLimit: exceedsLimit,
      status: needsApproval ? 'pending_approval' : 'sent',
      ts: now
    };

    ord.roundCount = nextNum;
    ord.rounds = ord.rounds || {};
    ord.rounds[rid] = roundObj;
    ord.participants = ord.participants || {};
    var prevP = ord.participants[prof.uid] || {
      uid: prof.uid,
      username: prof.username || '@comensal',
      displayName: prof.displayName || 'Miembro',
      subtotal: 0
    };
    prevP.status = needsApproval ? 'pending_approval' : 'ordered';
    prevP.subtotal = Number(prevP.subtotal || 0) + (needsApproval ? 0 : subtotal);
    prevP.updatedAt = now;
    ord.participants[prof.uid] = prevP;
    ord.updatedAt = now;

    state.roundBuilderOrderId = '';
    state.roundDraftItems = {};
    updateFeedOnly(true);

    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    var lbl = ord.table ? ('Ronda ' + nextNum + ' · Mesa ' + ord.table) : ('Ronda ' + nextNum);
    if (needsApproval) {
      pushStructuredMessage({
        type: 'text',
        text: lbl + ' pendiente de aprobación de ' + (ord.hostName || 'anfitrión') + ' · ' +
          (prof.username || prof.displayName) + ' ($' + subtotal.toFixed(0) + ')'
      });
      if (typeof showToast === 'function') showToast('Ronda enviada · Esperando aprobación del anfitrión');
    } else {
      pushStructuredMessage({
        type: 'text',
        text: lbl + ' enviada por ' + (prof.username || prof.displayName) + ' ($' + subtotal.toFixed(0) + '): ' +
          items.map(function (it) { return it.qty + '× ' + it.name; }).join(', ')
      });
      if (typeof showToast === 'function') showToast(lbl + ' enviada a cocina');
    }
  }

  function toggleFamilyMode(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid) return;
    ord.familyMode = !ord.familyMode;
    ord.updatedAt = Date.now();
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/familyMode', ord.familyMode);
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/updatedAt', ord.updatedAt);
    updateFeedOnly(false);
    if (typeof showToast === 'function') {
      showToast(ord.familyMode ? 'Modo Familia activado: tú apruebas y pagas' : 'Modo Familia desactivado');
    }
  }

  function setOrderPersonLimit(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid) return;
    var cur = Number(ord.perPersonLimit || 0);
    var raw = window.prompt('Límite máximo por persona en MXN (0 = sin límite):', cur > 0 ? String(cur) : '250');
    if (raw === null) return;
    var num = Math.max(0, Math.round(Number(raw) || 0));
    ord.perPersonLimit = num;
    ord.updatedAt = Date.now();
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/perPersonLimit', num);
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/updatedAt', ord.updatedAt);
    updateFeedOnly(false);
    if (typeof showToast === 'function') {
      showToast(num > 0 ? ('Límite fijado: $' + num + ' c/u') : 'Límite por persona removido');
    }
  }

  function decidePendingRound(orderId, roundId, approve) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid || !ord.rounds || !ord.rounds[roundId]) return;
    var r = ord.rounds[roundId];
    if (r.status !== 'pending_approval') return;
    var now = Date.now();
    r.status = approve ? 'sent' : 'rejected';
    ord.participants = ord.participants || {};
    var p = ord.participants[r.uid] || {
      uid: r.uid,
      username: r.username,
      displayName: r.displayName,
      subtotal: 0
    };
    if (approve) {
      p.subtotal = Number(p.subtotal || 0) + Number(r.subtotal || 0);
      p.status = 'ordered';
    } else if (Number(p.subtotal || 0) === 0) {
      p.status = 'viewing';
    }
    p.updatedAt = now;
    ord.participants[r.uid] = p;
    ord.updatedAt = now;
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    updateFeedOnly(false);
    pushStructuredMessage({
      type: 'text',
      text: (approve ? 'Aprobada: ' : 'Rechazada: ') + 'Ronda ' + r.num + ' de ' + (r.username || r.displayName) + ' ($' + Number(r.subtotal || 0).toFixed(0) + ')'
    });
    if (typeof showToast === 'function') {
      showToast(approve ? 'Ronda aprobada y enviada a cocina' : 'Ronda rechazada');
    }
  }

  function closeGroupAccount(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.status !== 'open') return;
    if (ord.hostUid !== prof.uid) {
      if (typeof showToast === 'function') showToast('Solo el anfitrión puede cerrar la cuenta');
      return;
    }
    var hasPending = ord.rounds && Object.keys(ord.rounds).some(function (k) {
      return ord.rounds[k] && ord.rounds[k].status === 'pending_approval';
    });
    if (hasPending) {
      if (typeof showToast === 'function') showToast('Aprueba o rechaza las rondas pendientes antes de cerrar');
      return;
    }
    ord.status = 'closed';
    ord.splitMode = ord.splitMode || (ord.familyMode ? 'host' : 'individual');
    ord.tipPct = typeof ord.tipPct === 'number' ? ord.tipPct : 10;
    ord.paidBy = ord.paidBy && typeof ord.paidBy === 'object' ? ord.paidBy : {};
    ord.updatedAt = Date.now();
    state.roundBuilderOrderId = '';
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    updateFeedOnly(true);
    pushStructuredMessage({
      type: 'text',
      text: 'Cuenta cerrada por ' + (prof.username || prof.displayName) + '. Ya no se aceptan nuevas rondas — listos para pagar.'
    });
  }

  function reopenGroupAccount(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid || ord.status !== 'closed') return;
    ord.status = 'open';
    ord.updatedAt = Date.now();
    state.payPanelOrderId = '';
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    updateFeedOnly(false);
    pushStructuredMessage({
      type: 'text',
      text: 'Cuenta reabierta por ' + (prof.username || prof.displayName) + '. Pueden agregar otra ronda.'
    });
  }

  function togglePayPanel(orderId) {
    if (!orderId) return;
    state.payPanelOrderId = state.payPanelOrderId === orderId ? '' : orderId;
    updateFeedOnly(true);
  }

  function setOrderSplitMode(orderId, mode) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid) return;
    if (['individual', 'equal', 'host'].indexOf(mode) === -1) return;
    ord.splitMode = mode;
    ord.updatedAt = Date.now();
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/splitMode', mode);
    updateFeedOnly(false);
  }

  function setOrderTipPct(orderId, pct) {
    var ord = state.groupOrders[orderId];
    if (!ord) return;
    ord.tipPct = Math.max(0, Math.min(30, Number(pct) || 0));
    ord.updatedAt = Date.now();
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId) + '/tipPct', ord.tipPct);
    updateFeedOnly(false);
  }

  function payMyShare(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.status !== 'closed') return;
    ord.paidBy = ord.paidBy && typeof ord.paidBy === 'object' ? ord.paidBy : {};
    var parts = ord.participants && typeof ord.participants === 'object' ? Object.keys(ord.participants) : [];
    var grandTotal = 0;
    parts.forEach(function (k) { grandTotal += Number((ord.participants[k] && ord.participants[k].subtotal) || 0); });
    var tipPct = Number(ord.tipPct || 0) / 100;
    var mode = ord.splitMode || (ord.familyMode ? 'host' : 'individual');

    var myAmount = 0;
    if (mode === 'host') {
      myAmount = grandTotal * (1 + tipPct);
      parts.forEach(function (k) { ord.paidBy[k] = { paid: true, amount: 0, by: prof.username || prof.displayName, ts: Date.now() }; });
      ord.paidBy[prof.uid] = { paid: true, amount: myAmount, by: prof.username || prof.displayName, ts: Date.now() };
      ord.status = 'paid';
    } else if (mode === 'equal') {
      var n = Math.max(1, parts.length);
      myAmount = (grandTotal / n) + ((grandTotal * tipPct) / n);
      ord.paidBy[prof.uid] = { paid: true, amount: myAmount, by: prof.username || prof.displayName, ts: Date.now() };
    } else {
      var mySub = Number((ord.participants && ord.participants[prof.uid] && ord.participants[prof.uid].subtotal) || 0);
      myAmount = mySub + (mySub * tipPct);
      ord.paidBy[prof.uid] = { paid: true, amount: myAmount, by: prof.username || prof.displayName, ts: Date.now() };
    }

    var allPaid = parts.length > 0 && parts.every(function (k) {
      var sub = Number((ord.participants[k] && ord.participants[k].subtotal) || 0);
      if (mode === 'individual' && sub <= 0) return true;
      return ord.paidBy[k] && ord.paidBy[k].paid;
    });
    if (allPaid) ord.status = 'paid';
    ord.updatedAt = Date.now();
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    updateFeedOnly(true);
    pushStructuredMessage({
      type: 'text',
      text: (ord.status === 'paid' ? 'Cuenta pagada en su totalidad. ' : '') +
        (prof.username || prof.displayName) + ' pagó $' + myAmount.toFixed(0) + ' (propina ' + Number(ord.tipPct || 0) + '% incluida).'
    });
    if (typeof showToast === 'function') showToast('Pago registrado · $' + myAmount.toFixed(0));
  }

  function payRemainingBalance(orderId) {
    var prof = getCurrentProfile();
    var ord = state.groupOrders[orderId];
    if (!prof || !ord || ord.hostUid !== prof.uid || ord.status !== 'closed') return;
    ord.paidBy = ord.paidBy && typeof ord.paidBy === 'object' ? ord.paidBy : {};
    var parts = ord.participants && typeof ord.participants === 'object' ? Object.keys(ord.participants) : [];
    var grandTotal = 0;
    parts.forEach(function (k) { grandTotal += Number((ord.participants[k] && ord.participants[k].subtotal) || 0); });
    var tipPct = Number(ord.tipPct || 0) / 100;
    var mode = ord.splitMode || 'individual';
    var n = Math.max(1, parts.length);
    var covered = 0;
    parts.forEach(function (k) {
      if (ord.paidBy[k] && ord.paidBy[k].paid) return;
      var share = mode === 'equal'
        ? ((grandTotal / n) + ((grandTotal * tipPct) / n))
        : (Number((ord.participants[k] && ord.participants[k].subtotal) || 0) * (1 + tipPct));
      covered += share;
      ord.paidBy[k] = { paid: true, amount: share, by: prof.username || prof.displayName, ts: Date.now() };
    });
    ord.status = 'paid';
    ord.updatedAt = Date.now();
    state.payPanelOrderId = '';
    rtdbPut('/crowed_group_orders/' + encodeURIComponent(orderId), ord);
    updateFeedOnly(true);
    pushStructuredMessage({
      type: 'text',
      text: (prof.username || prof.displayName) + ' pagó el resto ($' + covered.toFixed(0) + '). Cuenta saldada.'
    });
    if (typeof showToast === 'function') showToast('Resto pagado · Cuenta liquidada');
  }

  function toggleMessageVote(msgId) {
    var prof = getCurrentProfile();
    if (!prof || !prof.uid || !state.activeGroupId) return;
    var m = state.messages.find(function (x) { return x.id === msgId; });
    if (!m) return;
    m.votes = m.votes && typeof m.votes === 'object' ? m.votes : {};
    var nextVal = !m.votes[prof.uid];
    if (nextVal) {
      m.votes[prof.uid] = true;
      rtdbPut('/crowed_group_messages/' + encodeURIComponent(state.activeGroupId) + '/' + encodeURIComponent(msgId) + '/votes/' + encodeURIComponent(prof.uid), true);
    } else {
      delete m.votes[prof.uid];
      rtdbDelete('/crowed_group_messages/' + encodeURIComponent(state.activeGroupId) + '/' + encodeURIComponent(msgId) + '/votes/' + encodeURIComponent(prof.uid));
    }
    saveLocalMessages(state.activeGroupId, state.messages);
    renderChatSheet(false);
  }

  function openVenueFromChat(slug, dishId, table) {
    closeGroupChat();
    if (typeof window.openRestaurantFromHub === 'function') {
      var opts = {};
      if (dishId) opts.dishId = dishId;
      if (table) opts.table = table;
      window.openRestaurantFromHub(slug || 'escandon', opts);
    }
  }

  function toggleAddMemberPanel() {
    state.showAddMember = !state.showAddMember;
    if (state.showAddMember) state.showSharePanel = false;
    state.addMemberStatus = '';
    renderChatSheet(false);
  }

  function addFriendToActiveGroup(friendUid) {
    var g = state.groups.find(function (x) { return x.id === state.activeGroupId; });
    if (!g) return;
    var f = getFriendsList().find(function (x) { return x.uid === friendUid; });
    if (!f) return;

    var memberObj = {
      uid: f.uid,
      username: f.username || '@amigo',
      displayName: f.displayName || 'Amigo',
      photoURL: f.photoURL || '',
      joinedAt: Date.now()
    };
    g.members = g.members || {};
    g.members[f.uid] = memberObj;
    state.addMemberStatus = (f.username || f.displayName) + ' agregado al grupo';
    saveLocalGroups(state.uid, state.groups);
    renderChatSheet(false);
    notifyHubRender();

    Promise.all([
      rtdbPut('/crowed_groups/' + encodeURIComponent(g.id) + '/members/' + encodeURIComponent(f.uid), memberObj),
      rtdbPut('/crowed_user_groups/' + encodeURIComponent(f.uid) + '/' + encodeURIComponent(g.id), true)
    ]).then(function () {
      if (typeof showToast === 'function') showToast((f.username || 'Amigo') + ' agregado');
    });
  }

  function leaveActiveGroup() {
    var prof = getCurrentProfile();
    var g = state.groups.find(function (x) { return x.id === state.activeGroupId; });
    if (!prof || !g) return;
    if (!window.confirm('¿Salir del grupo "' + g.name + '"?')) return;

    state.groups = state.groups.filter(function (x) { return x.id !== g.id; });
    saveLocalGroups(prof.uid, state.groups);
    closeGroupChat();
    notifyHubRender();

    rtdbDelete('/crowed_user_groups/' + encodeURIComponent(prof.uid) + '/' + encodeURIComponent(g.id));
    rtdbDelete('/crowed_groups/' + encodeURIComponent(g.id) + '/members/' + encodeURIComponent(prof.uid));
    if (typeof showToast === 'function') showToast('Saliste del grupo');
  }

  function buildMessagesInnerHtml(prof) {
    if (!state.messages.length) {
      return '<div class="cg-chat-empty">' + CG_SVG.chat + '<p>Aún no hay mensajes. Rompe el hielo o comparte un restaurante.</p></div>';
    }
    return state.messages.map(function (m) {
      var isMe = prof && m.uid === prof.uid;
      var votesObj = m.votes && typeof m.votes === 'object' ? m.votes : {};
      var voteKeys = Object.keys(votesObj).filter(function (k) { return Boolean(votesObj[k]); });
      var votedByMe = prof && Boolean(votesObj[prof.uid]);
      var voteBtnHtml = (m.type === 'venue' || m.type === 'dish')
        ? '<button type="button" class="cg-vote-btn' + (votedByMe ? ' active' : '') + '" onclick="CrowedGroups.toggleMessageVote(\'' + esc(m.id) + '\')">' + CG_SVG.thumb + '<span>' + voteKeys.length + '</span></button>'
        : '';

      var innerHtml = '';
      if (m.type === 'venue' && m.venue) {
        innerHtml =
          '<div class="cg-rich-card">' +
            '<span class="cg-rich-kicker">RESTAURANTE COMPARTIDO</span>' +
            '<strong>' + esc(m.venue.name) + '</strong>' +
            '<span class="cg-rich-sub">' + esc(m.venue.cuisine) + ' · ' + esc(m.venue.zone) + '</span>' +
            '<div class="cg-rich-actions">' +
              (m.venue.live
                ? '<button type="button" class="cg-rich-cta" onclick="CrowedGroups.openVenueFromChat(\'' + esc(m.venue.slug) + '\')">Ver menú →</button>'
                : '<span class="cg-rich-soon">Próximamente</span>') +
              voteBtnHtml +
            '</div>' +
          '</div>';
      } else if (m.type === 'dish' && m.dish) {
        innerHtml =
          '<div class="cg-rich-card">' +
            '<span class="cg-rich-kicker">PLATILLO RECOMENDADO</span>' +
            '<strong>' + esc(m.dish.name) + ' · $' + Number(m.dish.price || 0).toFixed(0) + '</strong>' +
            '<span class="cg-rich-sub">' + esc(m.dish.place) + '</span>' +
            '<div class="cg-rich-actions">' +
              '<button type="button" class="cg-rich-cta" onclick="CrowedGroups.openVenueFromChat(\'' + esc(m.dish.slug || 'escandon') + '\', \'' + esc(m.dish.id) + '\')">Pedir →</button>' +
              voteBtnHtml +
            '</div>' +
          '</div>';
      } else if (m.type === 'group_order' && m.orderMeta) {
        var oid = m.orderMeta.orderId || '';
        var ord = oid ? state.groupOrders[oid] : null;
        var tblLabel = m.orderMeta.table ? ('Mesa ' + m.orderMeta.table) : 'Para todos';
        var roundCount = ord ? Number(ord.roundCount || 0) : 0;
        var grandTotal = 0;
        var partSummary = [];
        if (ord && ord.participants && typeof ord.participants === 'object') {
          Object.keys(ord.participants).forEach(function (puid) {
            var p = ord.participants[puid];
            if (!p) return;
            var pSub = Number(p.subtotal || 0);
            grandTotal += pSub;
            var pLabel = (prof && puid === prof.uid) ? 'Tú' : (p.username || p.displayName || 'Invitado');
            var pState = pSub > 0 ? ('$' + pSub.toFixed(0)) : (p.status === 'viewing' ? 'viendo menú' : '$0');
            partSummary.push(esc(pLabel) + ': ' + esc(pState));
          });
        }
        var statusPill = ord && ord.status === 'paid'
          ? 'CUENTA PAGADA'
          : (ord && ord.status === 'closed'
              ? 'CUENTA CERRADA'
              : (roundCount > 0 ? ('ABIERTA · ' + roundCount + (roundCount === 1 ? ' ronda' : ' rondas')) : 'ORDEN GRUPAL EN VIVO'));
        var isHost = Boolean(ord && prof && ord.hostUid === prof.uid);
        var familyControlsHtml = '';
        if (ord && ord.status === 'open' && (isHost || ord.familyMode || Number(ord.perPersonLimit || 0) > 0)) {
          var limitVal = Number(ord.perPersonLimit || 0);
          familyControlsHtml =
            '<div class="cg-family-bar">' +
              (isHost
                ? '<button type="button" class="cg-fam-pill' + (ord.familyMode ? ' is-on' : '') + '" onclick="CrowedGroups.toggleFamilyMode(\'' + esc(oid) + '\')">' +
                    (ord.familyMode ? 'Modo Familia: ON' : 'Modo Familia') +
                  '</button>' +
                  '<button type="button" class="cg-fam-pill" onclick="CrowedGroups.setOrderPersonLimit(\'' + esc(oid) + '\')">' +
                    (limitVal > 0 ? ('Tope: $' + limitVal + ' c/u') : 'Fijar tope $') +
                  '</button>'
                : (ord.familyMode ? '<span class="cg-fam-tag">Modo Familia · Anfitrión aprueba</span>' : '') +
                  (limitVal > 0 ? '<span class="cg-fam-tag">Máx. $' + limitVal + ' c/u</span>' : '')) +
            '</div>';
        }

        var pendingHtml = '';
        if (ord && ord.rounds && typeof ord.rounds === 'object') {
          var pendList = Object.keys(ord.rounds).map(function (rk) { return ord.rounds[rk]; }).filter(function (r) {
            return r && r.status === 'pending_approval';
          });
          if (pendList.length) {
            pendingHtml =
              '<div class="cg-pending-box">' +
                '<span class="cg-rich-kicker">PENDIENTES DE APROBAR (' + pendList.length + ')</span>' +
                pendList.map(function (r) {
                  return '<div class="cg-pending-row">' +
                    '<div><strong>' + esc(r.username || r.displayName) + ' · $' + Number(r.subtotal || 0).toFixed(0) + (r.exceedsLimit ? ' (supera tope)' : '') + '</strong>' +
                    '<span>' + esc((r.items || []).map(function (it) { return it.qty + '× ' + it.name; }).join(', ')) + '</span></div>' +
                    (isHost
                      ? '<div class="cg-pending-btns">' +
                          '<button type="button" class="cg-app-btn is-ok" onclick="CrowedGroups.decidePendingRound(\'' + esc(oid) + '\', \'' + esc(r.id) + '\', true)">Aprobar</button>' +
                          '<button type="button" class="cg-app-btn is-no" onclick="CrowedGroups.decidePendingRound(\'' + esc(oid) + '\', \'' + esc(r.id) + '\', false)">No</button>' +
                        '</div>'
                      : '<span class="cg-fam-tag">Esperando...</span>') +
                  '</div>';
                }).join('') +
              '</div>';
          }
        }
        var builderOpen = oid && state.roundBuilderOrderId === oid;
        var builderHtml = '';
        if (builderOpen) {
          var draftTotal = 0;
          var rowsHtml = getShareDishes().map(function (d) {
            var qty = Number(state.roundDraftItems[d.id] || 0);
            draftTotal += qty * Number(d.price || 0);
            return '<div class="cg-round-row">' +
              '<div><strong>' + esc(d.name) + '</strong><span>$' + Number(d.price || 0).toFixed(0) + '</span></div>' +
              '<div class="cg-round-qty">' +
                '<button type="button" onclick="CrowedGroups.adjustRoundDraft(\'' + esc(d.id) + '\', -1)">−</button>' +
                '<span>' + qty + '</span>' +
                '<button type="button" onclick="CrowedGroups.adjustRoundDraft(\'' + esc(d.id) + '\', 1)">+</button>' +
              '</div>' +
            '</div>';
          }).join('');
          builderHtml =
            '<div class="cg-round-builder">' +
              '<span class="cg-rich-kicker">TU RONDA #' + (roundCount + 1) + '</span>' +
              rowsHtml +
              '<button type="button" class="cg-primary-btn" onclick="CrowedGroups.submitQuickRound(\'' + esc(oid) + '\')">Enviar ronda' + (draftTotal > 0 ? ' ($' + draftTotal.toFixed(0) + ')' : '') + '</button>' +
            '</div>';
        }

        var payPanelHtml = '';
        if (ord && ord.status === 'closed' && state.payPanelOrderId === oid) {
          var splitMode = ord.splitMode || (ord.familyMode ? 'host' : 'individual');
          var tipPctNum = typeof ord.tipPct === 'number' ? ord.tipPct : 10;
          var tipFactor = tipPctNum / 100;
          var partKeys = ord.participants && typeof ord.participants === 'object' ? Object.keys(ord.participants) : [];
          var pCount = Math.max(1, partKeys.length);
          var tipTotal = grandTotal * tipFactor;
          var equalSub = grandTotal / pCount;
          var equalTip = tipTotal / pCount;
          var equalFinal = equalSub + equalTip;
          var paidMap = ord.paidBy && typeof ord.paidBy === 'object' ? ord.paidBy : {};
          var mySubVal = (prof && ord.participants && ord.participants[prof.uid]) ? Number(ord.participants[prof.uid].subtotal || 0) : 0;
          var myTipVal = mySubVal * tipFactor;
          var myFinalInd = mySubVal + myTipVal;
          var myAlreadyPaid = Boolean(prof && paidMap[prof.uid] && paidMap[prof.uid].paid);
          var unpaidCount = partKeys.filter(function (k) {
            if (paidMap[k] && paidMap[k].paid) return false;
            if (splitMode === 'individual' && Number((ord.participants[k] && ord.participants[k].subtotal) || 0) <= 0) return false;
            return true;
          }).length;

          var breakdownHtml = '';
          if (splitMode === 'equal') {
            breakdownHtml =
              '<div class="cg-pay-break">' +
                '<div><span>Tu consumo (' + pCount + ' personas)</span><strong>$' + equalSub.toFixed(2) + '</strong></div>' +
                '<div><span>Tu propina (' + tipPctNum + '% de $' + grandTotal.toFixed(0) + ' ÷ ' + pCount + ')</span><strong>$' + equalTip.toFixed(2) + '</strong></div>' +
                '<div class="is-total"><span>Total a pagar c/u</span><strong>$' + equalFinal.toFixed(2) + '</strong></div>' +
              '</div>';
          } else if (splitMode === 'host') {
            breakdownHtml =
              '<div class="cg-pay-break">' +
                '<div><span>Consumo total</span><strong>$' + grandTotal.toFixed(2) + '</strong></div>' +
                '<div><span>Propina (' + tipPctNum + '%)</span><strong>$' + tipTotal.toFixed(2) + '</strong></div>' +
                '<div class="is-total"><span>Total anfitrión</span><strong>$' + (grandTotal + tipTotal).toFixed(2) + '</strong></div>' +
              '</div>';
          } else {
            breakdownHtml =
              '<div class="cg-pay-break">' +
                '<div><span>Tu consumo</span><strong>$' + mySubVal.toFixed(2) + '</strong></div>' +
                '<div><span>Tu propina (' + tipPctNum + '%)</span><strong>$' + myTipVal.toFixed(2) + '</strong></div>' +
                '<div class="is-total"><span>Tu total</span><strong>$' + myFinalInd.toFixed(2) + '</strong></div>' +
              '</div>';
          }

          var statusRowsHtml = partKeys.map(function (k) {
            var p = ord.participants[k] || {};
            var isPaid = Boolean(paidMap[k] && paidMap[k].paid);
            var pName = (prof && k === prof.uid) ? 'Tú' : (p.username || p.displayName || 'Invitado');
            return '<div class="cg-pay-member">' +
              '<span>' + esc(pName) + '</span>' +
              '<span class="cg-pay-pill' + (isPaid ? ' is-paid' : '') + '">' + (isPaid ? 'Pagado' : 'Pendiente') + '</span>' +
            '</div>';
          }).join('');

          payPanelHtml =
            '<div class="cg-pay-panel">' +
              (isHost
                ? '<div class="cg-split-tabs">' +
                    '<button type="button" class="cg-share-tab' + (splitMode === 'individual' ? ' active' : '') + '" onclick="CrowedGroups.setOrderSplitMode(\'' + esc(oid) + '\', \'individual\')">Cada quien</button>' +
                    '<button type="button" class="cg-share-tab' + (splitMode === 'equal' ? ' active' : '') + '" onclick="CrowedGroups.setOrderSplitMode(\'' + esc(oid) + '\', \'equal\')">Dividido</button>' +
                    '<button type="button" class="cg-share-tab' + (splitMode === 'host' ? ' active' : '') + '" onclick="CrowedGroups.setOrderSplitMode(\'' + esc(oid) + '\', \'host\')">Pago todo</button>' +
                  '</div>'
                : '') +
              '<div class="cg-tip-row">' +
                '<span>Propina:</span>' +
                [0, 10, 15, 20].map(function (pct) {
                  return '<button type="button" class="cg-tip-chip' + (tipPctNum === pct ? ' active' : '') + '" onclick="CrowedGroups.setOrderTipPct(\'' + esc(oid) + '\', ' + pct + ')">' + pct + '%</button>';
                }).join('') +
              '</div>' +
              breakdownHtml +
              '<div class="cg-pay-members">' + statusRowsHtml + '</div>' +
              '<div class="cg-pay-actions">' +
                (!myAlreadyPaid && (splitMode !== 'host' || isHost)
                  ? '<button type="button" class="cg-primary-btn" onclick="CrowedGroups.payMyShare(\'' + esc(oid) + '\')">Confirmar pago</button>'
                  : '') +
                (isHost && unpaidCount > 0 && splitMode !== 'host'
                  ? '<button type="button" class="cg-rich-cta is-subtle" onclick="CrowedGroups.payRemainingBalance(\'' + esc(oid) + '\')">Pagar el resto</button>'
                  : '') +
              '</div>' +
            '</div>';
        }

        innerHtml =
          '<div class="cg-rich-card is-order">' +
            '<span class="cg-rich-kicker">' + esc(statusPill) + '</span>' +
            '<strong>' + esc(m.orderMeta.place || 'Escandón') + ' · ' + esc(tblLabel) + (grandTotal > 0 ? ' · $' + grandTotal.toFixed(0) : '') + '</strong>' +
            familyControlsHtml +
            (partSummary.length
              ? '<span class="cg-order-summary-bar">' + partSummary.join(' · ') + '</span>'
              : '<span class="cg-rich-sub">Toca para abrir el menú o pedir tu ronda aquí mismo.</span>') +
            pendingHtml +
            '<div class="cg-rich-actions">' +
              (oid && (!ord || ord.status === 'open')
                ? '<button type="button" class="cg-rich-cta" onclick="CrowedGroups.openRoundBuilder(\'' + esc(oid) + '\')">' + (builderOpen ? 'Cerrar ronda' : '+ Pedir mi ronda') + '</button>'
                : '') +
              (oid && ord && ord.status === 'open' && isHost && grandTotal > 0
                ? '<button type="button" class="cg-rich-cta is-close-acct" onclick="CrowedGroups.closeGroupAccount(\'' + esc(oid) + '\')">Cerrar cuenta</button>'
                : '') +
              (oid && ord && ord.status === 'closed'
                ? '<button type="button" class="cg-rich-cta is-pay-now" onclick="CrowedGroups.togglePayPanel(\'' + esc(oid) + '\')">' + (state.payPanelOrderId === oid ? 'Ocultar pago' : 'Pagar') + '</button>' +
                  (isHost ? '<button type="button" class="cg-rich-cta is-subtle" onclick="CrowedGroups.reopenGroupAccount(\'' + esc(oid) + '\')">Reabrir</button>' : '')
                : '') +
              (oid && (!ord || ord.status === 'open')
                ? '<button type="button" class="cg-rich-cta is-subtle" onclick="CrowedGroups.openVenueFromChat(\'' + esc(m.orderMeta.slug || 'escandon') + '\', \'\', \'' + esc(m.orderMeta.table || '') + '\')">Ver menú →</button>'
                : '') +
            '</div>' +
            builderHtml +
            payPanelHtml +
          '</div>';
      } else {
        innerHtml = '<p>' + esc(m.text) + '</p>';
      }

      var pendingCls = m.pending ? ' is-pending' : '';
      var timeText = m.pending ? 'Enviando...' : formatShortTime(m.ts);

      return '<div class="cg-msg-row ' + (isMe ? 'is-me' : 'is-other') + pendingCls + '">' +
        (!isMe ? '<span class="cg-msg-author">' + esc(m.username || m.displayName) + '</span>' : '') +
        '<div class="cg-msg-bubble' + (m.type && m.type !== 'text' ? ' is-rich' : '') + '">' +
          innerHtml +
          '<span class="cg-msg-time">' + esc(timeText) + '</span>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderChatSheet(scrollToBottom) {
    var sheet = document.getElementById('crowed-group-chat-sheet');
    if (!sheet) return;
    var prof = getCurrentProfile();
    var g = state.groups.find(function (x) { return x.id === state.activeGroupId; });
    if (!g) return;

    var prevInp = document.getElementById('cg-chat-input');
    var prevDraft = prevInp ? prevInp.value : '';
    var hadFocus = prevInp && document.activeElement === prevInp;

    var memberKeys = g.members ? Object.keys(g.members) : [];
    var availFriends = getFriendsList().filter(function (f) {
      return f && f.uid && !memberKeys.includes(f.uid);
    });

    var addMemberHtml = state.showAddMember
      ? '<div class="cg-add-panel">' +
          '<span class="cg-add-title">Agregar amigos al grupo</span>' +
          (availFriends.length
            ? availFriends.map(function (f) {
                return '<div class="cg-add-row">' +
                  '<span><strong>' + esc(f.username) + '</strong> · ' + esc(f.displayName) + '</span>' +
                  '<button type="button" class="cg-mini-btn" onclick="CrowedGroups.addFriendToActiveGroup(\'' + esc(f.uid) + '\')">Agregar</button>' +
                '</div>';
              }).join('')
            : '<p class="cg-muted">Todos tus amigos ya están en este grupo o aún no agregas amigos en Crowed.</p>') +
          (state.addMemberStatus ? '<p class="cg-ok-msg">' + esc(state.addMemberStatus) + '</p>' : '') +
        '</div>'
      : '';

    var sharePanelHtml = '';
    if (state.showSharePanel) {
      var tabBody = '';
      if (state.shareTab === 'dishes') {
        tabBody = '<div class="cg-share-grid">' +
          getShareDishes().map(function (d) {
            return '<button type="button" class="cg-share-item" onclick="CrowedGroups.shareDishToChat(\'' + esc(d.id) + '\')">' +
              '<strong>' + esc(d.name) + '</strong>' +
              '<span>' + esc(d.place) + ' · $' + Number(d.price || 0).toFixed(0) + '</span>' +
            '</button>';
          }).join('') +
        '</div>';
      } else if (state.shareTab === 'order') {
        tabBody = '<form class="cg-order-launch" onsubmit="event.preventDefault(); CrowedGroups.launchGroupOrderInChat();">' +
          '<p class="cg-muted">Envía una invitación al chat para que todos abran el menú de Escandón y armen su pedido.</p>' +
          '<input id="cg-order-table" type="text" class="cg-inp" placeholder="Número de mesa (opcional, ej. 4)" maxlength="12" />' +
          '<button type="submit" class="cg-primary-btn">Enviar invitación de mesa grupal</button>' +
        '</form>';
      } else {
        tabBody = '<div class="cg-share-grid">' +
          SHARE_VENUES.map(function (v) {
            return '<button type="button" class="cg-share-item" onclick="CrowedGroups.shareVenueToChat(\'' + esc(v.slug) + '\')">' +
              '<strong>' + esc(v.name) + (v.live ? ' · EN VIVO' : '') + '</strong>' +
              '<span>' + esc(v.cuisine) + ' · ' + esc(v.zone) + '</span>' +
            '</button>';
          }).join('') +
        '</div>';
      }

      sharePanelHtml =
        '<div class="cg-share-panel">' +
          '<div class="cg-share-tabs">' +
            '<button type="button" class="cg-share-tab' + (state.shareTab === 'venues' ? ' active' : '') + '" onclick="CrowedGroups.setShareTab(\'venues\')">Restaurantes</button>' +
            '<button type="button" class="cg-share-tab' + (state.shareTab === 'dishes' ? ' active' : '') + '" onclick="CrowedGroups.setShareTab(\'dishes\')">Platillos</button>' +
            '<button type="button" class="cg-share-tab' + (state.shareTab === 'order' ? ' active' : '') + '" onclick="CrowedGroups.setShareTab(\'order\')">Mesa grupal</button>' +
          '</div>' +
          tabBody +
        '</div>';
    }

    var msgsHtml = buildMessagesInnerHtml(prof);

    sheet.innerHTML =
      '<div class="cg-chat-head">' +
        '<div class="cg-chat-head-left">' +
          '<span class="cg-group-av">' + esc(getInitials(g.name)) + '</span>' +
          '<div>' +
            '<strong class="cg-head-title">' + esc(g.name) + '<span id="cg-live-dot" class="cg-live-dot' + (chatLiveConnected ? ' is-live' : '') + '" title="Tiempo real"></span></strong>' +
            '<span>' + memberKeys.length + (memberKeys.length === 1 ? ' miembro' : ' miembros') + (g.description ? ' · ' + esc(g.description) : '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="cg-chat-head-actions">' +
          '<button type="button" class="cg-icon-btn" onclick="CrowedGroups.toggleAddMemberPanel()" title="Agregar miembro" aria-label="Agregar miembro">' + CG_SVG.userPlus + '</button>' +
          '<button type="button" class="cg-icon-btn is-danger" onclick="CrowedGroups.leaveActiveGroup()" title="Salir del grupo" aria-label="Salir del grupo">' + CG_SVG.logout + '</button>' +
          '<button type="button" class="cg-icon-btn" onclick="CrowedGroups.closeGroupChat()" aria-label="Cerrar chat">' + CG_SVG.close + '</button>' +
        '</div>' +
      '</div>' +
      addMemberHtml +
      '<div class="cg-chat-feed" id="cg-chat-feed">' + msgsHtml + '</div>' +
      sharePanelHtml +
      '<form class="cg-chat-form" onsubmit="event.preventDefault(); CrowedGroups.sendMessage();">' +
        '<button type="button" class="cg-share-toggle' + (state.showSharePanel ? ' active' : '') + '" onclick="CrowedGroups.toggleSharePanel()" title="Compartir restaurante, platillo o mesa grupal" aria-label="Compartir en chat">' + CG_SVG.utensils + '</button>' +
        '<input type="text" id="cg-chat-input" class="cg-chat-input" placeholder="Escribe un mensaje al grupo..." value="' + esc(prevDraft) + '" autocomplete="off" />' +
        '<button type="submit" class="cg-send-btn" aria-label="Enviar mensaje">' + CG_SVG.send + '</button>' +
      '</form>';

    if (hadFocus) {
      var nextInp = document.getElementById('cg-chat-input');
      if (nextInp) nextInp.focus();
    }

    if (scrollToBottom) {
      var feed = document.getElementById('cg-chat-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    }
  }

  function renderHubGroupsSection(identity) {
    if (!identity || !identity.loggedIn) {
      return '<div class="chub-friends-empty">' +
        '<p class="chub-friends-empty-title">Crea grupos y chatea con tus amigos</p>' +
        '<p class="chub-friends-empty-sub">Inicia sesión para armar grupos permanentes y coordinar tus salidas a restaurantes.</p>' +
        '<button type="button" class="chub-empty-btn" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar sesión</button>' +
      '</div>';
    }

    var friends = getFriendsList();
    var createFormHtml = state.showCreateForm
      ? '<form class="cg-create-card" onsubmit="event.preventDefault(); CrowedGroups.submitCreateGroup();">' +
          '<div class="cg-create-head"><strong>Nuevo grupo</strong><button type="button" class="cg-link-btn" onclick="CrowedGroups.toggleCreateForm(false)">Cancelar</button></div>' +
          '<input id="cg-new-group-name" type="text" class="cg-inp" placeholder="Nombre del grupo (ej. Los del viernes)" maxlength="40" required />' +
          '<input id="cg-new-group-desc" type="text" class="cg-inp" placeholder="Descripción corta (opcional)" maxlength="70" />' +
          (friends.length
            ? '<div class="cg-pick-friends"><span class="cg-add-title">Invitar amigos (opcional)</span>' +
                friends.map(function (f) {
                  return '<label class="cg-pick-row"><input type="checkbox" class="cg-friend-check" data-uid="' + esc(f.uid) + '" /> <span><strong>' + esc(f.username) + '</strong> · ' + esc(f.displayName) + '</span></label>';
                }).join('') +
              '</div>'
            : '') +
          '<button type="submit" class="cg-primary-btn">Crear grupo y abrir chat</button>' +
        '</form>'
      : '<div class="cg-toolbar">' +
          '<span class="cg-toolbar-sub">Tus grupos permanentes y chats en vivo</span>' +
          '<button type="button" class="cg-new-btn" onclick="CrowedGroups.toggleCreateForm(true)">' + CG_SVG.plus + '<span>Crear grupo</span></button>' +
        '</div>';

    var listHtml = state.groups.length
      ? '<div class="cg-list">' +
          state.groups.map(function (g) {
            var count = g.members ? Object.keys(g.members).length : 1;
            var lastTxt = g.lastMessage && g.lastMessage.text ? g.lastMessage.text : 'Toca para abrir el chat';
            var lastTime = g.lastMessage && g.lastMessage.ts ? formatShortTime(g.lastMessage.ts) : '';
            return '<button type="button" class="cg-card" onclick="CrowedGroups.openGroupChat(\'' + esc(g.id) + '\')">' +
              '<span class="cg-group-av">' + esc(getInitials(g.name)) + '</span>' +
              '<div class="cg-card-meta">' +
                '<div class="cg-card-top"><strong>' + esc(g.name) + '</strong><span class="cg-card-time">' + esc(lastTime) + '</span></div>' +
                '<span class="cg-card-last">' + esc(lastTxt) + '</span>' +
                '<span class="cg-card-count">' + CG_SVG.users + '<span>' + count + (count === 1 ? ' miembro' : ' miembros') + '</span></span>' +
              '</div>' +
            '</button>';
          }).join('') +
        '</div>'
      : '<div class="chub-friends-empty">' +
          '<p class="chub-friends-empty-title">Aún no tienes grupos</p>' +
          '<p class="chub-friends-empty-sub">Crea tu primer grupo arriba para chatear y organizar salidas con amigos.</p>' +
        '</div>';

    return createFormHtml + listHtml;
  }

  function bootGroups() {
    syncGroupsFromCloud(false);
    window.addEventListener('crowed:auth-changed', function () {
      syncGroupsFromCloud(true);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.chatOpen) closeGroupChat();
    });
  }

  window.CrowedGroups = {
    getCount: function () { return state.groups.length; },
    sync: syncGroupsFromCloud,
    toggleCreateForm: toggleCreateForm,
    submitCreateGroup: submitCreateGroup,
    openGroupChat: openGroupChat,
    closeGroupChat: closeGroupChat,
    sendMessage: sendMessage,
    toggleSharePanel: toggleSharePanel,
    setShareTab: setShareTab,
    shareVenueToChat: shareVenueToChat,
    shareDishToChat: shareDishToChat,
    launchGroupOrderInChat: launchGroupOrderInChat,
    openShareMenuPicker: openShareMenuPicker,
    closeShareMenuPicker: closeShareMenuPicker,
    shareMenuToGroup: shareMenuToGroup,
    openRoundBuilder: openRoundBuilder,
    adjustRoundDraft: adjustRoundDraft,
    submitQuickRound: submitQuickRound,
    toggleFamilyMode: toggleFamilyMode,
    setOrderPersonLimit: setOrderPersonLimit,
    decidePendingRound: decidePendingRound,
    closeGroupAccount: closeGroupAccount,
    reopenGroupAccount: reopenGroupAccount,
    togglePayPanel: togglePayPanel,
    setOrderSplitMode: setOrderSplitMode,
    setOrderTipPct: setOrderTipPct,
    payMyShare: payMyShare,
    payRemainingBalance: payRemainingBalance,
    toggleMessageVote: toggleMessageVote,
    openVenueFromChat: openVenueFromChat,
    toggleAddMemberPanel: toggleAddMemberPanel,
    addFriendToActiveGroup: addFriendToActiveGroup,
    leaveActiveGroup: leaveActiveGroup,
    renderHubGroupsSection: renderHubGroupsSection
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootGroups);
  } else {
    bootGroups();
  }
})();
