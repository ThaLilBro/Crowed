(function () {
  'use strict';

  var STORAGE_WEB_CONFIG_KEY = 'crowed-firebase-web-config';
  var STORAGE_PROFILE_KEY = 'crowed-auth-profile-v1';
  var DEFAULT_RTDB_URL = 'https://escandon-taquerias-default-rtdb.firebaseio.com';

  var CA_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    googleColor: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>'
  };

  var ALLERGY_OPTIONS = [
    'Sin cebolla',
    'Sin cilantro',
    'Sin lácteos',
    'Sin gluten',
    'Sin picante',
    'Sin nueces'
  ];

  var authState = {
    view: 'login', // 'login' | 'register' | 'reset' | 'edit' | 'firebase_setup'
    isOpen: false,
    busy: false,
    error: '',
    notice: '',
    firebaseApp: null,
    firebaseAuth: null,
    firebaseUser: null,
    profile: null,
    isLocalSession: false,
    needsHandleOnboarding: false,
    pendingDraft: {
      name: '',
      username: '',
      email: ''
    },
    wizard: {
      active: false,
      step: 'welcome', // 'welcome' | 'login' | 'reset' | 'signup-method' | 'signup-email' | 'signup-name' | 'signup-username' | 'signup-photo' | 'signup-done'
      email: '',
      pass: '',
      name: '',
      username: '',
      photoURL: '',
      bio: '',
      fromGoogleNew: false,
      usernameStatus: 'idle', // 'idle' | 'checking' | 'ok' | 'taken' | 'invalid'
      usernameMsg: '',
      error: '',
      notice: '',
      busy: false
    }
  };

  var usernameCheckTimer = null;

  var closeTimer = null;

  function esc(v) {
    if (typeof window.escapeHTML === 'function') return window.escapeHTML(v);
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getFirebaseConfig() {
    var base = (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG && CLOUD_CONFIG.firebaseAuthConfig)
      ? CLOUD_CONFIG.firebaseAuthConfig
      : {};
    var saved = {};
    try {
      var raw = localStorage.getItem(STORAGE_WEB_CONFIG_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (e) {}

    var dbUrl = saved.databaseURL || base.databaseURL || (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG.firebaseDatabaseURL) || DEFAULT_RTDB_URL;
    dbUrl = String(dbUrl || DEFAULT_RTDB_URL).trim().replace(/\/$/, '');

    return {
      apiKey: String(saved.apiKey || base.apiKey || '').trim(),
      authDomain: String(saved.authDomain || base.authDomain || 'crowed.app').trim(),
      databaseURL: dbUrl,
      projectId: String(saved.projectId || base.projectId || 'crowedapp').trim(),
      appId: String(saved.appId || base.appId || '').trim()
    };
  }

  function isFirebaseConfigured() {
    var cfg = getFirebaseConfig();
    return Boolean(cfg.apiKey && cfg.apiKey.length >= 20);
  }

  function getRtdbBaseUrl() {
    return getFirebaseConfig().databaseURL;
  }

  function normalizeUsername(raw, fallbackName) {
    var clean = String(raw || '').trim().toLowerCase();
    if (clean.indexOf('@') === 0) clean = clean.slice(1);
    clean = clean
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_]/g, '');

    if (!clean && fallbackName) {
      clean = String(fallbackName || '')
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9_]/g, '');
    }
    if (!clean) clean = 'comensal';
    if (clean.length < 3) clean = (clean + 'crw').slice(0, 5);
    clean = clean.slice(0, 20);
    return '@' + clean;
  }

  function cleanHandleKey(username) {
    return String(username || '').replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  }

  function formatMemberSince(ts) {
    var months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    var d = ts ? new Date(ts) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function generatePassportCode(uid) {
    var src = String(uid || (Date.now() + '' + Math.random()));
    var hash = 0;
    for (var i = 0; i < src.length; i++) {
      hash = ((hash * 31) + src.charCodeAt(i)) % 900000;
    }
    var num = 100000 + Math.abs(hash);
    return 'CRW-' + String(num);
  }

  function buildDefaultProfile(opts) {
    opts = opts || {};
    var now = Date.now();
    var displayName = String(opts.displayName || 'Comensal Crowed').trim() || 'Comensal Crowed';
    var email = String(opts.email || '').trim();
    var suggestedHandle = opts.username
      ? normalizeUsername(opts.username, displayName)
      : normalizeUsername('', displayName || (email ? email.split('@')[0] : 'comensal'));

    return {
      uid: opts.uid || ('local_' + now),
      email: email,
      authProvider: opts.authProvider || 'email',
      displayName: displayName,
      username: suggestedHandle,
      memberSince: formatMemberSince(opts.createdAt || now),
      verified: true,
      title: 'Miembro Crowed',
      bio: '',
      passportCode: opts.passportCode || generatePassportCode(opts.uid || email || displayName),
      photoURL: String(opts.photoURL || ''),
      avatarMode: opts.photoURL ? 'photo' : 'letter',
      theme: 'obsidian',
      frame: 'classic',
      banner: 'escandon',
      isPublic: true,
      favoriteTable: '',
      birthday: '',
      tastes: [],
      allergies: [],
      visitsCount: 0,
      stampsCount: 0,
      createdAt: opts.createdAt || now,
      updatedAt: now
    };
  }

  function persistLocalProfile(profile) {
    try {
      if (profile) {
        localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
      } else {
        localStorage.removeItem(STORAGE_PROFILE_KEY);
      }
    } catch (e) {}
  }

  function readPersistedLocalProfile() {
    try {
      var raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && parsed.uid) ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function syncAppIdentityFromProfile(profile) {
    if (!profile) return;
    try {
      var label = profile.username || profile.displayName || '';
      if (label) {
        if (typeof window.currentGuestName !== 'undefined') {
          window.currentGuestName = label;
        }
        var guestIn = document.getElementById('guest-name-input');
        if (guestIn) guestIn.value = label;
        if (typeof writeTenantStorage === 'function') {
          writeTenantStorage('guest-name', label);
        }
        if (typeof syncLoyaltyProfileIdentity === 'function') {
          syncLoyaltyProfileIdentity(profile.displayName || label, '');
        }
      }
    } catch (e) {}
  }

  function notifyProfileUpdated() {
    syncAppIdentityFromProfile(authState.profile);
    try {
      window.dispatchEvent(new CustomEvent('crowed:auth-changed', {
        detail: { profile: authState.profile || null }
      }));
    } catch (e) {}
    if (typeof window.refreshCrowedProfileUI === 'function') {
      window.refreshCrowedProfileUI();
    }
    if (typeof window.renderAppMenuDrawer === 'function') {
      window.renderAppMenuDrawer();
    }
    if (typeof window.renderCrowedPassportModal === 'function') {
      var ppModal = document.getElementById('passport-demo-modal');
      if (ppModal && !ppModal.classList.contains('hidden')) {
        window.renderCrowedPassportModal();
      }
    }
    if (typeof window.renderStorefront === 'function') {
      window.renderStorefront();
    }
    if (window.CrowedHub && typeof window.CrowedHub.render === 'function') {
      window.CrowedHub.render();
    }
    if (window.CrowedFriends && typeof window.CrowedFriends.onAuthChanged === 'function') {
      window.CrowedFriends.onAuthChanged();
    }
  }

  function allocateSequentialPassportCode(fallbackUid) {
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(generatePassportCode(fallbackUid));
    return fetch(base + '/crowed_meta/passportCounter.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cur) {
        var currentNum = (typeof cur === 'number' && cur >= 0) ? cur : null;
        if (currentNum !== null) return currentNum;
        return fetch(base + '/crowed_users.json?shallow=true')
          .then(function (r2) { return r2.ok ? r2.json() : null; })
          .then(function (keysObj) {
            return (keysObj && typeof keysObj === 'object') ? Object.keys(keysObj).length : 0;
          });
      })
      .then(function (baseNum) {
        var nextNum = Math.max(0, Number(baseNum) || 0) + 1;
        return fetch(base + '/crowed_meta/passportCounter.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nextNum)
        }).then(function () {
          return 'CRW-' + String(nextNum).padStart(6, '0');
        });
      })
      .catch(function () {
        return generatePassportCode(fallbackUid);
      });
  }

  function fetchCloudProfile(uid) {
    var base = getRtdbBaseUrl();
    if (!base || !uid) return Promise.resolve(null);
    return fetch(base + '/crowed_users/' + encodeURIComponent(uid) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function checkUsernameAvailable(username, currentUid) {
    var key = cleanHandleKey(username);
    if (!key || key.length < 3) {
      return Promise.resolve({ ok: false, reason: 'El @username debe tener al menos 3 caracteres.' });
    }
    var base = getRtdbBaseUrl();
    if (!base || authState.isLocalSession) {
      return Promise.resolve({ ok: true });
    }
    return fetch(base + '/crowed_usernames/' + encodeURIComponent(key) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (record) {
        if (!record || !record.uid || record.uid === currentUid) {
          return { ok: true };
        }
        return { ok: false, reason: 'Ese @username ya está en uso. Prueba con otro.' };
      })
      .catch(function () {
        return { ok: true };
      });
  }

  function saveCloudProfile(profile, previousHandle) {
    if (!profile || !profile.uid) return Promise.resolve(profile);
    profile.updatedAt = Date.now();
    persistLocalProfile(profile);

    if (authState.isLocalSession || String(profile.uid).indexOf('local_') === 0) {
      return Promise.resolve(profile);
    }

    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(profile);

    var tasks = [
      fetch(base + '/crowed_users/' + encodeURIComponent(profile.uid) + '.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      }).catch(function () {})
    ];

    var newKey = cleanHandleKey(profile.username);
    var oldKey = cleanHandleKey(previousHandle);
    if (newKey) {
      tasks.push(
        fetch(base + '/crowed_usernames/' + encodeURIComponent(newKey) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: profile.uid, username: profile.username, updatedAt: Date.now() })
        }).catch(function () {})
      );
    }
    if (oldKey && oldKey !== newKey) {
      tasks.push(
        fetch(base + '/crowed_usernames/' + encodeURIComponent(oldKey) + '.json', {
          method: 'DELETE'
        }).catch(function () {})
      );
    }
    if (profile.passportCode) {
      tasks.push(
        fetch(base + '/crowed_passports/' + encodeURIComponent(profile.passportCode) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            uid: profile.uid,
            username: profile.username,
            passportCode: profile.passportCode,
            updatedAt: Date.now()
          })
        }).catch(function () {})
      );
    }

    return Promise.all(tasks).then(function () { return profile; });
  }

  function translateAuthError(err) {
    var code = (err && err.code) ? String(err.code) : '';
    var map = {
      'auth/invalid-email': 'El formato del correo electrónico no es válido.',
      'auth/user-disabled': 'Esta cuenta se encuentra deshabilitada.',
      'auth/user-not-found': 'No existe una cuenta registrada con ese correo.',
      'auth/wrong-password': 'Contraseña incorrecta. Intenta de nuevo o restablécela.',
      'auth/invalid-credential': 'Correo o contraseña incorrectos.',
      'auth/email-already-in-use': 'Ya existe una cuenta registrada con ese correo.',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
      'auth/popup-closed-by-user': 'Se cerró la ventana de Google antes de completar el acceso.',
      'auth/cancelled-popup-request': 'Se canceló la solicitud anterior de acceso.',
      'auth/popup-blocked': 'Tu navegador bloqueó la ventana emergente. Intentando redirección...',
      'auth/unauthorized-domain': 'Este dominio aún no está autorizado en Firebase Authentication → Authorized domains.',
      'auth/operation-not-allowed': 'Activa este método de acceso (Google o Correo) en Firebase Authentication.',
      'auth/too-many-requests': 'Demasiados intentos seguidos. Espera un momento antes de intentar de nuevo.',
      'auth/network-request-failed': 'Sin conexión estable con Firebase. Revisa tu internet.'
    };
    return map[code] || (err && err.message ? String(err.message) : 'No se pudo completar la operación.');
  }

  function ensureFirebaseInitialized() {
    if (!isFirebaseConfigured()) return null;
    if (typeof window.firebase === 'undefined' || !window.firebase.auth) return null;

    var cfg = getFirebaseConfig();
    if (!authState.firebaseApp) {
      try {
        var existing = (window.firebase.apps || []).find(function (a) { return a && a.name === 'crowedAuth'; });
        authState.firebaseApp = existing || window.firebase.initializeApp(cfg, 'crowedAuth');
        authState.firebaseAuth = authState.firebaseApp.auth();
        authState.firebaseAuth.languageCode = 'es';
        attachAuthListener();
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[CrowedAuth] Firebase init warning:', e);
        }
        return null;
      }
    }
    return authState.firebaseAuth;
  }

  function attachAuthListener() {
    if (!authState.firebaseAuth || authState.firebaseAuth._crowedBound) return;
    authState.firebaseAuth._crowedBound = true;

    if (typeof authState.firebaseAuth.getRedirectResult === 'function') {
      authState.firebaseAuth.getRedirectResult()
        .then(function (res) {
          if (res && res.user) {
            authState.busy = false;
            closeModal();
            if (typeof showToast === 'function') showToast('Sesión iniciada con Google');
          }
        })
        .catch(function (err) {
          authState.busy = false;
          authState.error = translateAuthError(err);
          renderModalContent();
        });
    }

    authState.firebaseAuth.onAuthStateChanged(function (user) {
      authState.firebaseUser = user || null;
      if (!user) {
        if (!authState.isLocalSession) {
          authState.profile = null;
          persistLocalProfile(null);
          notifyProfileUpdated();
        }
        return;
      }

      authState.isLocalSession = false;
      fetchCloudProfile(user.uid).then(function (cloudProf) {
        if (cloudProf && cloudProf.uid) {
          authState.profile = Object.assign(buildDefaultProfile({
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'Comensal Crowed',
            photoURL: user.photoURL || ''
          }), cloudProf);
          if (user.photoURL && !authState.profile.photoURL) {
            authState.profile.photoURL = user.photoURL;
          }
          persistLocalProfile(authState.profile);
          notifyProfileUpdated();
          return;
        }

        // Usuario nuevo (por Google o primer login): asignar número secuencial CRW-000001, CRW-000002...
        var providerId = (user.providerData && user.providerData[0] && user.providerData[0].providerId) || 'password';
        var draftName = authState.pendingDraft.name || user.displayName || (user.email ? user.email.split('@')[0] : 'Comensal Crowed');
        var draftHandle = authState.pendingDraft.username || normalizeUsername('', draftName);
        authState.pendingDraft = { name: '', username: '', email: '' };
        allocateSequentialPassportCode(user.uid).then(function (seqCode) {
          var created = buildDefaultProfile({
            uid: user.uid,
            email: user.email || '',
            authProvider: providerId.indexOf('google') !== -1 ? 'google' : 'email',
            displayName: draftName,
            username: draftHandle,
            passportCode: seqCode,
            photoURL: user.photoURL || ''
          });
          authState.profile = created;
          saveCloudProfile(created, '').then(function () {
            if (providerId.indexOf('google') !== -1 && (typeof window.currentView === 'undefined' || window.currentView === 'hub')) {
              authState.wizard.active = true;
              authState.wizard.step = 'signup-name';
              authState.wizard.fromGoogleNew = true;
              authState.wizard.name = created.displayName || '';
              authState.wizard.username = String(created.username || '').replace(/^@/, '');
              authState.wizard.photoURL = created.photoURL || '';
              authState.wizard.bio = created.bio || '';
              authState.wizard.error = '';
              authState.wizard.notice = '';
              authState.wizard.busy = false;
              notifyProfileUpdated();
              return;
            }
            notifyProfileUpdated();
            if (providerId.indexOf('google') !== -1) {
              authState.needsHandleOnboarding = true;
              window.CrowedAuth.openModal('edit');
            }
          });
        });
      });
    });
  }

  function renderModalContent() {
    var modal = document.getElementById('crowed-auth-modal');
    if (!modal) return;

    var v = authState.view;
    var prof = authState.profile;
    var errHtml = authState.error ? '<div class="ca-alert is-error">' + esc(authState.error) + '</div>' : '';
    var okHtml = authState.notice ? '<div class="ca-alert is-ok">' + esc(authState.notice) + '</div>' : '';

    var bodyHtml = '';

    if (v === 'firebase_setup') {
      var curCfg = getFirebaseConfig();
      bodyHtml =
        '<div class="ca-head">' +
          '<div>' +
            '<span class="ca-kicker">CONFIGURACIÓN ÚNICA · FIREBASE AUTH</span>' +
            '<h3 class="ca-title">Conectar Google y Correo</h3>' +
          '</div>' +
          '<button type="button" class="ca-close" onclick="CrowedAuth.closeModal()" aria-label="Cerrar">' + CA_SVG.close + '</button>' +
        '</div>' +
        '<p class="ca-lead">Falta agregar tu <strong>API Key pública Web</strong> del proyecto Firebase (<code>' + esc(curCfg.projectId) + '</code>) para activar Google y correos reales.</p>' +
        '<ol class="ca-steps-list">' +
          '<li>En Firebase Console entra a <strong>Authentication → Sign-in method</strong> y activa <strong>Google</strong> y <strong>Correo electrónico/contraseña</strong>.</li>' +
          '<li>En <strong>Authentication → Settings → Authorized domains</strong> agrega <code>crowed.app</code> (y tus subdominios).</li>' +
          '<li>En <strong>Configuración del proyecto → Tus apps → App web</strong> copia tu <code>apiKey</code> y pégala abajo (o en <code>app.js</code>):</li>' +
        '</ol>' +
        errHtml + okHtml +
        '<form class="ca-form" onsubmit="event.preventDefault(); CrowedAuth.submitFirebaseConfig();">' +
          '<label class="ca-field">' +
            '<span>FIREBASE WEB API KEY</span>' +
            '<input type="text" id="ca-cfg-apikey" value="' + esc(curCfg.apiKey) + '" placeholder="AIzaSy..." autocomplete="off" />' +
          '</label>' +
          '<label class="ca-field">' +
            '<span>APP ID (OPCIONAL)</span>' +
            '<input type="text" id="ca-cfg-appid" value="' + esc(curCfg.appId) + '" placeholder="1:...:web:..." autocomplete="off" />' +
          '</label>' +
          '<button type="submit" class="ca-btn-primary">Guardar y activar Firebase Auth</button>' +
        '</form>' +
        '<div class="ca-divider"><span>o prueba el flujo completo ahora mismo</span></div>' +
        '<button type="button" class="ca-btn-secondary" onclick="CrowedAuth.startLocalDemoAccount()">Crear cuenta de prueba local (sin Firebase Key)</button>';
    } else if (v === 'reset') {
      bodyHtml =
        '<div class="ca-head">' +
          '<div>' +
            '<span class="ca-kicker">RECUPERAR ACCESO</span>' +
            '<h3 class="ca-title">Restablecer contraseña</h3>' +
          '</div>' +
          '<button type="button" class="ca-close" onclick="CrowedAuth.closeModal()" aria-label="Cerrar">' + CA_SVG.close + '</button>' +
        '</div>' +
        '<p class="ca-lead">Firebase enviará un enlace automático a tu correo para elegir una nueva contraseña.</p>' +
        errHtml + okHtml +
        '<form class="ca-form" onsubmit="event.preventDefault(); CrowedAuth.submitPasswordReset();">' +
          '<label class="ca-field">' +
            '<span>CORREO ELECTRÓNICO</span>' +
            '<input type="email" id="ca-reset-email" value="' + esc(authState.pendingDraft.email || '') + '" placeholder="tu@correo.com" required />' +
          '</label>' +
          '<button type="submit" class="ca-btn-primary"' + (authState.busy ? ' disabled' : '') + '>' + (authState.busy ? 'Enviando...' : 'Enviar enlace de recuperación') + '</button>' +
        '</form>' +
        '<button type="button" class="ca-text-link" onclick="CrowedAuth.switchView(\'login\')">← Volver a Iniciar sesión</button>';
    } else if (v === 'edit' && prof) {
      var currentAllergies = Array.isArray(prof.allergies) ? prof.allergies : [];
      var tastesStr = Array.isArray(prof.tastes) ? prof.tastes.join(', ') : '';
      bodyHtml =
        '<div class="ca-head">' +
          '<div>' +
            '<span class="ca-kicker">' + (authState.needsHandleOnboarding ? 'BIENVENIDO A CROWED' : 'PERFIL CROWED') + '</span>' +
            '<h3 class="ca-title">' + (authState.needsHandleOnboarding ? 'Personaliza tu perfil' : 'Editar cuenta') + '</h3>' +
          '</div>' +
          '<button type="button" class="ca-close" onclick="CrowedAuth.closeModal()" aria-label="Cerrar">' + CA_SVG.close + '</button>' +
        '</div>' +
        (authState.needsHandleOnboarding ? '<p class="ca-lead">Tu cuenta está activa. Elige tu <strong>@username</strong> único para usar en mesas y grupos.</p>' : '') +
        errHtml + okHtml +
        '<form class="ca-form" onsubmit="event.preventDefault(); CrowedAuth.submitProfileEdit();">' +
          '<div class="ca-media-grid">' +
            '<div class="ca-media-box">' +
              '<div class="ca-media-av-prev">' +
                (prof.photoURL
                  ? '<img src="' + esc(prof.photoURL) + '" alt="Avatar" />'
                  : '<span>' + esc(String(prof.displayName || prof.username || 'C').replace(/^@/, '').charAt(0).toUpperCase() || 'C') + '</span>') +
              '</div>' +
              '<div class="ca-media-actions">' +
                '<span class="ca-media-lbl">FOTO DE PERFIL</span>' +
                '<div class="ca-media-btns">' +
                  '<label class="ca-media-btn">Subir foto<input type="file" accept="image/*" hidden onchange="CrowedAuth.handlePhotoUpload(this)" /></label>' +
                  (prof.photoURL ? '<button type="button" class="ca-media-clear" onclick="CrowedAuth.clearProfilePhoto()">Quitar</button>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ca-media-box">' +
              '<div class="ca-media-ban-prev"' + (prof.bannerURL ? ' style="background-image:url(\'' + esc(prof.bannerURL) + '\');"' : '') + '></div>' +
              '<div class="ca-media-actions">' +
                '<span class="ca-media-lbl">BANNER</span>' +
                '<div class="ca-media-btns">' +
                  '<label class="ca-media-btn">Subir banner<input type="file" accept="image/*" hidden onchange="CrowedAuth.handleBannerUpload(this)" /></label>' +
                  (prof.bannerURL ? '<button type="button" class="ca-media-clear" onclick="CrowedAuth.clearProfileBanner()">Quitar</button>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ca-form-row">' +
            '<label class="ca-field">' +
              '<span>NOMBRE</span>' +
              '<input type="text" id="ca-edit-name" value="' + esc(prof.displayName || '') + '" maxlength="36" required />' +
            '</label>' +
            '<label class="ca-field">' +
              '<span>@USERNAME ÚNICO</span>' +
              '<input type="text" id="ca-edit-username" value="' + esc(prof.username || '') + '" maxlength="22" placeholder="@tunombre" required />' +
            '</label>' +
          '</div>' +
          '<label class="ca-field">' +
            '<span>TÍTULO DE PERFIL</span>' +
            '<input type="text" id="ca-edit-title" value="' + esc(prof.title || '') + '" maxlength="40" placeholder="Ej: Fan de los tacos al pastor" />' +
          '</label>' +
          '<label class="ca-field">' +
            '<span>BIO CORTA</span>' +
            '<input type="text" id="ca-edit-bio" value="' + esc(prof.bio || '') + '" maxlength="110" />' +
          '</label>' +
          '<div class="ca-form-row">' +
            '<label class="ca-field">' +
              '<span>MESA FAVORITA</span>' +
              '<input type="text" id="ca-edit-table" value="' + esc(prof.favoriteTable || '') + '" maxlength="42" />' +
            '</label>' +
            '<label class="ca-field">' +
              '<span>CUMPLEAÑOS</span>' +
              '<input type="text" id="ca-edit-bday" value="' + esc(prof.birthday || '') + '" maxlength="24" placeholder="Ej: 14 de octubre" />' +
            '</label>' +
          '</div>' +
          '<label class="ca-field">' +
            '<span>GUSTOS (SEPARADOS POR COMA)</span>' +
            '<input type="text" id="ca-edit-tastes" value="' + esc(tastesStr) + '" placeholder="Tacos, Hot Dogs, Café..." />' +
          '</label>' +
          '<div class="ca-field">' +
            '<span>ALERGIAS O PREFERENCIAS AL PEDIR</span>' +
            '<div class="ca-chip-picker" id="ca-edit-allergies">' +
              ALLERGY_OPTIONS.map(function (al) {
                var active = currentAllergies.indexOf(al) !== -1;
                return '<button type="button" class="ca-pick-chip' + (active ? ' active' : '') + '" data-allergy="' + esc(al) + '" onclick="this.classList.toggle(\'active\')">' + esc(al) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<button type="submit" class="ca-btn-primary"' + (authState.busy ? ' disabled' : '') + '>' + (authState.busy ? 'Guardando...' : 'Guardar cambios') + '</button>' +
        '</form>' +
        (authState.firebaseUser && !authState.firebaseUser.emailVerified && prof.authProvider === 'email'
          ? '<div style="margin-top:14px;padding:11px 12px;border-radius:12px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;color:#b45309;">' +
              '<span>Tu correo aún no está verificado.</span>' +
              '<button type="button" class="ca-text-link" style="white-space:nowrap;font-weight:700;" onclick="CrowedAuth.resendVerificationEmail()">Reenviar</button>' +
            '</div>'
          : '') +
        '<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(0,0,0,0.08);text-align:center;">' +
          '<button type="button" class="ca-text-link" style="color:#dc2626;font-size:12px;font-weight:600;" onclick="CrowedAuth.deleteAccount()">Eliminar mi cuenta permanentemente</button>' +
        '</div>';
    } else {
      var isReg = v === 'register';
      bodyHtml =
        '<div class="ca-head">' +
          '<div class="ca-brand-lockup">' +
            '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" />' +
            '<div>' +
              '<span class="ca-kicker">CUENTA CROWED</span>' +
              '<h3 class="ca-title">' + (isReg ? 'Crea tu perfil gratis' : 'Inicia sesión') + '</h3>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="ca-close" onclick="CrowedAuth.closeModal()" aria-label="Cerrar">' + CA_SVG.close + '</button>' +
        '</div>' +
        '<div class="ca-tabs" role="tablist">' +
          '<button type="button" class="ca-tab' + (!isReg ? ' active' : '') + '" onclick="CrowedAuth.switchView(\'login\')">Iniciar sesión</button>' +
          '<button type="button" class="ca-tab' + (isReg ? ' active' : '') + '" onclick="CrowedAuth.switchView(\'register\')">Crear cuenta</button>' +
        '</div>' +
        errHtml + okHtml +
        '<button type="button" class="ca-btn-google" onclick="CrowedAuth.signInWithGoogle()"' + (authState.busy ? ' disabled' : '') + '>' +
          CA_SVG.googleColor +
          '<span>Continuar con Google</span>' +
        '</button>' +
        '<div class="ca-divider"><span>o con tu correo</span></div>' +
        (isReg
          ? '<form class="ca-form" onsubmit="event.preventDefault(); CrowedAuth.submitEmailRegister();">' +
              '<div class="ca-form-row">' +
                '<label class="ca-field">' +
                  '<span>NOMBRE</span>' +
                  '<input type="text" id="ca-reg-name" placeholder="Tu nombre" maxlength="36" required />' +
                '</label>' +
                '<label class="ca-field">' +
                  '<span>@USERNAME</span>' +
                  '<input type="text" id="ca-reg-username" placeholder="@usuario" maxlength="22" required />' +
                '</label>' +
              '</div>' +
              '<label class="ca-field">' +
                '<span>CORREO ELECTRÓNICO</span>' +
                '<input type="email" id="ca-reg-email" placeholder="tu@correo.com" required />' +
              '</label>' +
              '<label class="ca-field">' +
                '<span>CONTRASEÑA (MÍN. 6 CARACTERES)</span>' +
                '<input type="password" id="ca-reg-pass" minlength="6" placeholder="••••••••" required />' +
              '</label>' +
              '<button type="submit" class="ca-btn-primary"' + (authState.busy ? ' disabled' : '') + '>' + (authState.busy ? 'Creando cuenta...' : 'Crear cuenta y entrar') + '</button>' +
            '</form>'
          : '<form class="ca-form" onsubmit="event.preventDefault(); CrowedAuth.submitEmailLogin();">' +
              '<label class="ca-field">' +
                '<span>CORREO ELECTRÓNICO</span>' +
                '<input type="email" id="ca-login-email" placeholder="tu@correo.com" required />' +
              '</label>' +
              '<label class="ca-field">' +
                '<span>CONTRASEÑA</span>' +
                '<input type="password" id="ca-login-pass" placeholder="••••••••" required />' +
              '</label>' +
              '<div class="ca-row-between">' +
                '<button type="button" class="ca-text-link" onclick="CrowedAuth.switchView(\'reset\')">¿Olvidaste tu contraseña?</button>' +
                (!isFirebaseConfigured() ? '<button type="button" class="ca-text-link is-muted" onclick="CrowedAuth.switchView(\'firebase_setup\')">' + CA_SVG.settings + ' Conectar Firebase</button>' : '') +
              '</div>' +
              '<button type="submit" class="ca-btn-primary"' + (authState.busy ? ' disabled' : '') + '>' + (authState.busy ? 'Entrando...' : 'Entrar con correo') + '</button>' +
            '</form>') +
        '<p class="ca-foot-note">' + CA_SVG.shield + ' <span>Guarda tus Puntos Crowed, tu orden habitual y tu Crowed Passport en la nube.</span></p>';
    }

    modal.innerHTML = bodyHtml;
  }

  function openModal(initialView, opts) {
    if (typeof closeAppMenuDrawer === 'function') closeAppMenuDrawer();
    if (typeof closeHeaderInfoSheet === 'function') closeHeaderInfoSheet();
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    authState.error = '';
    authState.notice = '';
    authState.view = initialView || (authState.profile ? 'edit' : 'login');

    var ov = document.getElementById('crowed-auth-overlay');
    var modal = document.getElementById('crowed-auth-modal');
    if (!ov || !modal) return;

    renderModalContent();
    ov.classList.remove('hidden');
    modal.classList.remove('hidden', 'is-closing');
    void modal.offsetWidth;
    ov.classList.add('open');
    modal.classList.add('open');
    authState.isOpen = true;

    if (opts && opts.triggerGoogle) {
      signInWithGoogle();
    }
  }

  function closeModal() {
    var ov = document.getElementById('crowed-auth-overlay');
    var modal = document.getElementById('crowed-auth-modal');
    if (!ov || !modal || !authState.isOpen) return;

    ov.classList.remove('open');
    modal.classList.remove('open');
    modal.classList.add('is-closing');
    authState.isOpen = false;
    authState.needsHandleOnboarding = false;

    closeTimer = setTimeout(function () {
      ov.classList.add('hidden');
      modal.classList.add('hidden');
      modal.classList.remove('is-closing');
      closeTimer = null;
    }, 240);
  }

  function switchView(nextView) {
    authState.error = '';
    authState.notice = '';
    authState.view = nextView;
    renderModalContent();
  }

  function signInWithGoogle() {
    if (!isFirebaseConfigured()) {
      authState.error = '';
      authState.notice = '';
      authState.view = 'firebase_setup';
      renderModalContent();
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.error = 'No se pudo cargar Firebase Auth en este momento. Recarga la página.';
      renderModalContent();
      return;
    }

    authState.busy = true;
    authState.error = '';
    renderModalContent();

    var provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    auth.signInWithPopup(provider)
      .then(function () {
        authState.busy = false;
        closeModal();
        if (typeof showToast === 'function') showToast('Sesión iniciada con Google');
      })
      .catch(function (err) {
        if (err && err.code === 'auth/popup-blocked') {
          auth.signInWithRedirect(provider).catch(function (err2) {
            authState.busy = false;
            authState.error = translateAuthError(err2);
            renderModalContent();
          });
          return;
        }
        authState.busy = false;
        authState.error = translateAuthError(err);
        renderModalContent();
      });
  }

  function submitEmailRegister() {
    var nameEl = document.getElementById('ca-reg-name');
    var userEl = document.getElementById('ca-reg-username');
    var emailEl = document.getElementById('ca-reg-email');
    var passEl = document.getElementById('ca-reg-pass');
    var name = nameEl ? nameEl.value.trim() : '';
    var username = normalizeUsername(userEl ? userEl.value : '', name);
    var email = emailEl ? emailEl.value.trim() : '';
    var pass = passEl ? passEl.value : '';

    if (!name || !email || pass.length < 6) {
      authState.error = 'Completa tu nombre, correo y una contraseña de al menos 6 caracteres.';
      renderModalContent();
      return;
    }

    if (!isFirebaseConfigured()) {
      authState.pendingDraft = { name: name, username: username, email: email };
      authState.view = 'firebase_setup';
      authState.error = '';
      renderModalContent();
      return;
    }

    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.error = 'No se pudo inicializar Firebase Auth.';
      renderModalContent();
      return;
    }

    authState.busy = true;
    authState.error = '';
    renderModalContent();

    checkUsernameAvailable(username, '').then(function (check) {
      if (!check.ok) {
        authState.busy = false;
        authState.error = check.reason;
        renderModalContent();
        return;
      }

      authState.pendingDraft = { name: name, username: username, email: email };
      auth.createUserWithEmailAndPassword(email, pass)
        .then(function (cred) {
          var u = cred && cred.user;
          if (u && typeof u.updateProfile === 'function') {
            return u.updateProfile({ displayName: name }).then(function () { return cred; });
          }
          return cred;
        })
        .then(function (cred) {
          var u = cred && cred.user;
          if (u && typeof u.sendEmailVerification === 'function') {
            u.sendEmailVerification().catch(function () {});
          }
          authState.busy = false;
          closeModal();
          if (typeof showToast === 'function') showToast('Cuenta creada · Bienvenido ' + username);
        })
        .catch(function (err) {
          authState.busy = false;
          authState.error = translateAuthError(err);
          renderModalContent();
        });
    });
  }

  function submitEmailLogin() {
    var emailEl = document.getElementById('ca-login-email');
    var passEl = document.getElementById('ca-login-pass');
    var email = emailEl ? emailEl.value.trim() : '';
    var pass = passEl ? passEl.value : '';

    if (!email || !pass) {
      authState.error = 'Escribe tu correo y contraseña.';
      renderModalContent();
      return;
    }

    if (!isFirebaseConfigured()) {
      authState.pendingDraft.email = email;
      authState.view = 'firebase_setup';
      renderModalContent();
      return;
    }

    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.error = 'No se pudo inicializar Firebase Auth.';
      renderModalContent();
      return;
    }

    authState.busy = true;
    authState.error = '';
    renderModalContent();

    auth.signInWithEmailAndPassword(email, pass)
      .then(function () {
        authState.busy = false;
        closeModal();
        if (typeof showToast === 'function') showToast('Bienvenido de vuelta a Crowed');
      })
      .catch(function (err) {
        authState.busy = false;
        authState.pendingDraft.email = email;
        authState.error = translateAuthError(err);
        renderModalContent();
      });
  }

  function submitPasswordReset() {
    var emailEl = document.getElementById('ca-reset-email');
    var email = emailEl ? emailEl.value.trim() : '';
    if (!email) {
      authState.error = 'Escribe tu correo para enviarte el enlace.';
      renderModalContent();
      return;
    }
    if (!isFirebaseConfigured()) {
      authState.pendingDraft.email = email;
      authState.view = 'firebase_setup';
      renderModalContent();
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.error = 'No se pudo inicializar Firebase Auth.';
      renderModalContent();
      return;
    }

    authState.busy = true;
    authState.error = '';
    authState.notice = '';
    renderModalContent();

    auth.sendPasswordResetEmail(email)
      .then(function () {
        authState.busy = false;
        authState.notice = 'Listo. Te enviamos un correo automático para restablecer tu contraseña.';
        renderModalContent();
      })
      .catch(function (err) {
        authState.busy = false;
        authState.error = translateAuthError(err);
        renderModalContent();
      });
  }

  function submitProfileEdit() {
    if (!authState.profile) return;
    var nameEl = document.getElementById('ca-edit-name');
    var userEl = document.getElementById('ca-edit-username');
    var titleEl = document.getElementById('ca-edit-title');
    var bioEl = document.getElementById('ca-edit-bio');
    var tableEl = document.getElementById('ca-edit-table');
    var bdayEl = document.getElementById('ca-edit-bday');
    var tastesEl = document.getElementById('ca-edit-tastes');
    var allergyNodes = document.querySelectorAll('#ca-edit-allergies .ca-pick-chip.active');

    var nextName = nameEl ? nameEl.value.trim() : authState.profile.displayName;
    var nextUsername = normalizeUsername(userEl ? userEl.value : '', nextName);
    var prevUsername = authState.profile.username;
    var nextAllergies = Array.prototype.map.call(allergyNodes, function (n) {
      return n.getAttribute('data-allergy');
    }).filter(Boolean);
    var nextTastes = (tastesEl ? tastesEl.value : '')
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean)
      .slice(0, 8);

    authState.busy = true;
    authState.error = '';
    renderModalContent();

    checkUsernameAvailable(nextUsername, authState.profile.uid).then(function (check) {
      if (!check.ok) {
        authState.busy = false;
        authState.error = check.reason;
        renderModalContent();
        return;
      }

      authState.profile.displayName = nextName || authState.profile.displayName;
      authState.profile.username = nextUsername;
      authState.profile.title = (titleEl ? titleEl.value.trim() : '') || 'Miembro Crowed';
      authState.profile.bio = (bioEl ? bioEl.value.trim() : '') || '';
      authState.profile.favoriteTable = (tableEl ? tableEl.value.trim() : '') || '';
      authState.profile.birthday = (bdayEl ? bdayEl.value.trim() : '') || '';
      authState.profile.tastes = nextTastes;
      authState.profile.allergies = nextAllergies;

      saveCloudProfile(authState.profile, prevUsername).then(function () {
        authState.busy = false;
        authState.needsHandleOnboarding = false;
        notifyProfileUpdated();
        closeModal();
        if (typeof showToast === 'function') showToast('Perfil actualizado (' + nextUsername + ')');
      });
    });
  }

  function submitFirebaseConfig() {
    var apiEl = document.getElementById('ca-cfg-apikey');
    var appEl = document.getElementById('ca-cfg-appid');
    var apiKey = apiEl ? apiEl.value.trim() : '';
    var appId = appEl ? appEl.value.trim() : '';

    if (!apiKey || apiKey.length < 20) {
      authState.error = 'Pega una Firebase Web API Key válida (empieza con AIza...).';
      renderModalContent();
      return;
    }

    try {
      var cur = getFirebaseConfig();
      cur.apiKey = apiKey;
      if (appId) cur.appId = appId;
      localStorage.setItem(STORAGE_WEB_CONFIG_KEY, JSON.stringify(cur));
      authState.firebaseApp = null;
      authState.firebaseAuth = null;
      ensureFirebaseInitialized();
      authState.error = '';
      authState.notice = 'Firebase Auth conectado correctamente. Ya puedes entrar con Google o correo.';
      authState.view = 'login';
      renderModalContent();
    } catch (e) {
      authState.error = 'No se pudo guardar la configuración en este navegador.';
      renderModalContent();
    }
  }

  function startLocalDemoAccount() {
    var name = authState.pendingDraft.name || 'Comensal Demo';
    var handle = authState.pendingDraft.username || normalizeUsername('', name);
    var email = authState.pendingDraft.email || 'invitado@crowed.app';
    authState.isLocalSession = true;
    authState.profile = buildDefaultProfile({
      uid: 'local_' + Date.now(),
      email: email,
      authProvider: 'local',
      displayName: name,
      username: handle
    });
    authState.pendingDraft = { name: '', username: '', email: '' };
    persistLocalProfile(authState.profile);
    notifyProfileUpdated();
    authState.needsHandleOnboarding = true;
    authState.view = 'edit';
    renderModalContent();
    if (typeof showToast === 'function') showToast('Perfil local creado · Personaliza tu @username');
  }

  function saveProfilePatch(patch) {
    if (!authState.profile || !patch) return Promise.resolve(null);
    var prev = authState.profile.username;
    Object.assign(authState.profile, patch);
    return saveCloudProfile(authState.profile, prev).then(function (saved) {
      notifyProfileUpdated();
      return saved;
    });
  }

  function signOut() {
    authState.isLocalSession = false;
    authState.profile = null;
    persistLocalProfile(null);
    var finalize = function () {
      notifyProfileUpdated();
      if (typeof showToast === 'function') showToast('Sesión cerrada');
    };
    if (authState.firebaseAuth) {
      return authState.firebaseAuth.signOut().then(finalize).catch(finalize);
    }
    finalize();
    return Promise.resolve();
  }

  function bootCrowedAuth() {
    var cached = readPersistedLocalProfile();
    if (cached) {
      authState.profile = cached;
      authState.isLocalSession = String(cached.uid || '').indexOf('local_') === 0;
      notifyProfileUpdated();
    }
    ensureFirebaseInitialized();

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && authState.isOpen) {
        closeModal();
      }
    });
  }

  function resendVerificationEmail() {
    var u = authState.firebaseUser;
    if (!u || typeof u.sendEmailVerification !== 'function') {
      authState.error = 'No hay una sesión de correo activa para verificar.';
      renderModalContent();
      return;
    }
    authState.busy = true;
    authState.error = '';
    authState.success = '';
    renderModalContent();
    u.sendEmailVerification()
      .then(function () {
        authState.busy = false;
        authState.success = 'Te reenviamos el correo de verificación. Revisa tu bandeja o spam.';
        renderModalContent();
        if (typeof showToast === 'function') showToast('Correo de verificación reenviado');
      })
      .catch(function (err) {
        authState.busy = false;
        authState.error = translateAuthError(err);
        renderModalContent();
      });
  }

  function deleteAccount() {
    var prof = authState.profile;
    if (!prof) return;
    var ok = window.confirm('¿Seguro que deseas eliminar tu cuenta de Crowed (' + (prof.username || prof.email || '') + ') permanentemente? Esta acción no se puede deshacer.');
    if (!ok) return;

    authState.busy = true;
    authState.error = '';
    authState.success = '';
    renderModalContent();

    var base = getRtdbBaseUrl();
    var cleanupCloud = function () {
      var tasks = [];
      if (base && prof.uid) {
        tasks.push(fetch(base + '/crowed_users/' + encodeURIComponent(prof.uid) + '.json', { method: 'DELETE' }).catch(function () {}));
      }
      if (base && prof.username) {
        var uKey = String(prof.username).replace(/^@/, '').toLowerCase();
        if (uKey) tasks.push(fetch(base + '/crowed_usernames/' + encodeURIComponent(uKey) + '.json', { method: 'DELETE' }).catch(function () {}));
      }
      if (base && prof.passportCode) {
        tasks.push(fetch(base + '/crowed_passports/' + encodeURIComponent(prof.passportCode) + '.json', { method: 'DELETE' }).catch(function () {}));
      }
      return Promise.all(tasks);
    };

    var finishLocal = function () {
      authState.busy = false;
      authState.firebaseUser = null;
      authState.profile = null;
      authState.isLocalSession = false;
      persistLocalProfile(null);
      notifyProfileUpdated();
      closeModal();
      if (typeof showToast === 'function') showToast('Tu cuenta fue eliminada correctamente');
    };

    var u = authState.firebaseUser;
    if (u && typeof u.delete === 'function') {
      cleanupCloud()
        .then(function () { return u.delete(); })
        .then(finishLocal)
        .catch(function (err) {
          authState.busy = false;
          if (err && err.code === 'auth/requires-recent-login') {
            authState.error = 'Por seguridad, cierra sesión, vuelve a entrar e intenta eliminar tu cuenta de nuevo.';
          } else {
            authState.error = translateAuthError(err);
          }
          renderModalContent();
        });
      return;
    }

    cleanupCloud().then(finishLocal);
  }

  function compressImageToDataUrl(file, maxW, maxH, quality) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('Selecciona una imagen válida.'));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('No se pudo leer el archivo.')); };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () { reject(new Error('No se pudo procesar la imagen.')); };
        img.onload = function () {
          var w = img.width || 1;
          var h = img.height || 1;
          var ratio = Math.min(maxW / w, maxH / h, 1);
          var tw = Math.max(1, Math.round(w * ratio));
          var th = Math.max(1, Math.round(h * ratio));
          var canvas = document.createElement('canvas');
          canvas.width = tw;
          canvas.height = th;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, tw, th);
          resolve(canvas.toDataURL('image/jpeg', quality || 0.8));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function handlePhotoUpload(inputEl) {
    var file = inputEl && inputEl.files && inputEl.files[0];
    if (!file || !authState.profile) return;
    authState.busy = true;
    authState.error = '';
    renderModalContent();
    compressImageToDataUrl(file, 320, 320, 0.82)
      .then(function (dataUrl) {
        authState.busy = false;
        saveProfilePatch({ photoURL: dataUrl, avatarMode: 'photo' });
        authState.success = 'Foto de perfil actualizada.';
        renderModalContent();
        if (typeof showToast === 'function') showToast('Foto de perfil guardada');
      })
      .catch(function (err) {
        authState.busy = false;
        authState.error = err && err.message ? err.message : 'No se pudo subir la foto.';
        renderModalContent();
      });
  }

  function clearProfilePhoto() {
    if (!authState.profile) return;
    saveProfilePatch({ photoURL: '', avatarMode: 'letter' });
    authState.success = 'Foto de perfil eliminada.';
    renderModalContent();
  }

  function handleBannerUpload(inputEl) {
    var file = inputEl && inputEl.files && inputEl.files[0];
    if (!file || !authState.profile) return;
    authState.busy = true;
    authState.error = '';
    renderModalContent();
    compressImageToDataUrl(file, 900, 360, 0.78)
      .then(function (dataUrl) {
        authState.busy = false;
        saveProfilePatch({ bannerURL: dataUrl });
        authState.success = 'Banner actualizado.';
        renderModalContent();
        if (typeof showToast === 'function') showToast('Banner de perfil guardado');
      })
      .catch(function (err) {
        authState.busy = false;
        authState.error = err && err.message ? err.message : 'No se pudo subir el banner.';
        renderModalContent();
      });
  }

  function clearProfileBanner() {
    if (!authState.profile) return;
    saveProfilePatch({ bannerURL: '' });
    authState.success = 'Banner personalizado eliminado.';
    renderModalContent();
  }

  function refreshOnboardingHost() {
    if (window.CrowedHub && typeof window.CrowedHub.render === 'function') {
      window.CrowedHub.render();
    }
  }

  function isOnboardingActive() {
    return Boolean(authState.wizard.active);
  }

  function shouldShowOnboardingGate() {
    return !authState.profile || Boolean(authState.wizard.active);
  }

  function wizardSyncField(field, val) {
    if (!field) return;
    authState.wizard[field] = String(val == null ? '' : val);
  }

  function wizardGo(step) {
    authState.wizard.error = '';
    authState.wizard.notice = '';
    authState.wizard.busy = false;
    authState.wizard.step = step;
    if (step !== 'welcome') {
      authState.wizard.active = true;
    } else if (!authState.profile) {
      authState.wizard.active = false;
    }
    refreshOnboardingHost();
    setTimeout(function () {
      var focusId = null;
      if (step === 'login') focusId = 'ob-login-email';
      else if (step === 'reset') focusId = 'ob-reset-email';
      else if (step === 'signup-email') focusId = 'ob-reg-email';
      else if (step === 'signup-name') focusId = 'ob-reg-name';
      else if (step === 'signup-username') focusId = 'ob-reg-username';
      else if (step === 'signup-photo') focusId = 'ob-reg-bio';
      if (focusId) {
        var el = document.getElementById(focusId);
        if (el) el.focus();
      }
    }, 60);
  }

  function wizardGoogleSignIn(isSignupFlow) {
    if (!isFirebaseConfigured()) {
      openModal('firebase_setup');
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.wizard.error = 'No se pudo cargar Firebase Auth. Recarga la página.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.active = Boolean(isSignupFlow);
    authState.wizard.busy = true;
    authState.wizard.error = '';
    authState.wizard.notice = '';
    refreshOnboardingHost();

    var provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    auth.signInWithPopup(provider)
      .then(function () {
        authState.wizard.busy = false;
        refreshOnboardingHost();
      })
      .catch(function (err) {
        if (err && err.code === 'auth/popup-blocked') {
          auth.signInWithRedirect(provider).catch(function (err2) {
            authState.wizard.busy = false;
            authState.wizard.error = translateAuthError(err2);
            refreshOnboardingHost();
          });
          return;
        }
        authState.wizard.busy = false;
        authState.wizard.error = translateAuthError(err);
        refreshOnboardingHost();
      });
  }

  function wizardSubmitLogin() {
    var emailEl = document.getElementById('ob-login-email');
    var passEl = document.getElementById('ob-login-pass');
    var email = emailEl ? emailEl.value.trim() : '';
    var pass = passEl ? passEl.value : '';
    authState.wizard.email = email;
    if (!email || !pass) {
      authState.wizard.error = 'Escribe tu correo y contraseña.';
      refreshOnboardingHost();
      return;
    }
    if (!isFirebaseConfigured()) {
      openModal('firebase_setup');
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.wizard.error = 'No se pudo inicializar Firebase Auth.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.busy = true;
    authState.wizard.error = '';
    refreshOnboardingHost();

    auth.signInWithEmailAndPassword(email, pass)
      .then(function () {
        authState.wizard.busy = false;
        authState.wizard.active = false;
        authState.wizard.step = 'welcome';
        if (typeof showToast === 'function') showToast('Bienvenido de vuelta a Crowed');
        refreshOnboardingHost();
      })
      .catch(function (err) {
        authState.wizard.busy = false;
        authState.wizard.error = translateAuthError(err);
        refreshOnboardingHost();
      });
  }

  function wizardSubmitReset() {
    var emailEl = document.getElementById('ob-reset-email');
    var email = emailEl ? emailEl.value.trim() : '';
    authState.wizard.email = email;
    if (!email) {
      authState.wizard.error = 'Escribe tu correo para enviarte el enlace.';
      refreshOnboardingHost();
      return;
    }
    if (!isFirebaseConfigured()) {
      openModal('firebase_setup');
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      authState.wizard.error = 'No se pudo inicializar Firebase Auth.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.busy = true;
    authState.wizard.error = '';
    authState.wizard.notice = '';
    refreshOnboardingHost();

    auth.sendPasswordResetEmail(email)
      .then(function () {
        authState.wizard.busy = false;
        authState.wizard.notice = 'Te enviamos un enlace a tu correo para restablecer tu contraseña.';
        refreshOnboardingHost();
      })
      .catch(function (err) {
        authState.wizard.busy = false;
        authState.wizard.error = translateAuthError(err);
        refreshOnboardingHost();
      });
  }

  function wizardSubmitEmailStep() {
    var emailEl = document.getElementById('ob-reg-email');
    var passEl = document.getElementById('ob-reg-pass');
    var email = emailEl ? emailEl.value.trim() : '';
    var pass = passEl ? passEl.value : '';
    authState.wizard.email = email;
    authState.wizard.pass = pass;
    if (!email || email.indexOf('@') === -1) {
      authState.wizard.error = 'Escribe un correo electrónico válido.';
      refreshOnboardingHost();
      return;
    }
    if (pass.length < 6) {
      authState.wizard.error = 'Tu contraseña debe tener al menos 6 caracteres.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.error = '';
    authState.wizard.step = 'signup-name';
    refreshOnboardingHost();
  }

  function wizardSubmitNameStep() {
    var nameEl = document.getElementById('ob-reg-name');
    var name = nameEl ? nameEl.value.trim() : '';
    if (!name || name.length < 2) {
      authState.wizard.error = 'Escribe tu nombre para continuar.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.name = name;
    if (!authState.wizard.username) {
      authState.wizard.username = normalizeUsername('', name).replace(/^@/, '');
    }
    authState.wizard.error = '';
    authState.wizard.step = 'signup-username';
    refreshOnboardingHost();
    wizardCheckUsernameLive(authState.wizard.username);
  }

  function wizardCheckUsernameLive(rawVal) {
    var cleaned = String(rawVal || '').toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9_]/g, '').slice(0, 20);
    authState.wizard.username = cleaned;
    if (usernameCheckTimer) clearTimeout(usernameCheckTimer);

    if (!cleaned || cleaned.length < 3) {
      authState.wizard.usernameStatus = cleaned ? 'invalid' : 'idle';
      authState.wizard.usernameMsg = cleaned ? 'Mínimo 3 caracteres (letras, números o _).' : '';
      updateWizardUsernameFeedback();
      return;
    }

    authState.wizard.usernameStatus = 'checking';
    authState.wizard.usernameMsg = 'Comprobando disponibilidad...';
    updateWizardUsernameFeedback();

    var currentUid = authState.profile ? authState.profile.uid : '';
    usernameCheckTimer = setTimeout(function () {
      checkUsernameAvailable('@' + cleaned, currentUid).then(function (res) {
        if (authState.wizard.username !== cleaned) return;
        if (res && res.ok) {
          authState.wizard.usernameStatus = 'ok';
          authState.wizard.usernameMsg = '@' + cleaned + ' está disponible.';
        } else {
          authState.wizard.usernameStatus = 'taken';
          authState.wizard.usernameMsg = (res && res.reason) || 'Ese @username ya está en uso.';
        }
        updateWizardUsernameFeedback();
      });
    }, 280);
  }

  function updateWizardUsernameFeedback() {
    var el = document.getElementById('ob-username-status');
    var btn = document.getElementById('ob-username-next');
    var w = authState.wizard;
    if (el) {
      el.className = 'cob-status' + (w.usernameStatus === 'ok' ? ' is-ok' : (w.usernameStatus === 'taken' || w.usernameStatus === 'invalid' ? ' is-err' : ''));
      el.textContent = w.usernameMsg || '';
    }
    if (btn) {
      btn.disabled = (w.usernameStatus === 'taken' || w.usernameStatus === 'invalid' || w.username.length < 3 || w.busy);
    }
  }

  function wizardSubmitUsernameStep() {
    var inp = document.getElementById('ob-reg-username');
    var val = inp ? inp.value : authState.wizard.username;
    var cleaned = String(val || '').toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9_]/g, '').slice(0, 20);
    authState.wizard.username = cleaned;
    if (cleaned.length < 3) {
      authState.wizard.error = 'Elige un @username de al menos 3 caracteres.';
      refreshOnboardingHost();
      return;
    }
    authState.wizard.busy = true;
    authState.wizard.error = '';
    refreshOnboardingHost();

    var currentUid = authState.profile ? authState.profile.uid : '';
    checkUsernameAvailable('@' + cleaned, currentUid).then(function (res) {
      authState.wizard.busy = false;
      if (!res || !res.ok) {
        authState.wizard.usernameStatus = 'taken';
        authState.wizard.error = (res && res.reason) || 'Ese @username ya está en uso.';
        refreshOnboardingHost();
        return;
      }
      authState.wizard.step = 'signup-photo';
      refreshOnboardingHost();
    });
  }

  function wizardHandlePhotoUpload(inputEl) {
    var file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    authState.wizard.busy = true;
    authState.wizard.error = '';
    refreshOnboardingHost();
    compressImageToDataUrl(file, 320, 320, 0.82)
      .then(function (dataUrl) {
        authState.wizard.busy = false;
        authState.wizard.photoURL = dataUrl;
        refreshOnboardingHost();
      })
      .catch(function (err) {
        authState.wizard.busy = false;
        authState.wizard.error = (err && err.message) || 'No se pudo procesar la foto.';
        refreshOnboardingHost();
      });
  }

  function wizardClearPhoto() {
    authState.wizard.photoURL = '';
    refreshOnboardingHost();
  }

  function wizardFinalizeAccount(skipPhoto) {
    var bioEl = document.getElementById('ob-reg-bio');
    if (bioEl && !skipPhoto) {
      authState.wizard.bio = bioEl.value.trim();
    }
    var w = authState.wizard;
    var finalName = w.name || 'Comensal Crowed';
    var finalHandle = normalizeUsername(w.username, finalName);
    var finalPhoto = skipPhoto ? '' : (w.photoURL || '');
    var finalBio = skipPhoto ? '' : (w.bio || '');

    // Si ya existe cuenta (flujo nuevo con Google), solo actualizamos su perfil
    if (authState.profile && w.fromGoogleNew) {
      w.busy = true;
      w.error = '';
      refreshOnboardingHost();
      var prevHandle = authState.profile.username;
      authState.profile.displayName = finalName;
      authState.profile.username = finalHandle;
      authState.profile.bio = finalBio;
      if (finalPhoto) {
        authState.profile.photoURL = finalPhoto;
        authState.profile.avatarMode = 'photo';
      }
      saveCloudProfile(authState.profile, prevHandle).then(function () {
        w.busy = false;
        w.step = 'signup-done';
        refreshOnboardingHost();
      });
      return;
    }

    // Flujo de registro por correo
    if (!isFirebaseConfigured()) {
      openModal('firebase_setup');
      return;
    }
    var auth = ensureFirebaseInitialized();
    if (!auth) {
      w.error = 'No se pudo inicializar Firebase Auth.';
      refreshOnboardingHost();
      return;
    }

    w.busy = true;
    w.error = '';
    refreshOnboardingHost();

    authState.pendingDraft = {
      name: finalName,
      username: finalHandle,
      email: w.email
    };

    auth.createUserWithEmailAndPassword(w.email, w.pass)
      .then(function (cred) {
        var u = cred && cred.user;
        var tasks = [];
        if (u && typeof u.updateProfile === 'function') {
          tasks.push(u.updateProfile({ displayName: finalName }).catch(function () {}));
        }
        if (u && typeof u.sendEmailVerification === 'function') {
          tasks.push(u.sendEmailVerification().catch(function () {}));
        }
        return Promise.all(tasks).then(function () { return u; });
      })
      .then(function (u) {
        return allocateSequentialPassportCode(u.uid).then(function (seqCode) {
          var created = buildDefaultProfile({
            uid: u.uid,
            email: u.email || w.email,
            authProvider: 'email',
            displayName: finalName,
            username: finalHandle,
            passportCode: seqCode,
            photoURL: finalPhoto
          });
          created.bio = finalBio;
          authState.profile = created;
          return saveCloudProfile(created, '');
        });
      })
      .then(function () {
        w.busy = false;
        w.pass = '';
        w.step = 'signup-done';
        refreshOnboardingHost();
      })
      .catch(function (err) {
        w.busy = false;
        w.error = translateAuthError(err);
        refreshOnboardingHost();
      });
  }

  function wizardFinishEnter() {
    authState.wizard.active = false;
    authState.wizard.step = 'welcome';
    authState.wizard.fromGoogleNew = false;
    authState.wizard.error = '';
    authState.wizard.notice = '';
    authState.wizard.pass = '';
    notifyProfileUpdated();
    if (typeof showToast === 'function' && authState.profile) {
      showToast('Bienvenido a Crowed, ' + (authState.profile.username || authState.profile.displayName));
    }
  }

  function renderOnboardingHTML() {
    var w = authState.wizard;
    var step = w.step || 'welcome';
    var errHtml = w.error ? '<div class="cob-alert is-err">' + esc(w.error) + '</div>' : '';
    var okHtml = w.notice ? '<div class="cob-alert is-ok">' + esc(w.notice) + '</div>' : '';

    var progressMap = {
      'signup-method': 20,
      'signup-email': 30,
      'signup-name': 50,
      'signup-username': 72,
      'signup-photo': 90,
      'signup-done': 100
    };
    var progressPct = progressMap[step] || 0;
    var backMap = {
      'login': 'welcome',
      'reset': 'login',
      'signup-method': 'welcome',
      'signup-email': 'signup-method',
      'signup-name': w.fromGoogleNew ? 'welcome' : 'signup-email',
      'signup-username': 'signup-name',
      'signup-photo': 'signup-username'
    };
    var backTarget = backMap[step] || '';

    var topNavHtml = backTarget
      ? '<div class="cob-topbar">' +
          '<button type="button" class="cob-back" onclick="CrowedAuth.wizardGo(\'' + backTarget + '\')" aria-label="Volver">' + CA_SVG.arrowLeft + '</button>' +
          (progressPct > 0
            ? '<div class="cob-progress"><span style="width:' + progressPct + '%"></span></div>'
            : '<div class="cob-brand-mini"><img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" /><span>Crowed</span></div>') +
          '<span class="cob-top-spacer"></span>' +
        '</div>'
      : '';

    if (step === 'welcome') {
      return (
        '<div class="cob-screen is-welcome">' +
          '<div class="cob-welcome-center">' +
            '<div class="cob-brand-hero">' +
              '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" class="cob-logo-hero" />' +
              '<span class="cob-wordmark-hero">Crowed</span>' +
            '</div>' +
            '<p class="cob-tagline">Tu pasaporte para descubrir y ordenar en los mejores restaurantes.</p>' +
          '</div>' +
          '<div class="cob-welcome-actions">' +
            '<button type="button" class="cob-btn-primary" onclick="CrowedAuth.wizardGo(\'login\')">Iniciar sesión</button>' +
            '<button type="button" class="cob-btn-secondary" onclick="CrowedAuth.wizardGo(\'signup-method\')">Crear cuenta</button>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'login') {
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<h1 class="cob-title">Iniciar sesión</h1>' +
            '<p class="cob-sub">Qué bueno verte de vuelta.</p>' +
            errHtml + okHtml +
            '<button type="button" class="cob-btn-google" onclick="CrowedAuth.wizardGoogleSignIn(false)"' + (w.busy ? ' disabled' : '') + '>' +
              CA_SVG.googleColor + '<span>Continuar con Google</span>' +
            '</button>' +
            '<div class="cob-divider"><span>o con tu correo</span></div>' +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardSubmitLogin();">' +
              '<label class="cob-field">' +
                '<span>CORREO ELECTRÓNICO</span>' +
                '<input type="email" id="ob-login-email" value="' + esc(w.email) + '" placeholder="tu@correo.com" autocomplete="email" oninput="CrowedAuth.wizardSyncField(\'email\', this.value)" required />' +
              '</label>' +
              '<label class="cob-field">' +
                '<span>CONTRASEÑA</span>' +
                '<input type="password" id="ob-login-pass" value="' + esc(w.pass) + '" placeholder="••••••••" autocomplete="current-password" oninput="CrowedAuth.wizardSyncField(\'pass\', this.value)" required />' +
              '</label>' +
              '<button type="button" class="cob-link" onclick="CrowedAuth.wizardGo(\'reset\')">¿Olvidaste tu contraseña?</button>' +
              '<button type="submit" class="cob-btn-primary"' + (w.busy ? ' disabled' : '') + '>' + (w.busy ? 'Entrando...' : 'Entrar') + '</button>' +
            '</form>' +
            '<p class="cob-foot-switch">¿Aún no tienes cuenta? <button type="button" onclick="CrowedAuth.wizardGo(\'signup-method\')">Crear cuenta</button></p>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'reset') {
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<h1 class="cob-title">Recuperar acceso</h1>' +
            '<p class="cob-sub">Te enviaremos un enlace a tu correo para elegir una nueva contraseña.</p>' +
            errHtml + okHtml +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardSubmitReset();">' +
              '<label class="cob-field">' +
                '<span>CORREO ELECTRÓNICO</span>' +
                '<input type="email" id="ob-reset-email" value="' + esc(w.email) + '" placeholder="tu@correo.com" autocomplete="email" oninput="CrowedAuth.wizardSyncField(\'email\', this.value)" required />' +
              '</label>' +
              '<button type="submit" class="cob-btn-primary"' + (w.busy ? ' disabled' : '') + '>' + (w.busy ? 'Enviando...' : 'Enviar enlace') + '</button>' +
            '</form>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'signup-method') {
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<span class="cob-kicker">PASO 1 DE 4</span>' +
            '<h1 class="cob-title">Crea tu cuenta</h1>' +
            '<p class="cob-sub">Elige cómo quieres registrarte en Crowed.</p>' +
            errHtml + okHtml +
            '<div class="cob-method-stack">' +
              '<button type="button" class="cob-btn-google" onclick="CrowedAuth.wizardGoogleSignIn(true)"' + (w.busy ? ' disabled' : '') + '>' +
                CA_SVG.googleColor + '<span>Continuar con Google</span>' +
              '</button>' +
              '<button type="button" class="cob-btn-secondary" onclick="CrowedAuth.wizardGo(\'signup-email\')">' +
                CA_SVG.mail + '<span>Continuar con correo</span>' +
              '</button>' +
            '</div>' +
            '<p class="cob-foot-switch">¿Ya tienes cuenta? <button type="button" onclick="CrowedAuth.wizardGo(\'login\')">Iniciar sesión</button></p>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'signup-email') {
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<span class="cob-kicker">PASO 1 DE 4</span>' +
            '<h1 class="cob-title">Tu correo y contraseña</h1>' +
            '<p class="cob-sub">Usarás estos datos para entrar desde cualquier dispositivo.</p>' +
            errHtml +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardSubmitEmailStep();">' +
              '<label class="cob-field">' +
                '<span>CORREO ELECTRÓNICO</span>' +
                '<input type="email" id="ob-reg-email" value="' + esc(w.email) + '" placeholder="tu@correo.com" autocomplete="email" oninput="CrowedAuth.wizardSyncField(\'email\', this.value)" required />' +
              '</label>' +
              '<label class="cob-field">' +
                '<span>CONTRASEÑA (MÍN. 6 CARACTERES)</span>' +
                '<input type="password" id="ob-reg-pass" value="' + esc(w.pass) + '" placeholder="••••••••" minlength="6" autocomplete="new-password" oninput="CrowedAuth.wizardSyncField(\'pass\', this.value)" required />' +
              '</label>' +
              '<button type="submit" class="cob-btn-primary">Continuar</button>' +
            '</form>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'signup-name') {
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<span class="cob-kicker">PASO 2 DE 4</span>' +
            '<h1 class="cob-title">¿Cómo te llamas?</h1>' +
            '<p class="cob-sub">Así te verán tus amigos y en tus pedidos.</p>' +
            errHtml +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardSubmitNameStep();">' +
              '<label class="cob-field">' +
                '<span>NOMBRE VISIBLE</span>' +
                '<input type="text" id="ob-reg-name" class="cob-input-lg" value="' + esc(w.name) + '" placeholder="Tu nombre" maxlength="36" oninput="CrowedAuth.wizardSyncField(\'name\', this.value)" required />' +
              '</label>' +
              '<button type="submit" class="cob-btn-primary">Continuar</button>' +
            '</form>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'signup-username') {
      var stCls = w.usernameStatus === 'ok' ? ' is-ok' : (w.usernameStatus === 'taken' || w.usernameStatus === 'invalid' ? ' is-err' : '');
      var btnDis = (w.usernameStatus === 'taken' || w.usernameStatus === 'invalid' || w.username.length < 3 || w.busy) ? ' disabled' : '';
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<span class="cob-kicker">PASO 3 DE 4</span>' +
            '<h1 class="cob-title">Elige tu @username</h1>' +
            '<p class="cob-sub">Tu identificador único en mesas, grupos y tu Pasaporte.</p>' +
            errHtml +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardSubmitUsernameStep();">' +
              '<label class="cob-field">' +
                '<span>@USERNAME</span>' +
                '<div class="cob-handle-wrap">' +
                  '<span class="cob-handle-at">@</span>' +
                  '<input type="text" id="ob-reg-username" class="cob-input-lg" value="' + esc(w.username) + '" placeholder="tuusuario" maxlength="20" autocapitalize="none" autocomplete="off" oninput="CrowedAuth.wizardCheckUsernameLive(this.value)" required />' +
                '</div>' +
                '<span id="ob-username-status" class="cob-status' + stCls + '">' + esc(w.usernameMsg || '') + '</span>' +
              '</label>' +
              '<button type="submit" id="ob-username-next" class="cob-btn-primary"' + btnDis + '>' + (w.busy ? 'Comprobando...' : 'Continuar') + '</button>' +
            '</form>' +
          '</div>' +
        '</div>'
      );
    }

    if (step === 'signup-photo') {
      var initChar = String(w.name || w.username || 'C').charAt(0).toUpperCase() || 'C';
      return (
        '<div class="cob-screen">' +
          topNavHtml +
          '<div class="cob-step-body">' +
            '<span class="cob-kicker">PASO 4 DE 4 · OPCIONAL</span>' +
            '<h1 class="cob-title">Tu foto y bio</h1>' +
            '<p class="cob-sub">Personaliza tu perfil o hazlo más adelante.</p>' +
            errHtml +
            '<div class="cob-avatar-pick">' +
              '<label class="cob-avatar-circle">' +
                (w.photoURL
                  ? '<img src="' + esc(w.photoURL) + '" alt="Tu foto" />'
                  : '<span class="cob-av-init">' + esc(initChar) + '</span>') +
                '<span class="cob-av-badge">' + CA_SVG.camera + '</span>' +
                '<input type="file" accept="image/*" hidden onchange="CrowedAuth.wizardHandlePhotoUpload(this)" />' +
              '</label>' +
              (w.photoURL ? '<button type="button" class="cob-link" onclick="CrowedAuth.wizardClearPhoto()">Quitar foto</button>' : '') +
            '</div>' +
            '<form class="cob-form" onsubmit="event.preventDefault(); CrowedAuth.wizardFinalizeAccount(false);">' +
              '<label class="cob-field">' +
                '<span>BIO CORTA</span>' +
                '<input type="text" id="ob-reg-bio" value="' + esc(w.bio) + '" placeholder="Ej: Fan de los tacos al pastor" maxlength="110" oninput="CrowedAuth.wizardSyncField(\'bio\', this.value)" />' +
              '</label>' +
              '<button type="submit" class="cob-btn-primary"' + (w.busy ? ' disabled' : '') + '>' + (w.busy ? 'Creando cuenta...' : 'Crear mi cuenta') + '</button>' +
              '<button type="button" class="cob-btn-ghost"' + (w.busy ? ' disabled' : '') + ' onclick="CrowedAuth.wizardFinalizeAccount(true)">Omitir por ahora</button>' +
            '</form>' +
          '</div>' +
        '</div>'
      );
    }

    // signup-done
    var p = authState.profile || {};
    var donePhoto = p.photoURL || w.photoURL || '';
    var doneName = p.displayName || w.name || 'Comensal Crowed';
    var doneHandle = p.username || normalizeUsername(w.username, doneName);
    var doneCode = p.passportCode || 'CRW-000000';
    var doneInit = String(doneName || 'C').charAt(0).toUpperCase() || 'C';
    return (
      '<div class="cob-screen is-done">' +
        '<div class="cob-done-center">' +
          '<div class="cob-done-av">' +
            (donePhoto
              ? '<img src="' + esc(donePhoto) + '" alt="' + esc(doneName) + '" />'
              : '<span>' + esc(doneInit) + '</span>') +
          '</div>' +
          '<span class="cob-kicker">CUENTA LISTA</span>' +
          '<h1 class="cob-title">¡Bienvenido a Crowed!</h1>' +
          '<p class="cob-done-name">' + esc(doneName) + ' · ' + esc(doneHandle) + '</p>' +
          '<div class="cob-passport-chip">' +
            '<span class="cob-pp-lbl">CROWED PASSPORT</span>' +
            '<strong class="cob-pp-code">' + esc(doneCode) + '</strong>' +
          '</div>' +
        '</div>' +
        '<div class="cob-welcome-actions">' +
          '<button type="button" class="cob-btn-primary" onclick="CrowedAuth.wizardFinishEnter()">Entrar a Crowed</button>' +
        '</div>' +
      '</div>'
    );
  }

  window.CrowedAuth = {
    openModal: openModal,
    closeModal: closeModal,
    switchView: switchView,
    signInWithGoogle: signInWithGoogle,
    submitEmailRegister: submitEmailRegister,
    submitEmailLogin: submitEmailLogin,
    submitPasswordReset: submitPasswordReset,
    submitProfileEdit: submitProfileEdit,
    submitFirebaseConfig: submitFirebaseConfig,
    startLocalDemoAccount: startLocalDemoAccount,
    saveProfilePatch: saveProfilePatch,
    handlePhotoUpload: handlePhotoUpload,
    clearProfilePhoto: clearProfilePhoto,
    handleBannerUpload: handleBannerUpload,
    clearProfileBanner: clearProfileBanner,
    resendVerificationEmail: resendVerificationEmail,
    deleteAccount: deleteAccount,
    signOut: signOut,
    isFirebaseConfigured: isFirebaseConfigured,
    isSignedIn: function () { return Boolean(authState.profile); },
    getActiveProfile: function () { return authState.profile; },
    isOnboardingActive: isOnboardingActive,
    shouldShowOnboardingGate: shouldShowOnboardingGate,
    renderOnboardingHTML: renderOnboardingHTML,
    wizardSyncField: wizardSyncField,
    wizardGo: wizardGo,
    wizardGoogleSignIn: wizardGoogleSignIn,
    wizardSubmitLogin: wizardSubmitLogin,
    wizardSubmitReset: wizardSubmitReset,
    wizardSubmitEmailStep: wizardSubmitEmailStep,
    wizardSubmitNameStep: wizardSubmitNameStep,
    wizardCheckUsernameLive: wizardCheckUsernameLive,
    wizardSubmitUsernameStep: wizardSubmitUsernameStep,
    wizardHandlePhotoUpload: wizardHandlePhotoUpload,
    wizardClearPhoto: wizardClearPhoto,
    wizardFinalizeAccount: wizardFinalizeAccount,
    wizardFinishEnter: wizardFinishEnter
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCrowedAuth);
  } else {
    bootCrowedAuth();
  }
})();
