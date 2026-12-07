(function () {
  'use strict';

  var SVG = {
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    family: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    group: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="3"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 14.5a5.5 5.5 0 0 1 6 5.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>'
  };

  var settlementState = {
    mode: 'individual', // 'individual' | 'family' | 'group'
    groupSubMode: 'subgroups', // 'subgroups' | 'equal'
    selectedDinerKeys: new Set(),
    initializedOrderId: null,
    equalPeople: 2,
    hostContribution: 0,
    restPeople: 1,
    tipPct: 10
  };

  var familyModalState = {
    unlockedOnThisDevice: false,
    dishSearch: ''
  };

  var storefrontState = {
    activePromoId: null,
    groupHubTab: 'group'
  };

  var SF_SVG = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.5l2.9 5.88 6.5.94-4.7 4.58 1.11 6.47L12 17.3l-5.81 3.07 1.11-6.47-4.7-4.58 6.5-.94z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="12" height="9" rx="1.5"/><path d="M14 10h4l3 3v3h-7v-6Z"/><circle cx="6.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16"/><path d="M12 10v10"/><path d="M8 20h8"/><path d="M6 10l1.5-4h9L18 10"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.1 5.4L19.5 10l-5.4 2.1L12 17.5l-2.1-5.4L4.5 10l5.4-1.6L12 3z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  var lastKnownPendingCount = 0;

  function esc(v) {
    if (typeof window.escapeHTML === 'function') return window.escapeHTML(v);
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtMoney(n) {
    if (typeof window.formatMenuPrice === 'function') return window.formatMenuPrice(n);
    return '$' + (Number(n) || 0).toFixed(2);
  }

  function normalizeUnifiedTableLabel(raw) {
    var clean = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!clean) return '';
    var compact = clean.replace(/^m(?:esa)?\s*/i, '').trim();
    if (/^\d+$/.test(clean)) return 'Mesa ' + clean;
    if (/^m\s*\d+$/i.test(clean)) return 'Mesa ' + clean.replace(/^m\s*/i, '');
    if (/^mesa\b/i.test(clean)) {
      return compact ? ('Mesa ' + compact) : '';
    }
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  window.normalizeUnifiedTableLabel = normalizeUnifiedTableLabel;

  window.getUnifiedSelectedTable = function () {
    try {
      if (typeof storageKey === 'function') {
        var sessTbl = sessionStorage.getItem(storageKey('unified-seated-table')) || '';
        if (sessTbl) return normalizeUnifiedTableLabel(sessTbl);
      }
    } catch (e) {}
    if (typeof presetTableFromURL !== 'undefined' && presetTableFromURL) {
      return normalizeUnifiedTableLabel(presetTableFromURL);
    }
    if (typeof activeTrackedOrderId !== 'undefined' && activeTrackedOrderId && typeof findTrackedOrderRecord === 'function') {
      var rec = findTrackedOrderRecord(activeTrackedOrderId);
      if (rec && rec.order && rec.order.fulfillmentMode === 'dine_in' && rec.order.table) {
        return normalizeUnifiedTableLabel(rec.order.table);
      }
    }
    return '';
  };

  window.setUnifiedSeatedTable = function (rawInput, opts) {
    var label = normalizeUnifiedTableLabel(rawInput);
    if (!label) return '';
    try {
      if (typeof storageKey === 'function') {
        sessionStorage.setItem(storageKey('unified-seated-table'), label);
        sessionStorage.setItem(storageKey('unified-mode-chosen'), 'dine_in');
        localStorage.setItem(storageKey('last-table'), label);
      }
    } catch (e) {}
    var tableInputEl = document.getElementById('table-input');
    if (tableInputEl) tableInputEl.value = label;
    if (typeof setFulfillmentMode === 'function') {
      setFulfillmentMode('dine_in');
    } else {
      renderStorefront();
    }
    if (!(opts && opts.silent) && typeof showToast === 'function') {
      showToast('Listo · Sentado en ' + label);
    }
    return label;
  };

  function getActiveTableName() {
    var unified = typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '';
    if (unified) return unified;
    if (typeof readTenantStorage === 'function') {
      var saved = readTenantStorage('last-table');
      if (saved) return saved;
    }
    return 'Mesa 1';
  }

  function normalizeTableSessionKey(tableName) {
    return String(tableName || 'mesa_1')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '') || 'mesa_1';
  }

  function normalizeGuestHandle(raw) {
    var clean = String(raw || '').trim().replace(/\s+/g, '');
    if (!clean) return '';
    return clean.charAt(0) === '@' ? clean : ('@' + clean);
  }

  function getTableSession(tableName) {
    if (typeof tableSessions === 'undefined' || !tableSessions || typeof tableSessions !== 'object') {
      window.tableSessions = {};
    }
    var tKey = normalizeTableSessionKey(tableName);
    var cur = tableSessions[tKey];
    if (!cur || typeof cur !== 'object') {
      cur = {
        tableName: tableName || 'Mesa 1',
        usernames: {},
        family: {
          enabled: false,
          pin: '',
          hostDeviceId: '',
          hostHandle: '',
          budgetType: 'none',
          budgetLimit: 0,
          hiddenCategories: [],
          hiddenDishIds: [],
          requireApproval: false,
          pendingApprovals: []
        },
        updatedAt: Date.now()
      };
    }
    if (!cur.usernames || typeof cur.usernames !== 'object') cur.usernames = {};
    if (!cur.family || typeof cur.family !== 'object') {
      cur.family = {
        enabled: false,
        pin: '',
        hostDeviceId: '',
        hostHandle: '',
        budgetType: 'none',
        budgetLimit: 0,
        hiddenCategories: [],
        hiddenDishIds: [],
        requireApproval: false,
        pendingApprovals: []
      };
    }
    if (!Array.isArray(cur.family.hiddenCategories)) cur.family.hiddenCategories = [];
    if (!Array.isArray(cur.family.hiddenDishIds)) cur.family.hiddenDishIds = [];
    if (!Array.isArray(cur.family.pendingApprovals)) cur.family.pendingApprovals = [];
    return cur;
  }

  function saveTableSession(tableName, session) {
    var tKey = normalizeTableSessionKey(tableName);
    session.tableName = tableName;
    session.updatedAt = Date.now();
    tableSessions[tKey] = session;
    if (typeof persistOrders === 'function') persistOrders();
    if (typeof publishCloudSync === 'function') {
      publishCloudSync('TABLE_SESSION_UPDATE', { tableKey: tKey, session: session });
    }
  }

  function isFamilyHostDevice(session) {
    if (!session || !session.family || !session.family.enabled) return false;
    var dev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    return session.family.hostDeviceId === dev || familyModalState.unlockedOnThisDevice;
  }

  // ═══════════════════════════════════════════════════════════════════
  // 1. PUERTA REMOTA DE 2 OPCIONES (SOLO LINK EXTERNO SIN ?mesa= / ?modo=)
  // ═══════════════════════════════════════════════════════════════════
  function updateRemoteModeGate() {
    var gate = document.getElementById('remote-mode-gate');
    if (!gate) return;
    var needsGate = Boolean(window._needsRemoteModeGate) &&
      (typeof currentView === 'undefined' || currentView === 'client') &&
      (typeof clientMode === 'undefined' || clientMode !== 'tracker');
    gate.classList.toggle('hidden', !needsGate);
    gate.classList.remove('is-closing');
  }

  function chooseRemoteFulfillmentMode(mode) {
    var valid = mode === 'delivery' ? 'delivery' : 'pickup';
    window._needsRemoteModeGate = false;
    try {
      if (typeof storageKey === 'function') {
        sessionStorage.setItem(storageKey('remote-mode-chosen'), valid);
      }
    } catch (e) {}

    if (typeof setFulfillmentMode === 'function') {
      setFulfillmentMode(valid);
    }

    var gate = document.getElementById('remote-mode-gate');
    if (gate) {
      gate.classList.add('is-closing');
      setTimeout(function () {
        gate.classList.add('hidden');
        gate.classList.remove('is-closing');
      }, 240);
    }
  }

  window.chooseRemoteFulfillmentMode = chooseRemoteFulfillmentMode;

  // ═══════════════════════════════════════════════════════════════════
  // 2. MESA INVISIBLE + @USERNAME ÚNICO EN MESA
  // ═══════════════════════════════════════════════════════════════════
  function getTableTakenHandles(tableName) {
    var taken = new Map(); // lowerKey -> { handle, deviceId }
    var normTbl = typeof normalizeTableName === 'function' ? normalizeTableName(tableName).toLowerCase() : String(tableName || '').toLowerCase();
    var ordList = (typeof orders !== 'undefined' && Array.isArray(orders)) ? orders : [];

    for (var i = 0; i < ordList.length; i++) {
      var o = ordList[i];
      if (!o || !o.guestName) continue;
      var oTbl = typeof normalizeTableName === 'function' ? normalizeTableName(o.table).toLowerCase() : String(o.table || '').toLowerCase();
      if (oTbl !== normTbl) continue;
      var h = normalizeGuestHandle(o.guestName);
      var k = h.toLowerCase();
      if (k) taken.set(k, { handle: h, deviceId: o.deviceId || '' });
    }

    var session = getTableSession(tableName);
    var uMap = session.usernames || {};
    Object.keys(uMap).forEach(function (uKey) {
      var entry = uMap[uKey];
      if (!entry || !entry.handle) return;
      var k = entry.handle.toLowerCase();
      if (!taken.has(k)) {
        taken.set(k, { handle: entry.handle, deviceId: entry.deviceId || '' });
      }
    });

    return taken;
  }

  function findUniqueSuggestion(baseHandle, takenMap) {
    var cleanBase = normalizeGuestHandle(baseHandle);
    if (!cleanBase) cleanBase = '@comensal';
    var myDev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    for (var n = 2; n <= 99; n++) {
      var candidate = cleanBase + n;
      var existing = takenMap.get(candidate.toLowerCase());
      if (!existing || existing.deviceId === myDev) {
        return candidate;
      }
    }
    return cleanBase + '_' + String(Date.now()).slice(-2);
  }

  function validateGuestHandleInModal() {
    var hintEl = document.getElementById('username-conflict-hint');
    var inputEl = document.getElementById('guest-name-input');
    if (!hintEl || !inputEl) return { ok: true, handle: '' };

    if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode !== 'dine_in') {
      hintEl.classList.add('hidden');
      hintEl.innerHTML = '';
      return { ok: true, handle: inputEl.value.trim() };
    }

    var raw = inputEl.value.trim();
    var handle = normalizeGuestHandle(raw);
    if (!handle) {
      hintEl.classList.add('hidden');
      hintEl.innerHTML = '';
      return { ok: false, handle: '' };
    }

    var table = getActiveTableName();
    var taken = getTableTakenHandles(table);
    var match = taken.get(handle.toLowerCase());
    var myDev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';

    if (match && match.deviceId && match.deviceId !== myDev) {
      var suggested = findUniqueSuggestion(handle, taken);
      hintEl.classList.remove('hidden');
      hintEl.innerHTML =
        '<span><strong>' + esc(handle) + '</strong> ya está ocupado en esta mesa.</span>' +
        '<button type="button" class="username-suggest-btn" onclick="applySuggestedGuestHandle(\'' + esc(suggested) + '\')">Usar ' + esc(suggested) + '</button>';
      return { ok: false, handle: handle, conflict: true, suggested: suggested };
    }

    hintEl.classList.add('hidden');
    hintEl.innerHTML = '';
    return { ok: true, handle: handle };
  }

  window.applySuggestedGuestHandle = function (suggested) {
    var inputEl = document.getElementById('guest-name-input');
    if (inputEl) {
      inputEl.value = suggested;
      validateGuestHandleInModal();
    }
  };

  function registerDeviceHandleInTable(tableName, handle) {
    if (!handle) return;
    var session = getTableSession(tableName);
    var k = handle.toLowerCase().replace(/[^a-z0-9_@]/g, '');
    session.usernames[k || ('u_' + Date.now())] = {
      handle: handle,
      deviceId: typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '',
      joinedAt: Date.now()
    };
    saveTableSession(tableName, session);
  }

  // ═══════════════════════════════════════════════════════════════════
  // 3. MODO FAMILIA EN MESA (PRESUPUESTO · OCULTAR · APROBACIÓN PREVIA)
  // ═══════════════════════════════════════════════════════════════════
  function getFamilySpendStats(tableName, session) {
    var normTbl = typeof normalizeTableName === 'function' ? normalizeTableName(tableName).toLowerCase() : String(tableName || '').toLowerCase();
    var ordList = (typeof orders !== 'undefined' && Array.isArray(orders)) ? orders : [];
    var myDev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    var myHandle = normalizeGuestHandle(typeof currentGuestName !== 'undefined' ? currentGuestName : '').toLowerCase();

    var mySpent = 0;
    var tableSpent = 0;

    for (var i = 0; i < ordList.length; i++) {
      var o = ordList[i];
      if (!o) continue;
      var oTbl = typeof normalizeTableName === 'function' ? normalizeTableName(o.table).toLowerCase() : String(o.table || '').toLowerCase();
      if (oTbl !== normTbl) continue;
      var amt = Number(o.total) || 0;
      tableSpent += amt;
      var oHandle = normalizeGuestHandle(o.guestName || '').toLowerCase();
      if (o.deviceId === myDev || (myHandle && oHandle === myHandle)) {
        mySpent += amt;
      }
    }

    var pending = (session && session.family && Array.isArray(session.family.pendingApprovals)) ? session.family.pendingApprovals : [];
    for (var j = 0; j < pending.length; j++) {
      var req = pending[j];
      if (!req || req.status !== 'pending') continue;
      var rAmt = Number(req.total) || 0;
      tableSpent += rAmt;
      if (req.deviceId === myDev) mySpent += rAmt;
    }

    return { mySpent: mySpent, tableSpent: tableSpent };
  }

  function renderFamilyHostBar() {
    var barEl = document.getElementById('family-host-bar');
    var pendEl = document.getElementById('family-member-pending-strip');
    if (!barEl) return;

    if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode !== 'dine_in') {
      barEl.classList.add('hidden');
      if (pendEl) pendEl.classList.add('hidden');
      return;
    }

    var table = getActiveTableName();
    var session = getTableSession(table);
    var fam = session.family;
    var pendingCount = fam.pendingApprovals.filter(function (r) { return r && r.status === 'pending'; }).length;
    var myDev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    var isHost = isFamilyHostDevice(session);

    barEl.classList.remove('hidden');

    if (!fam.enabled) {
      barEl.innerHTML =
        '<div class="fhb-top">' +
          '<div class="fhb-info">' +
            '<span class="fhb-ico" aria-hidden="true">' + SVG.family + '</span>' +
            '<div class="fhb-texts">' +
              '<strong>¿Vienes en familia?</strong>' +
              '<span>Controla presupuesto, platillos y aprobaciones antes de pedir</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="fhb-btn" onclick="openFamilyHostModal()">Modo Familia</button>' +
        '</div>';
      if (pendEl) pendEl.classList.add('hidden');
      return;
    }

    var stats = getFamilySpendStats(table, session);
    var limit = Number(fam.budgetLimit) || 0;
    var used = fam.budgetType === 'per_person' ? stats.mySpent : stats.tableSpent;
    var meterHtml = '';
    var subText = [];

    if (fam.budgetType !== 'none' && limit > 0) {
      var rem = Math.max(0, limit - used);
      var pct = Math.min(100, Math.round((used / limit) * 100));
      var cls = pct >= 100 ? 'is-full' : (pct >= 80 ? 'is-warn' : '');
      subText.push((fam.budgetType === 'per_person' ? 'Tu saldo: ' : 'Mesa: ') + fmtMoney(rem) + ' disp. de ' + fmtMoney(limit));
      meterHtml = '<div class="family-budget-meter"><div class="family-budget-fill ' + cls + '" style="width:' + pct + '%"></div></div>';
    }
    if (fam.hiddenCategories.length > 0 || fam.hiddenDishIds.length > 0) {
      subText.push('Menú curado por anfitrión');
    }
    if (fam.requireApproval) {
      subText.push('Aprobación previa activa');
    }

    barEl.innerHTML =
      '<div class="fhb-top">' +
        '<div class="fhb-info">' +
          '<span class="fhb-ico" aria-hidden="true">' + SVG.shield + '</span>' +
          '<div class="fhb-texts">' +
            '<strong>Modo Familia Activo' + (isHost ? ' (Anfitrión)' : '') + '</strong>' +
            '<span>' + esc(subText.join(' · ') || 'Cuenta familiar vinculada') + '</span>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="fhb-btn is-active" onclick="openFamilyHostModal()">' +
          (isHost ? 'Panel Anfitrión' : 'Anfitrión (PIN)') +
          (isHost && pendingCount > 0 ? ' <span class="fhb-badge">' + pendingCount + '</span>' : '') +
        '</button>' +
      '</div>' +
      meterHtml;

    if (pendEl) {
      var myPending = fam.pendingApprovals.filter(function (r) { return r && r.deviceId === myDev && r.status === 'pending'; });
      if (!isHost && myPending.length > 0) {
        var totPend = myPending.reduce(function (s, r) { return s + (Number(r.total) || 0); }, 0);
        pendEl.classList.remove('hidden');
        pendEl.innerHTML = '<span>Esperando aprobación del anfitrión (' + myPending.length + ' solicitud · ' + fmtMoney(totPend) + ')</span>';
      } else {
        pendEl.classList.add('hidden');
      }
    }
  }

  window.openFamilyHostModal = function () {
    var ov = document.getElementById('family-host-overlay');
    var md = document.getElementById('family-host-modal');
    if (ov) ov.classList.add('open');
    if (md) md.classList.add('open');
    renderFamilyHostModalBody();
  };

  window.closeFamilyHostModal = function () {
    var ov = document.getElementById('family-host-overlay');
    var md = document.getElementById('family-host-modal');
    if (ov) ov.classList.remove('open');
    if (md) md.classList.remove('open');
  };

  function renderFamilyHostModalBody(targetBodyEl) {
    var bodies = [];
    if (targetBodyEl) {
      bodies.push(targetBodyEl);
    } else {
      var standaloneBody = document.getElementById('family-host-modal-body');
      if (standaloneBody) bodies.push(standaloneBody);
      var groupModal = document.getElementById('group-hub-modal');
      var groupBody = document.getElementById('group-hub-modal-body');
      if (groupModal && groupModal.classList.contains('open') && storefrontState.groupHubTab === 'family' && groupBody) {
        bodies.push(groupBody);
      }
    }
    if (bodies.length === 0) return;

    var table = getActiveTableName();
    var session = getTableSession(table);
    var fam = session.family;
    var isHost = isFamilyHostDevice(session);
    var html = '';

    // Caso 1: Modo familia aún no activado -> Pantalla para activar y crear PIN de 4 dígitos
    if (!fam.enabled) {
      html =
        '<div class="fh-section">' +
          '<div class="fh-section-head"><strong>Activar Control Familiar en esta mesa</strong></div>' +
          '<p style="margin:0;font-size:12px;color:#52525b;">Crea un PIN de 4 dígitos para que solo tú puedas fijar presupuesto, ocultar platillos o aprobar pedidos antes de que lleguen a cocina.</p>' +
          '<label class="modal-field-label" for="fh-setup-pin">PIN DE ANFITRIÓN (4 DÍGITOS)</label>' +
          '<input class="modal-input" id="fh-setup-pin" type="password" inputmode="numeric" maxlength="4" placeholder="Ej: 1234" />' +
          '<button type="button" class="btn-confirm" onclick="activateFamilyHostMode()">Activar Modo Familia</button>' +
        '</div>';
      bodies.forEach(function (b) { b.innerHTML = html; });
      return;
    }

    // Caso 2: Ya está activo pero este dispositivo no es el anfitrión desbloqueado -> Pedir PIN
    if (!isHost) {
      html =
        '<div class="fh-section">' +
          '<div class="fh-section-head"><strong>Acceso restringido al Anfitrión</strong></div>' +
          '<p style="margin:0;font-size:12px;color:#52525b;">Ingresa el PIN de 4 dígitos que configuró el anfitrión para gestionar presupuesto, platillos ocultos y aprobaciones.</p>' +
          '<input class="modal-input" id="fh-unlock-pin" type="password" inputmode="numeric" maxlength="4" placeholder="PIN (4 dígitos)" />' +
          '<button type="button" class="btn-confirm" onclick="unlockFamilyHostWithPin()">Desbloquear Panel</button>' +
        '</div>';
      bodies.forEach(function (b) { b.innerHTML = html; });
      return;
    }

    // Caso 3: Panel completo del Anfitrión desbloqueado
    var cats = typeof PINCH_MENU_CATEGORIES !== 'undefined' ? PINCH_MENU_CATEGORIES : [];
    var allDishes = typeof PINCH_MENU_ITEMS !== 'undefined' ? PINCH_MENU_ITEMS : [];
    var q = (familyModalState.dishSearch || '').trim().toLowerCase();
    var filteredDishes = allDishes.filter(function (d) {
      return !q || d.name.toLowerCase().includes(q);
    }).slice(0, 14);

    var pendingList = fam.pendingApprovals.filter(function (r) { return r && r.status === 'pending'; });
    var pendingHtml = pendingList.length === 0
      ? '<p style="margin:0;font-size:12px;color:#71717a;">No hay solicitudes pendientes por aprobar.</p>'
      : pendingList.map(function (req) {
          return '<div class="fh-req-card">' +
            '<div class="fh-req-top"><span>' + esc(req.handle) + (req.exceedsBudget ? ' · Excede tope' : '') + '</span><strong>' + fmtMoney(req.total) + '</strong></div>' +
            '<div class="fh-req-items">' + esc(req.itemsSummary) + '</div>' +
            '<div class="fh-req-actions">' +
              '<button type="button" class="fh-btn-approve" onclick="approveFamilyOrder(\'' + esc(req.id) + '\')">✓ Aprobar y mandar a cocina</button>' +
              '<button type="button" class="fh-btn-reject" onclick="rejectFamilyOrder(\'' + esc(req.id) + '\')">✕ Rechazar</button>' +
            '</div>' +
          '</div>';
        }).join('');

    html =
      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Solicitudes por aprobar (' + pendingList.length + ')</strong></div>' +
        pendingHtml +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Límite de presupuesto</strong></div>' +
        '<div class="fh-cat-chips">' +
          '<button type="button" class="fh-chip' + (fam.budgetType === 'none' ? ' is-hidden-cat' : '') + '" onclick="setFamilyBudgetType(\'none\')">Sin límite</button>' +
          '<button type="button" class="fh-chip' + (fam.budgetType === 'per_person' ? ' is-hidden-cat' : '') + '" onclick="setFamilyBudgetType(\'per_person\')">Por integrante</button>' +
          '<button type="button" class="fh-chip' + (fam.budgetType === 'table_total' ? ' is-hidden-cat' : '') + '" onclick="setFamilyBudgetType(\'table_total\')">Total mesa</button>' +
        '</div>' +
        (fam.budgetType !== 'none'
          ? '<input class="modal-input" id="fh-budget-limit-inp" type="number" min="1" step="any" value="' + (fam.budgetLimit || 300) + '" placeholder="Monto máximo MXN" />'
          : '') +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head">' +
          '<strong>Aprobar pedidos antes de cocina</strong>' +
          '<input type="checkbox" id="fh-require-approval-chk" ' + (fam.requireApproval ? 'checked' : '') + ' onchange="toggleFamilyRequireApproval(this.checked)" />' +
        '</div>' +
        '<p style="margin:0;font-size:11.5px;color:#71717a;">Si está activo, lo que pidan tus familiares llega aquí primero antes de entrar a cocina.</p>' +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Ocultar categorías a los demás</strong></div>' +
        '<div class="fh-cat-chips">' +
          cats.map(function (c) {
            var isHidden = fam.hiddenCategories.includes(c.id);
            return '<button type="button" class="fh-chip' + (isHidden ? ' is-hidden-cat' : '') + '" onclick="toggleFamilyHiddenCategory(\'' + esc(c.id) + '\')">' + esc(c.title) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Ocultar platillos puntuales</strong></div>' +
        '<input class="modal-input" type="search" placeholder="Buscar platillo..." value="' + esc(familyModalState.dishSearch) + '" oninput="onFamilyDishSearch(this.value)" />' +
        '<div class="fh-dish-scroll">' +
          filteredDishes.map(function (d) {
            var isH = fam.hiddenDishIds.includes(d.id);
            return '<label class="fh-dish-row"><span>' + esc(d.name) + ' · ' + fmtMoney(d.price) + '</span><input type="checkbox" ' + (isH ? 'checked' : '') + ' onchange="toggleFamilyHiddenDish(\'' + esc(d.id) + '\')" /></label>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="modal-actions">' +
        '<button type="button" class="btn-cancel" onclick="disableFamilyHostMode()">Desactivar</button>' +
        '<button type="button" class="btn-confirm" onclick="saveFamilyHostRules()">Guardar Reglas</button>' +
      '</div>';

    bodies.forEach(function (b) { b.innerHTML = html; });
  }

  window.activateFamilyHostMode = function () {
    var pinInp = document.getElementById('fh-setup-pin');
    var pin = (pinInp ? pinInp.value : '').replace(/\D/g, '').slice(0, 4);
    if (pin.length < 4) {
      if (typeof showToast === 'function') showToast('Ingresa un PIN de 4 dígitos');
      if (pinInp) pinInp.focus();
      return;
    }
    var table = getActiveTableName();
    var session = getTableSession(table);
    session.family.enabled = true;
    session.family.pin = pin;
    session.family.hostDeviceId = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    session.family.hostHandle = normalizeGuestHandle(typeof currentGuestName !== 'undefined' ? currentGuestName : '') || '@anfitrion';
    familyModalState.unlockedOnThisDevice = true;
    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
    if (typeof showToast === 'function') showToast('Modo Familia activado');
  };

  window.unlockFamilyHostWithPin = function () {
    var pinInp = document.getElementById('fh-unlock-pin');
    var pin = (pinInp ? pinInp.value : '').trim();
    var table = getActiveTableName();
    var session = getTableSession(table);
    if (pin !== session.family.pin) {
      if (typeof showToast === 'function') showToast('PIN incorrecto');
      return;
    }
    familyModalState.unlockedOnThisDevice = true;
    session.family.hostDeviceId = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : session.family.hostDeviceId;
    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
  };

  window.setFamilyBudgetType = function (type) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    session.family.budgetType = type;
    if (type !== 'none' && !session.family.budgetLimit) session.family.budgetLimit = 300;
    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
  };

  window.toggleFamilyRequireApproval = function (checked) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    session.family.requireApproval = Boolean(checked);
    saveTableSession(table, session);
    renderFamilyHostModeUI();
  };

  window.toggleFamilyHiddenCategory = function (catId) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    var idx = session.family.hiddenCategories.indexOf(catId);
    if (idx === -1) session.family.hiddenCategories.push(catId);
    else session.family.hiddenCategories.splice(idx, 1);
    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
  };

  window.toggleFamilyHiddenDish = function (dishId) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    var idx = session.family.hiddenDishIds.indexOf(dishId);
    if (idx === -1) session.family.hiddenDishIds.push(dishId);
    else session.family.hiddenDishIds.splice(idx, 1);
    saveTableSession(table, session);
    renderFamilyHostModeUI();
  };

  window.onFamilyDishSearch = function (val) {
    familyModalState.dishSearch = val || '';
    renderFamilyHostModalBody();
  };

  window.saveFamilyHostRules = function () {
    var table = getActiveTableName();
    var session = getTableSession(table);
    var limInp = document.getElementById('fh-budget-limit-inp');
    if (limInp && session.family.budgetType !== 'none') {
      session.family.budgetLimit = Math.max(1, parseFloat(limInp.value) || 300);
    }
    saveTableSession(table, session);
    closeFamilyHostModal();
    renderFamilyHostModeUI();
    if (typeof showToast === 'function') showToast('Reglas familiares actualizadas');
  };

  window.disableFamilyHostMode = function () {
    var table = getActiveTableName();
    var session = getTableSession(table);
    session.family.enabled = false;
    session.family.hiddenCategories = [];
    session.family.hiddenDishIds = [];
    session.family.requireApproval = false;
    session.family.budgetType = 'none';
    saveTableSession(table, session);
    closeFamilyHostModal();
    renderFamilyHostModeUI();
    if (typeof showToast === 'function') showToast('Modo Familia desactivado');
  };

  window.approveFamilyOrder = function (reqId) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    var req = session.family.pendingApprovals.find(function (r) { return r && r.id === reqId; });
    if (!req || req.status !== 'pending') return;
    req.status = 'approved';

    // Despachar a Cocina KDS preservando el nombre y deviceId del familiar sin sacar al anfitrión de su pantalla
    if (req.draftOrder && typeof orders !== 'undefined') {
      if (typeof orderCounter !== 'undefined') orderCounter++;
      var approvedOrder = Object.assign({}, req.draftOrder, {
        id: Date.now() + Math.floor(Math.random() * 999),
        num: typeof orderCounter !== 'undefined' ? orderCounter : 1,
        status: 'pending',
        paid: false,
        paymentMethod: null,
        paymentLabel: '',
        tipAmount: 0,
        createdAt: Date.now()
      });
      orders.push(approvedOrder);
      if (typeof trackedOrdersCache !== 'undefined') trackedOrdersCache.set(approvedOrder.id, approvedOrder);
      if (typeof deductInventoryForOrder === 'function') deductInventoryForOrder(approvedOrder, { silent: true });
      if (typeof persistOrders === 'function') persistOrders();
      if (typeof publishCloudSync === 'function') publishCloudSync('NEW_ORDER', approvedOrder);
      if (typeof renderKDS === 'function') renderKDS();
    }

    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
    if (typeof showToast === 'function') showToast('Pedido aprobado y enviado a cocina');
  };

  window.rejectFamilyOrder = function (reqId) {
    var table = getActiveTableName();
    var session = getTableSession(table);
    var req = session.family.pendingApprovals.find(function (r) { return r && r.id === reqId; });
    if (!req) return;
    req.status = 'rejected';
    saveTableSession(table, session);
    renderFamilyHostModeUI();
    renderFamilyHostModalBody();
    if (typeof showToast === 'function') showToast('Solicitud rechazada');
  };

  function renderFamilyHostModeUI() {
    renderFamilyHostBar();
    if (typeof renderPinchCategoryTabs === 'function') renderPinchCategoryTabs();
    if (typeof renderPinchMenu === 'function') renderPinchMenu();
  }

  // ═══════════════════════════════════════════════════════════════════
  // 4. CENTRO DE PAGOS UNIFICADO (INDIVIDUAL · FAMILIAR · GRUPAL SUBGRUPOS)
  // ═══════════════════════════════════════════════════════════════════
  function setSettlementMode(mode) {
    settlementState.mode = ['individual', 'family', 'group'].includes(mode) ? mode : 'individual';
    renderClientSettlementHub();
  }

  function setSettlementGroupSubMode(sub) {
    settlementState.groupSubMode = sub === 'equal' ? 'equal' : 'subgroups';
    renderClientSettlementHub();
  }

  function toggleSettlementDiner(dinerKey) {
    if (!dinerKey) return;
    if (settlementState.selectedDinerKeys.has(dinerKey)) {
      settlementState.selectedDinerKeys.delete(dinerKey);
    } else {
      settlementState.selectedDinerKeys.add(dinerKey);
    }
    renderClientSettlementHub();
  }

  function setSettlementTip(pct) {
    settlementState.tipPct = Math.max(0, Math.min(30, Number(pct) || 0));
    renderClientSettlementHub();
  }

  function adjustSettlementEqualPeople(delta) {
    settlementState.equalPeople = Math.max(2, Math.min(20, (settlementState.equalPeople || 2) + delta));
    renderClientSettlementHub();
  }

  function setSettlementHostPct(pct) {
    var hubData = computeSettlementSelection();
    if (!hubData) return;
    settlementState.hostContribution = Math.round(hubData.tableUnpaidTotal * (pct / 100) * 100) / 100;
    renderClientSettlementHub();
  }

  function onSettlementHostInput(val) {
    settlementState.hostContribution = Math.max(0, parseFloat(val) || 0);
    renderClientSettlementHub();
  }

  function adjustSettlementRestPeople(delta) {
    settlementState.restPeople = Math.max(1, Math.min(20, (settlementState.restPeople || 1) + delta));
    renderClientSettlementHub();
  }

  function computeSettlementSelection() {
    if (typeof findTrackedOrderRecord !== 'function' || typeof activeTrackedOrderId === 'undefined') return null;
    var rec = findTrackedOrderRecord(activeTrackedOrderId);
    var order = rec ? rec.order : null;
    if (!order || order.fulfillmentMode === 'pickup' || order.fulfillmentMode === 'delivery') return null;

    var groupInfo = typeof getTableGroupSummary === 'function' ? getTableGroupSummary(order.table, order) : null;
    if (!groupInfo) return null;

    if (settlementState.initializedOrderId !== order.id) {
      settlementState.initializedOrderId = order.id;
      settlementState.selectedDinerKeys = new Set();
      if (groupInfo.myDiner && groupInfo.myDiner.unpaidAmount > 0) {
        settlementState.selectedDinerKeys.add(groupInfo.myDiner.key);
      }
      settlementState.equalPeople = Math.max(2, groupInfo.diners.length || 2);
      settlementState.restPeople = Math.max(1, (groupInfo.diners.length || 2) - 1);
    }

    // Limpiar seleccionados que ya quedaron pagados por otro dispositivo en vivo
    groupInfo.diners.forEach(function (d) {
      if (d.unpaidAmount <= 0) {
        settlementState.selectedDinerKeys.delete(d.key);
      }
    });

    var tableUnpaidTotal = 0;
    var tableUnpaidOrderIds = [];
    groupInfo.diners.forEach(function (d) {
      tableUnpaidTotal += Number(d.unpaidAmount) || 0;
      (d.unpaidOrderIds || []).forEach(function (id) {
        if (!tableUnpaidOrderIds.includes(id)) tableUnpaidOrderIds.push(id);
      });
    });

    var mode = settlementState.mode;
    var targetDiners = [];
    var baseAmount = 0;
    var orderIdsToPay = [];
    var scopeMode = 'pay_mine';
    var subtitle = '';

    if (mode === 'individual') {
      targetDiners = groupInfo.myDiner ? [groupInfo.myDiner] : [];
      baseAmount = groupInfo.myDiner ? (Number(groupInfo.myDiner.unpaidAmount) || 0) : 0;
      orderIdsToPay = groupInfo.myDiner && Array.isArray(groupInfo.myDiner.unpaidOrderIds) ? groupInfo.myDiner.unpaidOrderIds : [];
      scopeMode = 'pay_mine';
      subtitle = 'Cuenta individual de ' + (groupInfo.myDiner ? groupInfo.myDiner.guestName : 'comensal');
    } else if (mode === 'family') {
      targetDiners = groupInfo.diners.filter(function (d) { return d.unpaidAmount > 0; });
      baseAmount = tableUnpaidTotal;
      orderIdsToPay = tableUnpaidOrderIds;
      scopeMode = 'pay_table';
      subtitle = 'Cuenta familiar completa (' + groupInfo.diners.length + ' integrantes)';
    } else {
      if (settlementState.groupSubMode === 'equal') {
        var ppl = Math.max(2, settlementState.equalPeople || 2);
        baseAmount = Math.round((tableUnpaidTotal / ppl) * 100) / 100;
        orderIdsToPay = tableUnpaidOrderIds;
        scopeMode = 'pay_mine';
        subtitle = 'Parte equitativa (1 de ' + ppl + ' personas)';
      } else {
        targetDiners = groupInfo.diners.filter(function (d) {
          return d.unpaidAmount > 0 && settlementState.selectedDinerKeys.has(d.key);
        });
        targetDiners.forEach(function (d) {
          baseAmount += Number(d.unpaidAmount) || 0;
          (d.unpaidOrderIds || []).forEach(function (id) {
            if (!orderIdsToPay.includes(id)) orderIdsToPay.push(id);
          });
        });
        scopeMode = 'pay_subgroup';
        subtitle = targetDiners.length > 0
          ? ('Cubre: ' + targetDiners.map(function (d) { return d.guestName; }).join(', '))
          : 'Selecciona al menos 1 persona por pagar';
      }
    }

    var tipPct = Number(settlementState.tipPct) || 0;
    var tipAmount = Math.round(baseAmount * (tipPct / 100) * 100) / 100;
    var grandTotal = Math.round((baseAmount + tipAmount) * 100) / 100;

    return {
      order: order,
      groupInfo: groupInfo,
      tableUnpaidTotal: tableUnpaidTotal,
      targetDiners: targetDiners,
      baseAmount: baseAmount,
      tipPct: tipPct,
      tipAmount: tipAmount,
      grandTotal: grandTotal,
      orderIdsToPay: orderIdsToPay,
      scopeMode: scopeMode,
      subtitle: subtitle
    };
  }

  function renderClientSettlementHub() {
    var hub = document.getElementById('client-settlement-hub');
    var legacyCalc = document.getElementById('tracker-split-calculator');
    var legacyPay = document.getElementById('tracker-digital-pay-card');
    if (!hub) return;

    var data = computeSettlementSelection();
    if (!data) {
      hub.classList.add('hidden');
      if (legacyCalc) legacyCalc.classList.remove('hidden');
      return;
    }

    hub.classList.remove('hidden');
    if (legacyCalc) legacyCalc.classList.add('hidden');
    if (legacyPay) legacyPay.classList.add('hidden');

    var diners = data.groupInfo.diners;
    var myKey = data.groupInfo.myDiner ? data.groupInfo.myDiner.key : '';
    var listHtml = '';

    if (settlementState.mode === 'individual') {
      var md = data.groupInfo.myDiner;
      var myBadge = md.paid
        ? ('Pagado' + (md.paidByGuest ? ' por ' + md.paidByGuest : ''))
        : (md.speiPending ? 'SPEI en verificación' : 'Tu consumo pendiente');
      listHtml =
        '<div class="csh-diners-list">' +
          '<div class="csh-diner-row ' + (md.unpaidAmount > 0 ? 'is-selected' : 'is-covered') + '">' +
            '<div class="csh-diner-left">' +
              '<span class="csh-check-circle">✓</span>' +
              '<div class="csh-diner-texts">' +
                '<strong>' + esc(md.guestName) + ' (Tú)</strong>' +
                '<span>' + esc(myBadge) + '</span>' +
              '</div>' +
            '</div>' +
            '<span class="csh-diner-amt">' + fmtMoney(md.unpaidAmount > 0 ? md.unpaidAmount : md.total) + '</span>' +
          '</div>' +
        '</div>';
    } else if (settlementState.mode === 'family') {
      listHtml =
        '<div class="csh-diners-list">' +
          diners.map(function (d) {
            var st = d.paid ? ('Pagado' + (d.paidByGuest ? ' por ' + d.paidByGuest : '')) : (d.speiPending ? 'SPEI en verificación' : (d.ordersCount + ' orden(es)'));
            return '<div class="csh-diner-row ' + (d.unpaidAmount > 0 ? 'is-selected' : 'is-covered') + '">' +
              '<div class="csh-diner-left">' +
                '<span class="csh-check-circle">✓</span>' +
                '<div class="csh-diner-texts">' +
                  '<strong>' + esc(d.guestName) + (d.key === myKey ? ' (Tú)' : '') + '</strong>' +
                  '<span>' + esc(st) + '</span>' +
                '</div>' +
              '</div>' +
              '<span class="csh-diner-amt">' + fmtMoney(d.unpaidAmount > 0 ? d.unpaidAmount : d.total) + '</span>' +
            '</div>';
          }).join('') +
        '</div>';
    } else {
      // Modo Grupal
      var subPills =
        '<div class="csh-submode-row">' +
          '<button type="button" class="csh-sub-pill' + (settlementState.groupSubMode === 'subgroups' ? ' active' : '') + '" onclick="CrowedClientUX.setGroupSubMode(\'subgroups\')">Cada quien + Subgrupos</button>' +
          '<button type="button" class="csh-sub-pill' + (settlementState.groupSubMode === 'equal' ? ' active' : '') + '" onclick="CrowedClientUX.setGroupSubMode(\'equal\')">Partes iguales</button>' +
        '</div>';

      if (settlementState.groupSubMode === 'equal') {
        var hostAmt = settlementState.hostContribution > 0 ? Math.min(data.tableUnpaidTotal, settlementState.hostContribution) : 0;
        var restPpl = Math.max(1, settlementState.restPeople || 1);
        var restEach = Math.max(0, Math.round(((data.tableUnpaidTotal - hostAmt) / restPpl) * 100) / 100);
        listHtml = subPills +
          '<div class="tsc-people-row" style="margin:0;">' +
            '<span class="tsc-people-lbl">Dividir entre personas:</span>' +
            '<div class="tsc-people-stepper">' +
              '<button type="button" class="tsc-step-btn" onclick="CrowedClientUX.adjustEqualPeople(-1)">−</button>' +
              '<strong>' + settlementState.equalPeople + '</strong>' +
              '<button type="button" class="tsc-step-btn" onclick="CrowedClientUX.adjustEqualPeople(1)">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="tsc-custom-host-box" style="margin:0;">' +
            '<div class="tsc-ch-head">' +
              '<span class="tsc-people-lbl">¿Alguien pone un aporte mayor? (Opcional)</span>' +
              '<div class="tsc-host-pct-pills">' +
                '<button type="button" class="tsc-hpct-btn" onclick="CrowedClientUX.setHostPct(40)">40%</button>' +
                '<button type="button" class="tsc-hpct-btn" onclick="CrowedClientUX.setHostPct(50)">50%</button>' +
                '<button type="button" class="tsc-hpct-btn" onclick="CrowedClientUX.setHostPct(60)">60%</button>' +
              '</div>' +
            '</div>' +
            '<div class="tsc-ch-controls">' +
              '<input type="number" class="modal-input tsc-host-inp" min="0" step="any" value="' + (hostAmt || '') + '" placeholder="Aporte mayor $" oninput="CrowedClientUX.onHostInput(this.value)" />' +
              '<div class="tsc-people-stepper">' +
                '<button type="button" class="tsc-step-btn" onclick="CrowedClientUX.adjustRestPeople(-1)">−</button>' +
                '<strong>' + restPpl + '</strong>' +
                '<button type="button" class="tsc-step-btn" onclick="CrowedClientUX.adjustRestPeople(1)">+</button>' +
              '</div>' +
            '</div>' +
            (hostAmt > 0 ? '<div class="tsc-ch-summary"><span>Aporte mayor: <strong>' + fmtMoney(hostAmt) + '</strong></span><span>Restantes (' + restPpl + '): <strong>' + fmtMoney(restEach) + ' c/u</strong></span></div>' : '') +
          '</div>';
      } else {
        listHtml = subPills +
          '<p style="margin:0;font-size:11.5px;color:#71717a;">Marca a tus acompañantes o familia si vas a pagar su consumo junto con el tuyo.</p>' +
          '<div class="csh-diners-list">' +
            diners.map(function (d) {
              var covered = d.unpaidAmount <= 0;
              var selected = !covered && settlementState.selectedDinerKeys.has(d.key);
              var sub = d.paid
                ? ('Cubierto por ' + (d.paidByGuest || d.guestName))
                : (d.speiPending ? 'SPEI en verificación' : (d.key === myKey ? 'Tu consumo · toca para incluir/quitar' : 'Pendiente · toca para sumar a tu cuenta'));
              return '<button type="button" class="csh-diner-row ' + (covered ? 'is-covered' : (selected ? 'is-selected' : '')) + '" ' +
                (covered ? 'disabled' : 'onclick="CrowedClientUX.toggleDiner(\'' + esc(d.key) + '\')"') + '>' +
                '<div class="csh-diner-left">' +
                  '<span class="csh-check-circle">' + (covered || selected ? '✓' : '') + '</span>' +
                  '<div class="csh-diner-texts">' +
                    '<strong>' + esc(d.guestName) + (d.key === myKey ? ' (Tú)' : '') + '</strong>' +
                    '<span>' + esc(sub) + '</span>' +
                  '</div>' +
                '</div>' +
                '<span class="csh-diner-amt">' + fmtMoney(covered ? d.total : d.unpaidAmount) + '</span>' +
              '</button>';
            }).join('') +
          '</div>';
      }
    }

    var tips = [0, 10, 15, 18, 20];
    var tipHtml = '<div class="tsc-tip-pills">' + tips.map(function (t) {
      return '<button type="button" class="tsc-tip-btn' + (data.tipPct === t ? ' active' : '') + '" onclick="CrowedClientUX.setTip(' + t + ')">' + t + '%</button>';
    }).join('') + '</div>';

    var canPay = data.baseAmount > 0 && data.orderIdsToPay.length > 0;

    hub.innerHTML =
      '<div class="csh-head">' +
        '<span class="csh-head-title">' + SVG.card + '<span>¿Cómo deseas pagar?</span></span>' +
        '<span class="tsc-zero-badge">$0 comisiones</span>' +
      '</div>' +
      '<div class="csh-mode-tabs" role="tablist">' +
        '<button type="button" class="csh-mode-tab' + (settlementState.mode === 'individual' ? ' active' : '') + '" onclick="CrowedClientUX.setMode(\'individual\')">' + SVG.user + '<span>Individual</span></button>' +
        '<button type="button" class="csh-mode-tab' + (settlementState.mode === 'family' ? ' active' : '') + '" onclick="CrowedClientUX.setMode(\'family\')">' + SVG.family + '<span>Familiar</span></button>' +
        '<button type="button" class="csh-mode-tab' + (settlementState.mode === 'group' ? ' active' : '') + '" onclick="CrowedClientUX.setMode(\'group\')">' + SVG.group + '<span>Grupal</span></button>' +
      '</div>' +
      listHtml +
      '<div class="tsc-tip-block" style="margin:0;">' +
        '<span class="tsc-sub-label">Propina opcional para el equipo:</span>' +
        tipHtml +
      '</div>' +
      '<div class="csh-summary-box">' +
        '<div class="csh-sum-line"><span>' + esc(data.subtitle) + '</span><strong>' + fmtMoney(data.baseAmount) + '</strong></div>' +
        '<div class="csh-sum-line"><span>Propina (' + data.tipPct + '%)</span><strong>' + fmtMoney(data.tipAmount) + '</strong></div>' +
        '<div class="csh-sum-total"><span>Total a pagar</span><span>' + fmtMoney(data.grandTotal) + '</span></div>' +
      '</div>' +
      '<button type="button" class="csh-pay-cta" id="btn-csh-pay-now" ' + (canPay ? 'onclick="CrowedClientUX.payNow()"' : 'disabled') + '>' +
        (canPay ? ('Pagar ahora · ' + fmtMoney(data.grandTotal)) : 'Selección ya liquidada') +
      '</button>' +
      '<button type="button" class="csh-phys-cta" ' + (canPay ? 'onclick="CrowedClientUX.requestPhysicalBill()"' : 'disabled') + '>' +
        'Pedir cuenta física al mesero' +
      '</button>';
  }

  function payNowFromHub() {
    var data = computeSettlementSelection();
    if (!data || data.baseAmount <= 0 || data.orderIdsToPay.length === 0) return;
    var payer = normalizeGuestHandle(data.groupInfo.myDiner ? data.groupInfo.myDiner.guestName : (typeof currentGuestName !== 'undefined' ? currentGuestName : ''));
    var covered = data.targetDiners.map(function (d) { return d.guestName; });
    if (typeof window.openPaymentCheckoutModal === 'function') {
      window.openPaymentCheckoutModal({
        mode: data.scopeMode,
        subtotal: data.baseAmount,
        deliveryFee: 0,
        orderIds: data.orderIdsToPay,
        table: data.order.table,
        guestName: payer || data.order.guestName,
        paidByGuest: payer || data.order.guestName,
        coveredGuests: covered,
        tipPct: data.tipPct,
        subtitle: data.subtitle
      });
    }
  }

  function requestPhysicalBillFromHub() {
    var data = computeSettlementSelection();
    if (!data || data.baseAmount <= 0) return;
    if (settlementState.mode === 'family') {
      if (typeof window.requestTableService === 'function') window.requestTableService('bill_table');
      return;
    }
    if (settlementState.mode === 'individual') {
      if (typeof window.requestTableService === 'function') window.requestTableService('bill_individual');
      return;
    }
    var covered = data.targetDiners.map(function (d) { return d.guestName; }).join(', ');
    var payer = data.groupInfo.myDiner ? data.groupInfo.myDiner.guestName : 'Grupo';
    var callObj = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      callKey: data.order.table + '::bill::subgroup::' + payer,
      type: 'bill',
      billScope: 'individual',
      table: data.order.table,
      guestName: covered ? (payer + ' [' + covered + ']') : payer,
      dinersCount: data.targetDiners.length || 1,
      breakdownText: data.subtitle,
      orderNum: data.order.num,
      total: data.grandTotal,
      createdAt: Date.now()
    };
    if (typeof serviceCalls !== 'undefined' && Array.isArray(serviceCalls)) {
      serviceCalls = serviceCalls.filter(function (c) { return c.callKey !== callObj.callKey; });
      serviceCalls.push(callObj);
      if (typeof persistOrders === 'function') persistOrders();
      if (typeof publishCloudSync === 'function') publishCloudSync('SERVICE_CALL', callObj);
      if (typeof renderKDSServiceAlerts === 'function') renderKDSServiceAlerts();
    }
    if (typeof showToast === 'function') showToast('Cuenta solicitada al mesero (' + fmtMoney(data.grandTotal) + ')');
  }

  // ═══════════════════════════════════════════════════════════════════
  // 5. STOREFRONT DINÁMICO + CUPONES + MODAL UNIFICADO GROUP
  // ═══════════════════════════════════════════════════════════════════
  function isTableQRSession() {
    if (typeof presetTableFromURL !== 'undefined' && presetTableFromURL) return true;
    if (typeof urlParams !== 'undefined' && urlParams && urlParams.get('modo') === 'mesa') return true;
    if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in') return true;
    return false;
  }

  function renderPriceTiersHTML(tierCount) {
    var t = Math.max(1, Math.min(4, Number(tierCount) || 2));
    var out = '';
    for (var i = 1; i <= 4; i++) {
      out += '<span class="' + (i <= t ? 'sf-price-on' : 'sf-price-off') + '">$</span>';
    }
    return out;
  }

  function getActivePromo() {
    if (!storefrontState.activePromoId) return null;
    var profile = typeof getActiveTenantProfile === 'function' ? getActiveTenantProfile() : null;
    var promos = profile && Array.isArray(profile.promos) ? profile.promos : [];
    for (var i = 0; i < promos.length; i++) {
      if (promos[i] && promos[i].id === storefrontState.activePromoId) return promos[i];
    }
    return null;
  }

  function getPromoDiscount(subtotal) {
    var promo = getActivePromo();
    if (!promo || promo.type !== 'coupon') return 0;
    var sub = Number(subtotal) || 0;
    if (sub < (Number(promo.minSubtotal) || 0)) return 0;
    if (promo.discountType === 'pct') {
      return Math.round(sub * ((Number(promo.discountValue) || 0) / 100) * 100) / 100;
    }
    return Math.min(sub, Number(promo.discountValue) || 0);
  }

  window.applyStorefrontPromo = function (promoId) {
    var profile = typeof getActiveTenantProfile === 'function' ? getActiveTenantProfile() : null;
    var promos = profile && Array.isArray(profile.promos) ? profile.promos : [];
    var target = null;
    for (var i = 0; i < promos.length; i++) {
      if (promos[i] && promos[i].id === promoId) {
        target = promos[i];
        break;
      }
    }
    if (!target) return;

    if (target.type === 'coupon') {
      if (storefrontState.activePromoId === target.id) {
        storefrontState.activePromoId = null;
        if (typeof showToast === 'function') showToast('Cupón ' + (target.code || '') + ' retirado');
      } else {
        storefrontState.activePromoId = target.id;
        if (typeof showToast === 'function') {
          showToast('Cupón ' + (target.code || '') + ' listo (mínimo ' + fmtMoney(target.minSubtotal || 0) + ')');
        }
      }
      renderStorefront();
      if (typeof renderCart === 'function') renderCart();
      return;
    }

    if (target.type === 'dish' && target.dishId && typeof openDishDetailModal === 'function') {
      openDishDetailModal(target.dishId);
      return;
    }

    if (typeof showToast === 'function') {
      showToast(target.title + (target.subtitle ? ' · ' + target.subtitle : ''));
    }
  };

  window.selectUnifiedStorefrontMode = function (mode) {
    var valid = (mode === 'dine_in' || mode === 'pickup' || mode === 'delivery') ? mode : 'delivery';
    var wasAlreadyDineIn = (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in');

    try {
      if (typeof storageKey === 'function') {
        sessionStorage.setItem(storageKey('unified-mode-chosen'), valid);
        if (valid === 'pickup' || valid === 'delivery') {
          sessionStorage.setItem(storageKey('remote-mode-chosen'), valid);
        }
      }
    } catch (e) {}

    if (typeof setFulfillmentMode === 'function') {
      setFulfillmentMode(valid);
    } else {
      renderStorefront();
    }

    if (valid === 'dine_in') {
      var seated = typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '';
      if (!seated) {
        if (typeof openHeaderInfoSheet === 'function') openHeaderInfoSheet('table_picker');
      } else if (wasAlreadyDineIn) {
        if (typeof openHeaderInfoSheet === 'function') openHeaderInfoSheet('table');
      }
    }
  };

  window.switchStorefrontRemoteMode = window.selectUnifiedStorefrontMode;

  function renderStorefront() {
    var root = document.getElementById('client-storefront-header');
    if (!root) return;

    var profile = typeof getActiveTenantProfile === 'function' ? getActiveTenantProfile() : null;
    if (!profile) return;

    var heroImg = document.getElementById('sf-hero-img');
    if (heroImg && profile.heroImage) {
      if (heroImg.getAttribute('src') !== profile.heroImage) heroImg.setAttribute('src', profile.heroImage);
      heroImg.setAttribute('alt', profile.name || 'Restaurante');
    }

    var titleEl = document.getElementById('sf-rest-title');
    var cuisineEl = document.getElementById('sf-cuisine');
    var priceEl = document.getElementById('sf-price-tiers');
    var addrEl = document.getElementById('sf-address');
    if (titleEl) titleEl.textContent = profile.name || 'Escandon';
    if (cuisineEl) cuisineEl.textContent = profile.cuisine || 'Cocina de Autor';
    if (priceEl) priceEl.innerHTML = renderPriceTiersHTML(profile.priceTier);
    if (addrEl) addrEl.textContent = profile.address || 'Col. Escandón';

    var mode = typeof currentFulfillmentMode !== 'undefined' ? currentFulfillmentMode : 'delivery';
    var seatedTable = typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '';
    var isQR = (mode === 'dine_in');
    var revSum = (window.CrowedReviews && typeof window.CrowedReviews.getVenueSummary === 'function')
      ? window.CrowedReviews.getVenueSummary(typeof tenantId !== 'undefined' ? tenantId : 'escandon')
      : { avg: profile.rating || '4.9', count: profile.reviewsCount || '420+' };

    var statsEl = document.getElementById('sf-stats-row');
    if (statsEl) {
      if (mode === 'dine_in') {
        statsEl.innerHTML =
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'prep\')">' +
            '<div class="sf-stat-top">' + SF_SVG.clock + '<strong>' + esc(profile.prepTime || '15–20 min') + '</strong></div>' +
            '<span>Preparación</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'reviews\')">' +
            '<div class="sf-stat-top is-star">' + SF_SVG.star + '<strong>' + esc(revSum.avg) + '</strong></div>' +
            '<span>(' + esc(revSum.count) + ')</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          (seatedTable
            ? '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'table\')">' +
                '<div class="sf-stat-top">' + SF_SVG.table + '<strong>' + esc(seatedTable) + '</strong></div>' +
                '<span>Cambiar · Mesero</span>' +
              '</div>'
            : '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'table_picker\')">' +
                '<div class="sf-stat-top is-prompt">' + SF_SVG.table + '<strong>Indicar mesa</strong></div>' +
                '<span>Toca para elegir</span>' +
              '</div>');
      } else if (mode === 'pickup') {
        statsEl.innerHTML =
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'delivery\')">' +
            '<div class="sf-stat-top">' + SF_SVG.bag + '<strong>' + fmtMoney(0) + '</strong></div>' +
            '<span>Sin envío · Pickup</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'prep\')">' +
            '<div class="sf-stat-top">' + SF_SVG.clock + '<strong>' + esc(profile.pickupEta || '15–20 min') + '</strong></div>' +
            '<span>Listo para recoger</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'reviews\')">' +
            '<div class="sf-stat-top is-star">' + SF_SVG.star + '<strong>' + esc(revSum.avg) + '</strong></div>' +
            '<span>(' + esc(revSum.count) + ')</span>' +
          '</div>';
      } else {
        statsEl.innerHTML =
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'delivery\')">' +
            '<div class="sf-stat-top">' + SF_SVG.truck + '<strong>' + fmtMoney(profile.deliveryFee || 25) + '</strong></div>' +
            '<span>Tarifa de envío</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'prep\')">' +
            '<div class="sf-stat-top">' + SF_SVG.clock + '<strong>' + esc(profile.deliveryEta || '30–40 min') + '</strong></div>' +
            '<span>Llegada estimada</span>' +
          '</div>' +
          '<div class="sf-stat-divider"></div>' +
          '<div class="sf-stat-item sf-egg-stat" role="button" tabindex="0" onclick="openHeaderInfoSheet(\'reviews\')">' +
            '<div class="sf-stat-top is-star">' + SF_SVG.star + '<strong>' + esc(revSum.avg) + '</strong></div>' +
            '<span>(' + esc(revSum.count) + ')</span>' +
          '</div>';
      }
    }

    if (typeof window.triggerHeaderDiscoveryCheck === 'function') {
      window.triggerHeaderDiscoveryCheck();
    }

    var switchEl = document.getElementById('sf-remote-switch');
    if (switchEl) {
      switchEl.classList.remove('hidden');
      switchEl.setAttribute('data-mode', mode);
      var btnDine = document.getElementById('sf-btn-dinein');
      var btnDineLbl = document.getElementById('sf-btn-dinein-lbl');
      var btnDel = document.getElementById('sf-btn-delivery');
      var btnPick = document.getElementById('sf-btn-pickup');
      if (btnDine) btnDine.classList.toggle('active', mode === 'dine_in');
      if (btnPick) btnPick.classList.toggle('active', mode === 'pickup');
      if (btnDel) btnDel.classList.toggle('active', mode === 'delivery');
      if (btnDineLbl) btnDineLbl.textContent = seatedTable || 'En Mesa';
    }

    var groupBadge = document.getElementById('sf-group-badge');
    if (groupBadge) {
      var session = getTableSession(getActiveTableName());
      var uCount = Object.keys(session.usernames || {}).length;
      if (session.family && session.family.enabled) {
        groupBadge.classList.remove('hidden');
        groupBadge.textContent = 'Fam';
      } else if (uCount > 1) {
        groupBadge.classList.remove('hidden');
        groupBadge.textContent = String(uCount);
      } else {
        groupBadge.classList.add('hidden');
      }
    }

    var promosEl = document.getElementById('sf-promos-strip');
    if (promosEl) {
      var promos = Array.isArray(profile.promos) ? profile.promos : [];
      promosEl.innerHTML = promos.map(function (p) {
        var isApplied = p.type === 'coupon' && storefrontState.activePromoId === p.id;
        var iconSvg = p.type === 'coupon' ? SF_SVG.tag : (p.type === 'dish' ? SF_SVG.spark : SF_SVG.info);
        return (
          '<button type="button" class="sf-promo-card is-' + esc(p.tone || 'rose') + (isApplied ? ' is-applied' : '') + '" onclick="applyStorefrontPromo(\'' + esc(p.id) + '\')">' +
            '<span class="sf-promo-icon">' + iconSvg + '</span>' +
            '<span class="sf-promo-copy">' +
              '<strong>' + esc(p.title) + (isApplied ? ' · Aplicado' : '') + '</strong>' +
              '<span>' + esc(p.subtitle || '') + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');
    }

    var featEl = document.getElementById('sf-featured-strip');
    if (featEl) {
      var allDishes = typeof PINCH_MENU_ITEMS !== 'undefined' && Array.isArray(PINCH_MENU_ITEMS) ? PINCH_MENU_ITEMS : [];
      var featuredIds = Array.isArray(profile.featuredDishIds) ? profile.featuredDishIds : [];
      var chosen = [];
      featuredIds.forEach(function (fid) {
        var found = allDishes.find(function (d) { return d && d.id === fid; });
        if (found) chosen.push(found);
      });
      if (chosen.length === 0) chosen = allDishes.slice(0, 4);

      var famSession = getTableSession(getActiveTableName());
      if (isQR && famSession.family && famSession.family.enabled && !isFamilyHostDevice(famSession)) {
        chosen = chosen.filter(function (d) {
          return !famSession.family.hiddenCategories.includes(d.category) && !famSession.family.hiddenDishIds.includes(d.id);
        });
      }

      featEl.innerHTML = chosen.map(function (d) {
        var catMeta = (typeof PINCH_MENU_CATEGORIES !== 'undefined' && Array.isArray(PINCH_MENU_CATEGORIES))
          ? PINCH_MENU_CATEGORIES.find(function (c) { return c.id === d.category; })
          : null;
        var hasPhoto = Boolean(d.img || d.imageUrl);
        var mediaInner = hasPhoto
          ? '<img src="' + esc(d.img || d.imageUrl) + '" alt="' + esc(d.name) + '" loading="lazy" />'
          : (typeof buildPinchPlaceholderArt === 'function'
            ? buildPinchPlaceholderArt(d, catMeta, 'card')
            : '<img src="assets/escandon-hero-logo.jpg?v=20261204v77" alt="' + esc(d.name) + '" loading="lazy" />');
        return (
          '<article class="sf-feat-card" onclick="if(typeof openDishDetailModal===\'function\')openDishDetailModal(\'' + esc(d.id) + '\')">' +
            '<div class="sf-feat-media">' +
              mediaInner +
              '<button type="button" class="sf-feat-add" aria-label="Agregar ' + esc(d.name) + '" onclick="event.stopPropagation();if(typeof quickAddPinchDish===\'function\')quickAddPinchDish(\'' + esc(d.id) + '\')">+</button>' +
            '</div>' +
            '<h3 class="sf-feat-name">' + esc(d.name) + '</h3>' +
            '<div class="sf-feat-price">' + fmtMoney(d.price) + '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  window.openClientGroupHubModal = function (initialTab) {
    storefrontState.groupHubTab = (initialTab === 'family' || initialTab === 'pay') ? initialTab : 'group';
    var ov = document.getElementById('group-hub-overlay');
    var md = document.getElementById('group-hub-modal');
    if (ov) ov.classList.add('open');
    if (md) md.classList.add('open');
    renderGroupHubModal();
  };

  window.closeClientGroupHubModal = function () {
    var ov = document.getElementById('group-hub-overlay');
    var md = document.getElementById('group-hub-modal');
    if (ov) ov.classList.remove('open');
    if (md) md.classList.remove('open');
  };

  window.switchGroupHubTab = function (tab) {
    storefrontState.groupHubTab = (tab === 'family' || tab === 'pay') ? tab : 'group';
    renderGroupHubModal();
  };

  window.saveGroupHubUsername = function () {
    var inp = document.getElementById('ghm-handle-input');
    if (!inp) return;
    var handle = normalizeGuestHandle(inp.value);
    if (!handle) {
      if (typeof showToast === 'function') showToast('Escribe tu @username para identificarte');
      inp.focus();
      return;
    }
    var tbl = getActiveTableName();
    var taken = getTableTakenHandles(tbl);
    var myDev = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
    var match = taken.get(handle.toLowerCase());
    if (match && match.deviceId && match.deviceId !== myDev) {
      var sug = findUniqueSuggestion(handle, taken);
      inp.value = sug;
      if (typeof showToast === 'function') showToast('Ese nombre estaba ocupado · sugerido: ' + sug);
      return;
    }
    if (typeof currentGuestName !== 'undefined') currentGuestName = handle;
    var modalGuest = document.getElementById('guest-name-input');
    if (modalGuest) modalGuest.value = handle;
    registerDeviceHandleInTable(tbl, handle);
    renderGroupHubModal();
    renderStorefront();
    if (typeof showToast === 'function') showToast('Conectado como ' + handle);
  };

  window.selectGroupHubSplitDefault = function (mode) {
    settlementState.mode = (mode === 'family' || mode === 'group') ? mode : 'individual';
    renderGroupHubModal();
    if (typeof showToast === 'function') showToast('Modo de cuenta actualizado');
  };

  function renderGroupHubModal() {
    var body = document.getElementById('group-hub-modal-body');
    if (!body) return;

    document.querySelectorAll('#ghm-tabs .ghm-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-gtab') === storefrontState.groupHubTab);
    });

    var tbl = getActiveTableName();
    var session = getTableSession(tbl);

    if (storefrontState.groupHubTab === 'family') {
      renderFamilyHostModalBody(body);
      return;
    }

    if (storefrontState.groupHubTab === 'pay') {
      var rec = (typeof findTrackedOrderRecord === 'function' && typeof activeTrackedOrderId !== 'undefined')
        ? findTrackedOrderRecord(activeTrackedOrderId)
        : null;
      var hasActiveDineIn = rec && rec.order && rec.order.fulfillmentMode === 'dine_in';

      var activeCardHtml = hasActiveDineIn
        ? '<div class="ghm-active-bill-card">' +
            '<strong>Cuenta activa en curso</strong>' +
            '<p>Ya tienes consumo enviado. Puedes dividir por persona, subgrupos, familia o partes iguales al instante.</p>' +
            '<button type="button" class="btn-confirm" onclick="closeClientGroupHubModal();if(typeof openClientTracker===\'function\')openClientTracker();">Ir a pagar o dividir cuenta</button>' +
          '</div>'
        : '<div class="ghm-active-bill-card">' +
            '<strong>Pago y división al finalizar</strong>' +
            '<p>Cada persona pide a su tiempo con su @username y, al momento de pagar, eligen cómo cerrar la cuenta.</p>' +
          '</div>';

      body.innerHTML =
        activeCardHtml +
        '<div class="fh-section">' +
          '<div class="fh-section-head"><strong>Elige el estilo de cuenta para tu mesa</strong></div>' +
          '<div class="ghm-split-options">' +
            '<button type="button" class="ghm-split-card' + (settlementState.mode === 'individual' ? ' active' : '') + '" onclick="selectGroupHubSplitDefault(\'individual\')">' +
              '<span class="ghm-sc-ico">' + SVG.user + '</span>' +
              '<div><strong>Cuenta Individual</strong><span>Cada quien paga exclusivamente lo que ordenó.</span></div>' +
            '</button>' +
            '<button type="button" class="ghm-split-card' + (settlementState.mode === 'family' ? ' active' : '') + '" onclick="selectGroupHubSplitDefault(\'family\')">' +
              '<span class="ghm-sc-ico">' + SVG.family + '</span>' +
              '<div><strong>Cuenta Familiar</strong><span>Una sola persona cubre toda la mesa o controla presupuesto y aprobaciones.</span></div>' +
            '</button>' +
            '<button type="button" class="ghm-split-card' + (settlementState.mode === 'group' ? ' active' : '') + '" onclick="selectGroupHubSplitDefault(\'group\')">' +
              '<span class="ghm-sc-ico">' + SVG.group + '</span>' +
              '<div><strong>Cuenta Grupal (Subgrupos / Partes Iguales)</strong><span>Paga partes iguales o selecciona a tus acompañantes para cubrir tu subgrupo.</span></div>' +
            '</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var myHandle = normalizeGuestHandle(typeof currentGuestName !== 'undefined' ? currentGuestName : '') || '';
    var usersMap = session.usernames || {};
    var userList = Object.keys(usersMap).map(function (k) { return usersMap[k]; }).filter(Boolean);
    var shareUrl = typeof getTableInviteShareURL === 'function' ? getTableInviteShareURL() : window.location.href;

    body.innerHTML =
      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Tu @username único en este grupo</strong></div>' +
        '<p style="margin:0;font-size:12px;color:#52525b;">Sirve para identificar tus platillos y armar subgrupos fácilmente al pagar.</p>' +
        '<div class="ghm-inline-form">' +
          '<input class="modal-input" id="ghm-handle-input" type="text" placeholder="Ej: @ana" value="' + esc(myHandle) + '" maxlength="28" />' +
          '<button type="button" class="btn-confirm" onclick="saveGroupHubUsername()">Guardar</button>' +
        '</div>' +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Conectados en la mesa (' + userList.length + ')</strong></div>' +
        (userList.length === 0
          ? '<p style="margin:0;font-size:12px;color:#71717a;">Aún no hay integrantes registrados con @username.</p>'
          : '<div class="ghm-member-chips">' + userList.map(function (u) {
              return '<span class="ghm-member-chip">' + esc(u.handle) + '</span>';
            }).join('') + '</div>') +
      '</div>' +

      '<div class="fh-section">' +
        '<div class="fh-section-head"><strong>Invitar a más personas</strong></div>' +
        '<p style="margin:0;font-size:11.5px;color:#71717a;">Comparte el enlace para que otros pidan contigo desde su propio teléfono.</p>' +
        '<div class="ghm-share-actions">' +
          '<button type="button" class="btn-confirm" onclick="if(typeof shareTableInviteWhatsApp===\'function\'){shareTableInviteWhatsApp();}else{if(navigator.clipboard)navigator.clipboard.writeText(\'' + esc(shareUrl) + '\');if(typeof showToast===\'function\')showToast(\'Link copiado\');}">Compartir por WhatsApp</button>' +
          '<button type="button" class="btn-cancel" onclick="if(typeof copyTableInviteLink===\'function\'){copyTableInviteLink();}else if(navigator.clipboard){navigator.clipboard.writeText(\'' + esc(shareUrl) + '\');if(typeof showToast===\'function\')showToast(\'Link copiado\');}">Copiar link</button>' +
        '</div>' +
      '</div>';
  }

  // ═══════════════════════════════════════════════════════════════════
  // 6. HOOKS LIMPIOS SOBRE app.js
  // ═══════════════════════════════════════════════════════════════════
  function installHooks() {
    // A. Refrescar Storefront y estado remoto al cambiar vista o modalidad
    var _origShowView = window.showView;
    if (typeof _origShowView === 'function') {
      window.showView = function () {
        var r = _origShowView.apply(this, arguments);
        updateRemoteModeGate();
        renderStorefront();
        renderFamilyHostModeUI();
        return r;
      };
    }

    var _origSetMode = window.setFulfillmentMode;
    if (typeof _origSetMode === 'function') {
      window.setFulfillmentMode = function () {
        var r = _origSetMode.apply(this, arguments);
        renderStorefront();
        renderFamilyHostModeUI();
        return r;
      };
    }

    var _origSetClientSub = window.setClientSubMode;
    if (typeof _origSetClientSub === 'function') {
      window.setClientSubMode = function () {
        var r = _origSetClientSub.apply(this, arguments);
        updateRemoteModeGate();
        renderStorefront();
        return r;
      };
    }

    // B. Ocultar mesa solo cuando ya está elegida; mostrarla si aún no elige mesa
    var _origSyncOrderModal = window.syncOrderModalFieldsForMode;
    if (typeof _origSyncOrderModal === 'function') {
      window.syncOrderModalFieldsForMode = function () {
        var r = _origSyncOrderModal.apply(this, arguments);
        if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in') {
          var blockTable = document.getElementById('modal-block-table');
          var tblInput = document.getElementById('table-input');
          var confirmedTbl = typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '';
          var kickerEl = document.getElementById('order-modal-kicker');
          var titleEl = document.getElementById('order-modal-title');
          var subEl = document.getElementById('order-modal-sub');
          var guestEl = document.getElementById('guest-name-input');
          var hasSaved = guestEl && guestEl.value.trim().length > 0;

          if (confirmedTbl) {
            if (tblInput) tblInput.value = confirmedTbl;
            if (blockTable) blockTable.classList.add('hidden');
            if (kickerEl) kickerEl.textContent = 'TU PEDIDO · ' + confirmedTbl.toUpperCase();
            if (titleEl) titleEl.textContent = hasSaved ? 'Confirma tu pedido' : '¿Cuál es tu @username?';
          } else {
            if (blockTable) blockTable.classList.remove('hidden');
            if (kickerEl) kickerEl.textContent = 'TU PEDIDO EN MESA';
            if (titleEl) titleEl.textContent = '¿Tu mesa y tu @username?';
          }
          if (subEl) subEl.textContent = 'Identificamos tus platillos automáticamente y pagas al final.';
        }
        validateGuestHandleInModal();
        return r;
      };
    }

    // C. Validar mesa, @username único, presupuesto familiar y aprobación previa en submitOrder
    var _origSubmitOrder = window.submitOrder;
    if (typeof _origSubmitOrder === 'function') {
      window.submitOrder = function () {
        if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in') {
          var tblInput = document.getElementById('table-input');
          var resolvedTbl = (typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '') ||
            (tblInput ? normalizeUnifiedTableLabel(tblInput.value) : '');
          if (!resolvedTbl) {
            if (typeof showToast === 'function') showToast('Escribe tu número de mesa para enviar a cocina');
            if (tblInput) tblInput.focus();
            return false;
          }
          if (tblInput) tblInput.value = resolvedTbl;
          if (typeof window.setUnifiedSeatedTable === 'function') {
            window.setUnifiedSeatedTable(resolvedTbl, { silent: true });
          }

          var check = validateGuestHandleInModal();
          var guestInput = document.getElementById('guest-name-input');
          if (!check.handle) {
            if (typeof showToast === 'function') showToast('Escribe tu @username para identificar tu orden');
            if (guestInput) guestInput.focus();
            return false;
          }
          if (check.conflict) {
            if (typeof showToast === 'function') showToast('Ese @username ya existe en esta mesa · elige otro');
            if (guestInput) guestInput.focus();
            return false;
          }
          if (guestInput) guestInput.value = check.handle;

          var tbl = resolvedTbl;
          registerDeviceHandleInTable(tbl, check.handle);

          var session = getTableSession(tbl);
          var fam = session.family;
          var isHost = isFamilyHostDevice(session);

          if (!identityPreselectOnly && fam.enabled && !isHost && typeof cartItems !== 'undefined' && cartItems.length > 0) {
            var cartSum = typeof getCartTotal === 'function' ? getCartTotal() : 0;
            var stats = getFamilySpendStats(tbl, session);
            var limit = Number(fam.budgetLimit) || 0;
            var exceeds = (fam.budgetType === 'per_person' && (stats.mySpent + cartSum) > limit) ||
                          (fam.budgetType === 'table_total' && (stats.tableSpent + cartSum) > limit);

            if (exceeds && !fam.requireApproval) {
              if (typeof showToast === 'function') showToast('Excedes el presupuesto familiar (' + fmtMoney(limit) + ')');
              return false;
            }

            if (fam.requireApproval) {
              var itemsText = cartItems.map(function (it) { return it.qty + '× ' + it.name; }).join(', ');
              var draft = {
                tenantId: typeof tenantId !== 'undefined' ? tenantId : 'escandon',
                fulfillmentMode: 'dine_in',
                table: tbl,
                guestName: check.handle,
                deviceId: typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '',
                foodSubtotal: cartSum,
                total: cartSum,
                items: cartItems.map(function (it, idx) {
                  return {
                    id: idx + 1,
                    key: it.key || '',
                    dishId: it.dishId || '',
                    category: it.category || it.station || '',
                    station: it.station || '',
                    name: it.name,
                    emoji: '',
                    price: it.price,
                    qty: it.qty,
                    option: it.option || '',
                    course: it.course || 'all',
                    note: it.note || '',
                    extras: Array.isArray(it.extras) ? it.extras : [],
                    removed: Array.isArray(it.removed) ? it.removed : [],
                    guestName: check.handle
                  };
                })
              };
              session.family.pendingApprovals.unshift({
                id: 'fap_' + Date.now() + Math.floor(Math.random() * 99),
                handle: check.handle,
                deviceId: typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '',
                total: cartSum,
                itemsSummary: itemsText,
                exceedsBudget: exceeds,
                draftOrder: draft,
                status: 'pending',
                createdAt: Date.now()
              });
              if (typeof currentGuestName !== 'undefined') currentGuestName = check.handle;
              saveTableSession(tbl, session);
              cartItems = [];
              if (typeof closeOrderModal === 'function') closeOrderModal();
              if (typeof renderCart === 'function') renderCart();
              renderFamilyHostModeUI();
              if (typeof showToast === 'function') showToast('Enviado al anfitrión para aprobación');
              return true;
            }
          }
        }
        return _origSubmitOrder.apply(this, arguments);
      };
    }

    // D. Filtrado del menú por reglas del Anfitrión Familiar (ocultar categorías/platillos)
    var _origGetFiltered = window.getFilteredPinchItems;
    if (typeof _origGetFiltered === 'function') {
      window.getFilteredPinchItems = function () {
        var list = _origGetFiltered.apply(this, arguments);
        if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode !== 'dine_in') return list;
        var session = getTableSession(getActiveTableName());
        if (!session.family.enabled || isFamilyHostDevice(session)) return list;
        return list.filter(function (d) {
          return !session.family.hiddenCategories.includes(d.category) && !session.family.hiddenDishIds.includes(d.id);
        });
      };
    }

    var _origRenderTabs = window.renderPinchCategoryTabs;
    if (typeof _origRenderTabs === 'function') {
      window.renderPinchCategoryTabs = function () {
        var r = _origRenderTabs.apply(this, arguments);
        if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in') {
          var session = getTableSession(getActiveTableName());
          if (session.family.enabled && !isFamilyHostDevice(session)) {
            document.querySelectorAll('#pinch-cat-tabs .pinch-cat-tab').forEach(function (btn) {
              var catId = btn.getAttribute('data-cat');
              if (session.family.hiddenCategories.includes(catId)) {
                btn.style.display = 'none';
              }
            });
          }
        }
        return r;
      };
    }

    // E. Ocultar categorías restringidas también en el cajón de categorías (☰)
    var _origOpenCatSheet = window.openPinchCategorySheet;
    if (typeof _origOpenCatSheet === 'function') {
      window.openPinchCategorySheet = function () {
        var r = _origOpenCatSheet.apply(this, arguments);
        if (typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'dine_in') {
          var session = getTableSession(getActiveTableName());
          if (session.family.enabled && !isFamilyHostDevice(session)) {
            document.querySelectorAll('#pinch-cat-sheet-list .pinch-cat-sheet-row').forEach(function (btn) {
              var attr = btn.getAttribute('onclick') || '';
              var hiddenHit = session.family.hiddenCategories.some(function (catId) {
                return attr.indexOf("'" + catId + "'") !== -1;
              });
              if (hiddenHit) btn.style.display = 'none';
            });
          }
        }
        return r;
      };
    }

    // F. Centro de Pagos en renderClientTracker
    var _origRenderTracker = window.renderClientTracker;
    if (typeof _origRenderTracker === 'function') {
      window.renderClientTracker = function () {
        var r = _origRenderTracker.apply(this, arguments);
        renderClientSettlementHub();
        return r;
      };
    }

    // Listener instantáneo para validación de @username al escribir
    var guestEl = document.getElementById('guest-name-input');
    if (guestEl) {
      guestEl.addEventListener('input', validateGuestHandleInModal);
    }
  }

  function onSyncUpdate(tableKey, fromRemote) {
    renderStorefront();
    renderFamilyHostModeUI();
    var groupModal = document.getElementById('group-hub-modal');
    if (groupModal && groupModal.classList.contains('open')) {
      renderGroupHubModal();
    }
    if (typeof renderClientTracker === 'function' && typeof clientMode !== 'undefined' && clientMode === 'tracker') {
      renderClientTracker();
    }
    var session = getTableSession(getActiveTableName());
    var pendingCount = session.family.pendingApprovals.filter(function (r) { return r && r.status === 'pending'; }).length;
    if (fromRemote && isFamilyHostDevice(session) && pendingCount > lastKnownPendingCount) {
      if (typeof showCustomPushBanner === 'function') {
        showCustomPushBanner({
          ledClass: 'led-pending',
          kicker: 'SOLICITUD FAMILIAR',
          message: 'Un integrante quiere enviar un pedido · Toca Group → Modo Familia para aprobar'
        });
      }
    }
    lastKnownPendingCount = pendingCount;
  }

  window.CrowedClientUX = {
    setMode: setSettlementMode,
    setGroupSubMode: setSettlementGroupSubMode,
    toggleDiner: toggleSettlementDiner,
    setTip: setSettlementTip,
    adjustEqualPeople: adjustSettlementEqualPeople,
    setHostPct: setSettlementHostPct,
    onHostInput: onSettlementHostInput,
    adjustRestPeople: adjustSettlementRestPeople,
    payNow: payNowFromHub,
    requestPhysicalBill: requestPhysicalBillFromHub,
    getActivePromo: getActivePromo,
    getPromoDiscount: getPromoDiscount,
    renderStorefront: renderStorefront,
    openGroupHub: window.openClientGroupHubModal,
    onSyncUpdate: onSyncUpdate
  };

  function boot() {
    installHooks();
    updateRemoteModeGate();
    renderStorefront();
    renderFamilyHostModeUI();
    renderClientSettlementHub();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
