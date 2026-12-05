(function () {
  'use strict';

  var ICONS = {
    idle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    toast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    spei: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18"/><path d="M5 10v8"/><path d="M9 10v8"/><path d="M15 10v8"/><path d="M19 10v8"/><path d="M2 18h20"/><path d="M12 3 3 7h18l-9-4Z"/></svg>',
    bill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h16v18l-3-2-2.5 2-2.5-2-2.5 2L7 19l-3 2V3Z"/><path d="M9 8h6"/><path d="M9 12h6"/></svg>',
    waiter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    critical: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    stock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    reservation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>'
  };

  var state = {
    anchor: null,
    shell: null,
    compactRow: null,
    expandInner: null,
    isExpanded: false,
    isPinned: false,
    hoverOpenTimer: null,
    hoverCloseTimer: null,
    toastTimer: null,
    toastData: null,
    lastSignature: '',
    seenIds: new Set(),
    initializedSeen: false,
    pollInterval: null,
    hooksInstalled: false
  };

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function padNum(n) {
    return String(n == null ? 0 : n).padStart(3, '0');
  }

  function fmtPrice(v) {
    if (typeof window.formatMenuPrice === 'function') {
      return window.formatMenuPrice(v);
    }
    var num = Number(v) || 0;
    return '$' + num.toFixed(num % 1 === 0 ? 0 : 2);
  }

  function fmtLocalTime(ts) {
    if (typeof window.localTimeLabel === 'function') {
      return window.localTimeLabel(ts);
    }
    try {
      return new Date(ts || Date.now()).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function collectUrgentItems() {
    var items = [];
    var now = Date.now();
    var ordList = (typeof orders !== 'undefined' && Array.isArray(orders)) ? orders : [];
    var callsList = (typeof serviceCalls !== 'undefined' && Array.isArray(serviceCalls)) ? serviceCalls : [];
    var invList = (typeof inventoryItems !== 'undefined' && Array.isArray(inventoryItems)) ? inventoryItems : [];
    var resList = (typeof proReservations !== 'undefined' && Array.isArray(proReservations)) ? proReservations : [];

    // 1. Pagos SPEI pendientes de validación
    for (var i = 0; i < ordList.length; i++) {
      var o = ordList[i];
      if (!o) continue;
      if (o.paymentStatus === 'spei_pending' && !o.paid) {
        items.push({
          id: 'spei:' + o.id,
          priority: 100,
          tone: 'spei',
          title: 'SPEI por validar · #' + padNum(o.num),
          sub: (o.speiRef || o.table || 'Pedido') + ' · ' + fmtPrice(o.total),
          actionLabel: '✓ Validar',
          actionType: 'spei',
          targetId: o.id
        });
      }
    }

    // 2. Llamados de mesa (Cuenta y Mesero)
    for (var j = 0; j < callsList.length; j++) {
      var c = callsList[j];
      if (!c) continue;
      var isBill = c.type === 'bill';
      if (isBill) {
        var who = c.guestName ? c.table + ' (' + c.guestName + ')' : (c.table || 'Mesa');
        var billSub = c.total ? ('Monto: $' + c.total) : ('Orden #' + padNum(c.orderNum || 0));
        var tLbl = fmtLocalTime(c.createdAt || now);
        items.push({
          id: 'call:' + c.id,
          priority: 95,
          tone: 'bill',
          title: who + ' · Pide cuenta',
          sub: tLbl ? (billSub + ' · ' + tLbl) : billSub,
          actionLabel: '✓ Atendido',
          actionType: 'service',
          targetId: c.id
        });
      } else {
        var waiterSub = c.orderNum ? ('Orden #' + padNum(c.orderNum)) : 'Atención en mesa';
        var wtLbl = fmtLocalTime(c.createdAt || now);
        items.push({
          id: 'call:' + c.id,
          priority: 90,
          tone: 'waiter',
          title: (c.table || 'Mesa') + ' · Llama al mesero',
          sub: wtLbl ? (waiterSub + ' · ' + wtLbl) : waiterSub,
          actionLabel: '✓ Atendido',
          actionType: 'service',
          targetId: c.id
        });
      }
    }

    // 3. Comandas con retraso (>= 15 min)
    for (var k = 0; k < ordList.length; k++) {
      var ord = ordList[k];
      if (!ord) continue;
      if (ord.status !== 'ready' && ord.status !== 'delivered' && ord.createdAt) {
        var elapsedMin = Math.floor((now - ord.createdAt) / 60000);
        if (elapsedMin >= 15) {
          var prodCount = Array.isArray(ord.items) ? ord.items.length : 0;
          items.push({
            id: 'delay:' + ord.id,
            priority: 85,
            tone: 'critical',
            title: 'Retraso · Orden #' + padNum(ord.num) + ' (' + (ord.table || 'Salon') + ')',
            sub: elapsedMin + ' min en cocina · ' + prodCount + ' prod.',
            actionLabel: 'Ver orden',
            actionType: 'order',
            targetId: ord.id
          });
        }
      }
    }

    // 4. Insumos críticos / agotados / caducados (máx 3 más críticos)
    if (typeof window.getInventoryItemHealth === 'function' && invList.length > 0) {
      var stockAlerts = [];
      for (var m = 0; m < invList.length; m++) {
        var inv = invList[m];
        if (!inv) continue;
        var h = window.getInventoryItemHealth(inv);
        var isExpired = h && h.expiry && h.expiry.status === 'expired';
        var isOut = h && h.status === 'out';
        var isLow = h && h.status === 'low';
        if (isOut || isExpired || isLow) {
          var labelState = isOut ? 'agotado' : (isExpired ? 'caducado' : 'bajo');
          stockAlerts.push({
            id: 'stock:' + inv.id,
            priority: (isOut || isExpired) ? 75 : 60,
            tone: (isOut || isExpired) ? 'critical' : 'stock',
            title: 'Insumo ' + labelState + ': ' + (inv.name || 'Producto'),
            sub: 'Stock: ' + (inv.stock || 0) + (inv.unit ? ' ' + inv.unit : '') + ' (mín. ' + (inv.minStock || 0) + ')',
            actionLabel: 'Insumos',
            actionType: 'stock',
            targetId: inv.id
          });
        }
      }
      stockAlerts.sort(function (a, b) { return b.priority - a.priority; });
      for (var sIdx = 0; sIdx < Math.min(3, stockAlerts.length); sIdx++) {
        items.push(stockAlerts[sIdx]);
      }
    }

    // 5. Reservas confirmadas activas (máx 3)
    var resAdded = 0;
    for (var rIdx = 0; rIdx < resList.length && resAdded < 3; rIdx++) {
      var res = resList[rIdx];
      if (!res || res.status !== 'confirmed') continue;
      resAdded++;
      var where = res.assignedTable || res.zone || 'Salón';
      var pre = res.preorderPaid ? ' · Pre-orden pagada' : '';
      items.push({
        id: 'res:' + res.id,
        priority: 55,
        tone: 'reservation',
        title: 'Reserva · ' + (res.guestName || 'Cliente') + ' (' + (res.seats || 2) + ' pers.)',
        sub: (res.time || 'Hoy') + ' · ' + where + pre,
        actionLabel: 'Ver Salón',
        actionType: 'reservation',
        targetId: res.id
      });
    }

    items.sort(function (a, b) { return b.priority - a.priority; });
    return items;
  }

  function applyToneClasses(tone, modeClass) {
    if (!state.shell) return;
    var tones = ['di-tone-idle', 'di-tone-critical', 'di-tone-spei', 'di-tone-bill', 'di-tone-waiter', 'di-tone-stock', 'di-tone-reservation'];
    var modes = ['di-state-idle', 'di-state-alert', 'di-state-toast'];
    for (var i = 0; i < tones.length; i++) state.shell.classList.remove(tones[i]);
    for (var j = 0; j < modes.length; j++) state.shell.classList.remove(modes[j]);
    state.shell.classList.add('di-tone-' + (tone || 'idle'));
    state.shell.classList.add(modeClass || 'di-state-idle');
  }

  function triggerBounce() {
    if (!state.shell) return;
    state.shell.classList.remove('di-bounce-in');
    void state.shell.offsetWidth;
    state.shell.classList.add('di-bounce-in');
  }

  function renderIdleExpandedBody() {
    var activeOrders = (typeof orders !== 'undefined' && Array.isArray(orders)) ? orders.length : 0;
    var invList = (typeof inventoryItems !== 'undefined' && Array.isArray(inventoryItems)) ? inventoryItems : [];
    var healthyPct = 100;
    if (invList.length > 0 && typeof window.getInventoryItemHealth === 'function') {
      var okCount = 0;
      for (var i = 0; i < invList.length; i++) {
        var h = window.getInventoryItemHealth(invList[i]);
        if (!h.needsRestock && !h.needsExpiryAction) okCount++;
      }
      healthyPct = Math.round((okCount / invList.length) * 100);
    }

    return [
      '<div class="di-panel-body">',
      '  <div class="di-panel-head">',
      '    <span>Centro de Control · Todo en orden</span>',
      '    <span>Sin alertas urgentes</span>',
      '  </div>',
      '  <div class="di-idle-kpis">',
      '    <div class="di-idle-kpi"><strong>' + padNum(activeOrders).replace(/^0(?=\d{2})/, '') + '</strong><span>Órdenes activas</span></div>',
      '    <div class="di-idle-kpi"><strong>' + healthyPct + '%</strong><span>Insumos óptimos</span></div>',
      '    <div class="di-idle-kpi"><strong>En vivo</strong><span>Sincronización</span></div>',
      '  </div>',
      '  <div class="di-idle-actions">',
      '    <button type="button" class="di-idle-cta" data-di-nav="board">Abrir Tablero</button>',
      '    <button type="button" class="di-idle-cta" data-di-nav="floor">Ver Salón</button>',
      '  </div>',
      '</div>'
    ].join('');
  }

  function renderAlertListBody(items) {
    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var icon = ICONS[it.tone] || ICONS.waiter;
      rows.push(
        '<div class="di-item">' +
          '<span class="di-orb tone-' + esc(it.tone) + '">' + icon + '</span>' +
          '<div class="di-item-texts">' +
            '<span class="di-item-title">' + esc(it.title) + '</span>' +
            '<span class="di-item-sub">' + esc(it.sub) + '</span>' +
          '</div>' +
          '<button type="button" class="di-action-btn tone-' + esc(it.tone) + '" data-di-action="' + esc(it.actionType) + '" data-di-target="' + esc(it.targetId) + '">' + esc(it.actionLabel) + '</button>' +
        '</div>'
      );
    }

    return [
      '<div class="di-panel-body">',
      '  <div class="di-panel-head">',
      '    <span>Notificaciones urgentes</span>',
      '    <span>' + items.length + (items.length === 1 ? ' pendiente' : ' pendientes') + '</span>',
      '  </div>',
      '  <div class="di-list">' + rows.join('') + '</div>',
      '</div>'
    ].join('');
  }

  function render(forceUpdate) {
    if (!state.shell || !state.compactRow || !state.expandInner) return;

    var items = collectUrgentItems();
    var bellBtn = document.getElementById('btn-dineos-alerts');
    if (bellBtn) {
      bellBtn.classList.toggle('has-urgent', items.length > 0);
    }

    // Si hay toast flash activo
    if (state.toastData) {
      var toastSig = 'toast:' + state.toastData.title + '|' + state.toastData.sub;
      if (forceUpdate || state.lastSignature !== toastSig) {
        state.lastSignature = toastSig;
        applyToneClasses(state.toastData.tone || 'spei', 'di-state-toast');
        state.compactRow.innerHTML =
          '<span class="di-orb tone-' + esc(state.toastData.tone || 'spei') + '">' + ICONS.toast + '</span>' +
          '<div class="di-compact-texts">' +
            '<span class="di-compact-title">' + esc(state.toastData.title) + '</span>' +
            '<span class="di-compact-sub">' + esc(state.toastData.sub || '') + '</span>' +
          '</div>' +
          '<span class="di-compact-right"><span class="di-count-pill">OK</span></span>';
        triggerBounce();
      }
      return;
    }

    var sig = items.map(function (it) { return it.id + ':' + it.sub; }).join('|') + '::exp=' + (state.isExpanded ? '1' : '0');
    if (!forceUpdate && state.lastSignature === sig) return;
    state.lastSignature = sig;

    var hasNewArrival = false;
    var currentIds = new Set();
    for (var idx = 0; idx < items.length; idx++) {
      currentIds.add(items[idx].id);
      if (state.initializedSeen && !state.seenIds.has(items[idx].id)) {
        hasNewArrival = true;
      }
    }
    state.seenIds = currentIds;
    if (!state.initializedSeen) state.initializedSeen = true;

    if (items.length === 0) {
      applyToneClasses('idle', 'di-state-idle');
      state.compactRow.innerHTML =
        '<span class="di-orb tone-idle">' + ICONS.idle + '</span>' +
        '<div class="di-compact-texts">' +
          '<span class="di-compact-title">Todo en orden</span>' +
          '<span class="di-compact-sub">Crowed · En vivo</span>' +
        '</div>' +
        '<span class="di-compact-right">' +
          (state.isExpanded ? '<button type="button" class="di-close-btn" data-di-close="1" aria-label="Cerrar">✕</button>' : '') +
        '</span>';
      state.expandInner.innerHTML = renderIdleExpandedBody();
    } else {
      var top = items[0];
      var extraCount = items.length - 1;
      applyToneClasses(top.tone, 'di-state-alert');
      state.compactRow.innerHTML =
        '<span class="di-orb tone-' + esc(top.tone) + ' is-pulsing">' + (ICONS[top.tone] || ICONS.waiter) + '</span>' +
        '<div class="di-compact-texts">' +
          '<span class="di-compact-title">' + esc(top.title) + '</span>' +
          '<span class="di-compact-sub">' + esc(top.sub) + '</span>' +
        '</div>' +
        '<span class="di-compact-right">' +
          '<span class="di-wave tone-' + esc(top.tone) + '" aria-hidden="true"><i></i><i></i><i></i></span>' +
          (extraCount > 0 ? '<span class="di-count-pill">+' + extraCount + '</span>' : '') +
          (state.isExpanded ? '<button type="button" class="di-close-btn" data-di-close="1" aria-label="Cerrar">✕</button>' : '') +
        '</span>';
      state.expandInner.innerHTML = renderAlertListBody(items);
      if (hasNewArrival) {
        triggerBounce();
      }
    }
  }

  function setExpanded(nextVal, pin) {
    if (!state.shell) return;
    if (typeof pin === 'boolean') state.isPinned = pin;
    var next = !!nextVal;
    if (state.isExpanded === next) return;
    state.isExpanded = next;
    state.shell.classList.toggle('di-expanded', next);
    render(true);
  }

  function toggle(forceState) {
    var next = typeof forceState === 'boolean' ? forceState : !state.isExpanded;
    setExpanded(next, next);
  }

  function refresh() {
    render(false);
  }

  function notify(opts) {
    if (!opts) return;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastData = {
      tone: opts.tone || 'spei',
      title: opts.title || 'Listo',
      sub: opts.sub || ''
    };
    state.lastSignature = '';
    render(true);
    var ms = Number(opts.duration) > 0 ? Number(opts.duration) : 2200;
    state.toastTimer = setTimeout(function () {
      state.toastData = null;
      state.lastSignature = '';
      render(true);
    }, ms);
  }

  function handleActionClick(actionType, targetRaw) {
    var numId = Number(targetRaw);
    if (actionType === 'service') {
      if (typeof window.resolveServiceCall === 'function') {
        window.resolveServiceCall(isNaN(numId) ? targetRaw : numId);
      }
      notify({ tone: 'spei', title: 'Aviso atendido', sub: 'Mesa notificada' });
      return;
    }
    if (actionType === 'spei') {
      if (typeof window.verifySpeiOrderPayment === 'function') {
        window.verifySpeiOrderPayment(isNaN(numId) ? targetRaw : numId);
      }
      notify({ tone: 'spei', title: 'Depósito SPEI validado', sub: 'Pago confirmado en caja' });
      return;
    }
    if (actionType === 'order') {
      setExpanded(false, false);
      if (typeof window.openKDSKanbanBoard === 'function') window.openKDSKanbanBoard();
      return;
    }
    if (actionType === 'stock') {
      setExpanded(false, false);
      if (typeof window.setKDSSubView === 'function') window.setKDSSubView('stock');
      if (typeof window.setInventoryFilter === 'function') window.setInventoryFilter('restock');
      return;
    }
    if (actionType === 'reservation') {
      setExpanded(false, false);
      if (typeof window.setKDSSubView === 'function') window.setKDSSubView('floor');
    }
  }

  function bindEvents() {
    if (!state.shell) return;

    state.shell.addEventListener('mouseenter', function () {
      if (state.hoverCloseTimer) {
        clearTimeout(state.hoverCloseTimer);
        state.hoverCloseTimer = null;
      }
      if (!state.isPinned && !state.isExpanded) {
        state.hoverOpenTimer = setTimeout(function () {
          setExpanded(true);
        }, 170);
      }
    });

    state.shell.addEventListener('mouseleave', function () {
      if (state.hoverOpenTimer) {
        clearTimeout(state.hoverOpenTimer);
        state.hoverOpenTimer = null;
      }
      if (!state.isPinned && state.isExpanded) {
        state.hoverCloseTimer = setTimeout(function () {
          setExpanded(false);
        }, 320);
      }
    });

    state.shell.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-di-close]');
      if (closeBtn) {
        e.stopPropagation();
        setExpanded(false, false);
        return;
      }

      var actionBtn = e.target.closest('.di-action-btn');
      if (actionBtn) {
        e.stopPropagation();
        handleActionClick(actionBtn.getAttribute('data-di-action'), actionBtn.getAttribute('data-di-target'));
        return;
      }

      var navBtn = e.target.closest('[data-di-nav]');
      if (navBtn) {
        e.stopPropagation();
        var navTarget = navBtn.getAttribute('data-di-nav');
        setExpanded(false, false);
        if (navTarget === 'board' && typeof window.openKDSKanbanBoard === 'function') {
          window.openKDSKanbanBoard();
        } else if (navTarget === 'floor' && typeof window.setKDSSubView === 'function') {
          window.setKDSSubView('floor');
        }
        return;
      }

      if (e.target.closest('.di-compact-row')) {
        toggle();
      }
    });

    state.shell.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target === state.shell) {
          e.preventDefault();
          toggle();
        }
      } else if (e.key === 'Escape' && state.isExpanded) {
        setExpanded(false, false);
      }
    });

    document.addEventListener('click', function (e) {
      if (!state.isExpanded) return;
      if (state.shell.contains(e.target)) return;
      var bellBtn = document.getElementById('btn-dineos-alerts');
      if (bellBtn && bellBtn.contains(e.target)) return;
      setExpanded(false, false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.isExpanded) {
        setExpanded(false, false);
      }
    });
  }

  function installHooks() {
    if (state.hooksInstalled) return;
    state.hooksInstalled = true;

    var hookNames = [
      'renderKDSServiceAlerts',
      'renderKDS',
      'renderInventoryDashboard',
      'verifySpeiOrderPayment',
      'resolveServiceCall'
    ];

    for (var i = 0; i < hookNames.length; i++) {
      (function (fnName) {
        var orig = window[fnName];
        if (typeof orig === 'function') {
          window[fnName] = function () {
            var res = orig.apply(this, arguments);
            refresh();
            return res;
          };
        }
      })(hookNames[i]);
    }

    window.scrollToKitchenAlerts = function () {
      toggle(true);
      triggerBounce();
    };
  }

  function init() {
    state.anchor = document.getElementById('kds-dynamic-island-anchor');
    state.shell = document.getElementById('kds-dynamic-island');
    state.compactRow = document.getElementById('di-compact-row');
    state.expandInner = document.getElementById('di-expand-inner');
    if (!state.shell || !state.compactRow || !state.expandInner) return;

    bindEvents();
    installHooks();
    render(true);

    if (state.pollInterval) clearInterval(state.pollInterval);
    state.pollInterval = setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      var unlocked = document.getElementById('kds-unlocked-content');
      if (unlocked && unlocked.classList.contains('hidden')) return;
      refresh();
    }, 5000);
  }

  window.CrowedDynamicIsland = {
    refresh: refresh,
    toggle: toggle,
    notify: notify
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
