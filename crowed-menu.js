(function () {
  'use strict';

  var CM_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2H4z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="13" y2="15"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8l-2 10z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6"/><circle cx="17" cy="12" r="1"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  function loadMenuStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveMenuStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  var menuState = {
    panel: 'home', // 'home' | subpanel id
    wallet: [],
    splits: [],
    allergies: ['Sin nueces', 'Mariscos', 'Lácteos', 'Gluten'],
    selectedAllergies: [],
    diet: 'Omnívoro',
    spice: 'Medio',
    paymentMethod: 'apple_pay',
    addresses: loadMenuStorage('crowed_saved_addresses_v1', []),
    selectedAddressId: '',
    notifs: {
      orderStatus: true,
      resReminders: true,
      promos: true,
      passportStamps: true
    },
    lang: 'Español (MX)',
    currency: 'MXN ($)',
    themeMode: 'Claro Editorial',
    largeText: false,
    supportCategory: 'Pedido incompleto'
  };

  var isDrawerOpen = false;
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

  function getMenuRestaurantName() {
    if (typeof getActiveTenantProfile === 'function') {
      var p = getActiveTenantProfile();
      if (p && p.name) return p.name;
    }
    return 'Escandon';
  }

  function getActiveTracked() {
    if (typeof activeTrackedOrderId !== 'undefined' && activeTrackedOrderId && typeof findTrackedOrderRecord === 'function') {
      var rec = findTrackedOrderRecord(activeTrackedOrderId);
      if (rec && rec.order) return rec.order;
    }
    return null;
  }

  function syncMenuOrderDot() {
    var dot = document.getElementById('client-menu-order-dot');
    if (!dot) return;
    var activeOrd = getActiveTracked();
    dot.classList.toggle('hidden', !activeOrd);
  }

  function rowHTML(iconKey, title, sub, panelId, badgeTxt) {
    return (
      '<button type="button" class="amd-row" onclick="openAppMenuPanel(\'' + esc(panelId) + '\')">' +
        '<span class="amd-row-ico">' + CM_SVG[iconKey] + '</span>' +
        '<span class="amd-row-copy">' +
          '<strong>' + esc(title) + '</strong>' +
          (sub ? '<span>' + esc(sub) + '</span>' : '') +
        '</span>' +
        (badgeTxt ? '<span class="amd-row-badge">' + esc(badgeTxt) + '</span>' : '') +
        '<span class="amd-row-chev" aria-hidden="true">' + CM_SVG.chev + '</span>' +
      '</button>'
    );
  }

  function renderHomeView() {
    var restName = getMenuRestaurantName();
    var activeOrd = getActiveTracked();
    var resCount = (typeof proReservations !== 'undefined' && Array.isArray(proReservations))
      ? proReservations.filter(function (r) { return r && r.status === 'confirmed'; }).length
      : 0;
    var unpaidSplits = menuState.splits.filter(function (s) { return !s.settled; }).length;
    var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;

    var profileStripHtml = authProf
      ? '<div class="amd-profile-strip" onclick="closeAppMenuDrawer();if(typeof openClientProfileDemo===\'function\')openClientProfileDemo();">' +
          '<div class="amd-ps-av"><img src="' + esc(authProf.photoURL || 'assets/crowed-logo.png?v=20261124v46') + '" alt="' + esc(authProf.username) + '" /></div>' +
          '<div class="amd-ps-copy"><strong>' + esc(authProf.displayName) + ' · ' + esc(authProf.username) + '</strong><span>Cuenta activa · Passport ' + esc(authProf.passportCode) + '</span></div>' +
          '<span class="amd-row-chev" aria-hidden="true">' + CM_SVG.chev + '</span>' +
        '</div>'
      : '<div class="amd-profile-strip is-cta" onclick="closeAppMenuDrawer();if(window.CrowedAuth){CrowedAuth.openModal(\'login\');}else if(typeof openClientProfileDemo===\'function\'){openClientProfileDemo();}">' +
          '<div class="amd-ps-av"><img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" /></div>' +
          '<div class="amd-ps-copy"><strong>Iniciar sesión o crear cuenta</strong><span>Guarda tus puntos, pedidos y Crowed Passport con Google o correo</span></div>' +
          '<span class="amd-row-chev" aria-hidden="true">' + CM_SVG.chev + '</span>' +
        '</div>';

    return (
      profileStripHtml +

      (authProf
        ? '<div class="amd-auth-quick-bar">' +
            '<button type="button" class="amd-btn-ghost" onclick="closeAppMenuDrawer();if(window.CrowedAuth)CrowedAuth.openModal(\'edit\');">Editar perfil</button>' +
            '<button type="button" class="amd-btn-ghost is-danger" onclick="if(window.CrowedAuth)CrowedAuth.signOut();">Cerrar sesión</button>' +
          '</div>'
        : '') +

      (activeOrd
        ? '<button type="button" class="amd-live-order-card" onclick="closeAppMenuDrawer();if(typeof openActiveTracker===\'function\')openActiveTracker();">' +
            '<span class="amd-live-dot"></span>' +
            '<div><strong>Orden activa #' + esc(activeOrd.num || '---') + '</strong><span>Toca para ver seguimiento en vivo y pagar</span></div>' +
            '<span class="amd-live-cta">Ver →</span>' +
          '</button>'
        : '') +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">MI ACTIVIDAD</span>' +
        rowHTML('bag', 'Mi orden actual', activeOrd ? ('Orden #' + (activeOrd.num || '') + ' en curso') : 'Sin orden activa ahora', 'active_order', activeOrd ? 'En vivo' : '') +
        rowHTML('clock', 'Historial de pedidos', 'Repite tus órdenes anteriores con un toque', 'order_history', '') +
        rowHTML('calendar', 'Mis reservaciones', resCount > 0 ? (resCount + ' próxima(s) confirmada(s)') : 'Consulta o agenda tu próxima mesa', 'reservations', resCount > 0 ? String(resCount) : '') +
        rowHTML('receipt', 'Facturas y recibos (CFDI)', 'Datos fiscales y descarga de comprobantes', 'invoices', '') +
      '</div>' +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">LEALTAD Y RECOMPENSAS</span>' +
        rowHTML('crown', 'Monedero de lealtad', 'Tus restaurantes visitados y progreso', 'loyalty_wallet', '') +
        rowHTML('tag', 'Cupones y promociones', 'Beneficios y promociones de tus restaurantes', 'coupons', '') +
        rowHTML('gift', 'Tarjetas de regalo y saldo', 'Saldo actual $0.00 MXN · Canjear código', 'gift_cards', '') +
        rowHTML('share', 'Referidos', 'Invita amigos cuando quieras compartir tu código', 'referrals', '') +
      '</div>' +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">SOCIAL</span>' +
        rowHTML('users', 'Mis grupos y amigos', 'Comensales frecuentes con @username', 'friends', '') +
        rowHTML('wallet', 'Cuentas divididas pendientes', 'Te debo / me deben de mesas pasadas', 'pending_splits', unpaidSplits > 0 ? String(unpaidSplits) : '') +
      '</div>' +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">PREFERENCIAS</span>' +
        rowHTML('utensils', 'Perfil gustativo', menuState.diet + ' · Picante ' + menuState.spice, 'taste_prefs', '') +
        rowHTML('card', 'Métodos de pago', 'Tarjetas, Apple Pay y transferencia SPEI', 'payments', '') +
        rowHTML('mapPin', 'Direcciones guardadas', 'Casa y oficina para pedidos a domicilio', 'addresses', '') +
        rowHTML('bell', 'Notificaciones', 'Pedidos, reservas, promos y sellos', 'notifications', '') +
        rowHTML('globe', 'Idioma, moneda y apariencia', menuState.lang + ' · ' + menuState.currency, 'appearance', '') +
      '</div>' +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">AYUDA Y CONFIANZA</span>' +
        rowHTML('help', 'Soporte y reportar problema', 'Ayuda rápida con órdenes o cobros', 'support', '') +
        rowHTML('shield', 'Privacidad y datos', 'Control LFPDPPP, descarga y borrado', 'privacy', '') +
        rowHTML('fileText', 'Términos, aviso y accesibilidad', 'Legal y lectura ampliada', 'legal', '') +
        rowHTML('info', 'Sobre Crowed', 'Versión 2.4 Preview · Software gastronómico', 'about', '') +
      '</div>' +

      '<div class="amd-sec-group">' +
        '<span class="amd-sec-title">PARA EL RESTAURANTE</span>' +
        '<button type="button" class="amd-row" onclick="closeAppMenuDrawer();if(typeof openHeaderInfoSheet===\'function\'){openHeaderInfoSheet(\'reviews\');if(typeof toggleHeaderReviewComposer===\'function\')toggleHeaderReviewComposer(true);}">' +
          '<span class="amd-row-ico">' + CM_SVG.star + '</span>' +
          '<span class="amd-row-copy"><strong>Calificar mi última visita</strong><span>Deja estrellas y comentario corto en ' + esc(restName) + '</span></span>' +
          '<span class="amd-row-chev" aria-hidden="true">' + CM_SVG.chev + '</span>' +
        '</button>' +
        rowHTML('msg', 'Sugerir mejoras', 'Envía comentarios directos al restaurante', 'feedback', '') +
      '</div>'
    );
  }

  function renderSubPanel(panelId) {
    var restName = getMenuRestaurantName();
    var backHdr = function (title, sub) {
      return (
        '<div class="amd-sub-head">' +
          '<h3>' + esc(title) + '</h3>' +
          (sub ? '<p>' + esc(sub) + '</p>' : '') +
        '</div>'
      );
    };

    if (panelId === 'active_order') {
      var ord = getActiveTracked();
      return backHdr('Mi orden actual', 'Seguimiento en vivo de tu pedido activo.') +
        (ord
          ? '<div class="amd-info-card"><strong>Orden #' + esc(ord.num) + ' · ' + esc(ord.table || 'Delivery / Pickup') + '</strong><span>Total: ' + (typeof formatMenuPrice === 'function' ? formatMenuPrice(ord.total || 0) : '$' + (ord.total || 0)) + '</span><button type="button" class="amd-btn-solid" onclick="closeAppMenuDrawer();if(typeof openActiveTracker===\'function\')openActiveTracker();">Abrir seguimiento en vivo →</button></div>'
          : '<div class="amd-info-card"><strong>No tienes una orden activa</strong><span>Explora el menú de ' + esc(restName) + ' para comenzar tu pedido.</span><button type="button" class="amd-btn-solid" onclick="closeAppMenuDrawer();">Explorar menú</button></div>');
    }

    if (panelId === 'order_history') {
      var histPool = [];
      if (typeof orders !== 'undefined' && Array.isArray(orders)) histPool = histPool.concat(orders);
      if (typeof completedOrders !== 'undefined' && Array.isArray(completedOrders)) histPool = histPool.concat(completedOrders);
      var myHistIds = (typeof myOrderIds !== 'undefined' && myOrderIds && typeof myOrderIds.has === 'function') ? myOrderIds : null;
      var myHist = histPool.filter(function (o) {
        return o && myHistIds && myHistIds.size > 0 && myHistIds.has(o.id);
      });
      return backHdr('Historial de pedidos', 'Repite cualquiera de tus órdenes anteriores.') +
        '<div class="amd-card-list">' +
          (myHist.length
            ? myHist.slice(0, 10).map(function (o) {
                var summary = Array.isArray(o.items)
                  ? o.items.map(function (it) { return (it.qty || 1) + '× ' + it.name; }).join(', ')
                  : '';
                var totalFmt = typeof formatMenuPrice === 'function' ? formatMenuPrice(o.total || 0) : '$' + Number(o.total || 0).toFixed(2);
                return '<div class="amd-info-card"><strong>' + esc(o.tenantName || restName) + ' · Orden #' + esc(o.num || '') + '</strong><span>' + esc(summary) + ' · ' + esc(totalFmt) + '</span></div>';
              }).join('')
            : '<div class="amd-info-card"><strong>Sin pedidos anteriores</strong><span>Tus órdenes completadas aparecerán aquí para repetirlas con un toque.</span></div>') +
        '</div>';
    }

    if (panelId === 'reservations') {
      var resList = (typeof proReservations !== 'undefined' && Array.isArray(proReservations)) ? proReservations : [];
      return backHdr('Mis reservaciones', 'Próximas mesas agendadas y pasadas.') +
        '<button type="button" class="amd-btn-solid" style="margin-bottom:10px;" onclick="closeAppMenuDrawer();if(typeof openReservationModal===\'function\')openReservationModal();">+ Nueva reservación</button>' +
        '<div class="amd-card-list">' +
          (resList.length === 0
            ? '<div class="amd-info-card"><strong>Sin reservas activas</strong><span>Usa "+ Nueva reservación" para apartar tu mesa por pasos.</span></div>'
            : resList.map(function (r) {
                return '<div class="amd-info-card"><strong>' + esc(r.guestName) + ' · ' + esc(r.folio || '') + '</strong><span>' + esc(r.date) + ' · ' + esc(r.time) + ' · ' + (r.seats || 4) + ' pers. · ' + esc(r.zone) + '</span>' +
                  (r.status === 'confirmed'
                    ? '<button type="button" class="amd-btn-ghost" onclick="if(typeof cancelReservationById===\'function\')cancelReservationById(\'' + esc(r.id) + '\');renderAppMenuDrawer();">Cancelar reservación</button>'
                    : '<span class="amd-muted-tag">Cancelada</span>') +
                '</div>';
              }).join('')) +
        '</div>';
    }

    if (panelId === 'invoices') {
      var cfdi = loadMenuStorage('crowed_cfdi_profile_v1', { rfc: '', businessName: '', cp: '' });
      return backHdr('Facturas y recibos (CFDI)', 'Guarda tus datos fiscales para facturación rápida en México.') +
        '<div class="amd-info-card">' +
          '<strong>Perfil fiscal</strong>' +
          '<span>' + (cfdi.rfc ? ('RFC: ' + esc(cfdi.rfc) + (cfdi.businessName ? ' · ' + esc(cfdi.businessName) : '') + (cfdi.cp ? ' · CP ' + esc(cfdi.cp) : '')) : 'Aún sin datos fiscales guardados.') + '</span>' +
          '<input class="amd-inp" id="amd-cfdi-rfc" type="text" placeholder="RFC (Ej: XAXX010101000)" value="' + esc(cfdi.rfc || '') + '" />' +
          '<input class="amd-inp" id="amd-cfdi-name" type="text" placeholder="Razón social" value="' + esc(cfdi.businessName || '') + '" />' +
          '<input class="amd-inp" id="amd-cfdi-cp" type="text" placeholder="Código Postal fiscal" value="' + esc(cfdi.cp || '') + '" />' +
          '<button type="button" class="amd-btn-solid" onclick="saveCrowedCfdiProfile()">Guardar datos fiscales</button>' +
        '</div>';
    }

    if (panelId === 'loyalty_wallet') {
      var visitsRaw = loadMenuStorage('crowed_verified_visits_v1', {});
      var visitedSlugs = Object.keys(visitsRaw || {}).filter(function (s) { return visitsRaw[s] && (visitsRaw[s].count || 0) > 0; });
      var activePts = (visitedSlugs.indexOf('escandon') !== -1 && typeof loyaltyProfile !== 'undefined' && loyaltyProfile) ? Number(loyaltyProfile.points || 0) : 0;
      var walletCards = visitedSlugs.map(function (slug) {
        var cnt = Number(visitsRaw[slug].count || 1);
        var pts = slug === 'escandon' ? activePts : cnt * 50;
        var goal = 500;
        var pct = Math.min(100, Math.round((pts / goal) * 100));
        return '<div class="amd-wallet-card">' +
          '<div class="amd-wc-top"><strong>' + esc(slug === 'escandon' ? restName : slug) + '</strong><span>' + cnt + (cnt === 1 ? ' visita' : ' visitas') + '</span></div>' +
          '<div class="amd-wc-pts"><strong>' + pts + ' / ' + goal + ' pts</strong><span>' + pct + '%</span></div>' +
          '<div class="amd-wc-bar"><div style="width:' + pct + '%"></div></div>' +
          '<div class="amd-wc-foot"><span>Acumula puntos con cada pedido</span></div>' +
        '</div>';
      });
      return backHdr('Monedero de lealtad', 'Tu progreso individual en cada restaurante Crowed visitado.') +
        '<div class="amd-card-list">' +
          (walletCards.length
            ? walletCards.join('')
            : '<div class="amd-info-card"><strong>Monedero vacío</strong><span>Tus puntos y visitas aparecerán aquí conforme ordenes en restaurantes Crowed.</span></div>') +
        '</div>';
    }

    if (panelId === 'coupons') {
      return backHdr('Cupones y promociones', 'Beneficios disponibles para aplicar en tu pedido.') +
        '<div class="amd-card-list">' +
          '<div class="amd-info-card"><strong>Sin cupones activos por ahora</strong><span>Aquí aparecerán promociones y beneficios de los restaurantes que visites.</span></div>' +
        '</div>';
    }

    if (panelId === 'gift_cards') {
      return backHdr('Tarjetas de regalo y saldo', 'Administra tus tarjetas y envía crédito a amigos.') +
        '<div class="amd-info-card"><strong>Saldo disponible: $0.00 MXN</strong><span>Ingresa un código de regalo cuando tengas uno.</span>' +
          '<input class="amd-inp" id="amd-gift-inp" type="text" placeholder="Ej: CRW-GIFT-2026" />' +
          '<button type="button" class="amd-btn-solid" onclick="if(typeof showToast===\'function\')showToast(\'Función de tarjetas de regalo lista en lanzamiento\')">Canjear código</button>' +
        '</div>';
    }

    if (panelId === 'referrals') {
      var refProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
        ? window.CrowedAuth.getActiveProfile()
        : null;
      var refCode = refProf ? (refProf.passportCode || 'CROWED') : 'SIN CÓDIGO AÚN';
      return backHdr('Invita amigos', 'Comparte tu código cuando quieras invitar a tus amigos a Crowed.') +
        '<div class="amd-info-card">' +
          '<span class="amd-code-box">' + esc(refCode) + '</span>' +
          '<span>' + (refProf ? 'Tu código personal de pasaporte Crowed.' : 'Inicia sesión para generar tu código personal.') + '</span>' +
          '<button type="button" class="amd-btn-solid" onclick="copyCrowedReferralCode()">' + (refProf ? 'Copiar código de invitación' : 'Iniciar sesión') + '</button>' +
        '</div>';
    }

    if (panelId === 'friends') {
      var friendsList = (window.CrowedFriends && typeof window.CrowedFriends.getState === 'function')
        ? (window.CrowedFriends.getState().friends || [])
        : [];
      return backHdr('Mis grupos y amigos', 'Personas con las que compartes mesa en Crowed.') +
        '<div class="amd-card-list">' +
          (friendsList.length
            ? friendsList.map(function (f) {
                return '<div class="amd-info-card"><strong>' + esc(f.username) + '</strong><span>' + esc(f.displayName || 'Amigo Crowed') + '</span></div>';
              }).join('')
            : '<div class="amd-info-card"><strong>Aún sin amigos conectados</strong><span>Agrega amigos por @usuario desde el Hub de Crowed.</span></div>') +
        '</div>' +
        '<button type="button" class="amd-btn-solid" style="margin-top:10px;" onclick="closeAppMenuDrawer();if(typeof openClientGroupHubModal===\'function\')openClientGroupHubModal(\'group\');">Abrir Group Hub de esta mesa →</button>';
    }

    if (panelId === 'pending_splits') {
      return backHdr('Cuentas divididas pendientes', 'Control transparente de te debo / me deben en subgrupos.') +
        '<div class="amd-card-list">' +
          (menuState.splits.length
            ? menuState.splits.map(function (sp) {
                var dirLbl = sp.type === 'owed_to_me' ? (sp.person + ' te debe $' + sp.amount + '.00') : ('Debes $' + sp.amount + '.00 a ' + sp.person);
                return '<div class="amd-info-card"><strong>' + esc(dirLbl) + '</strong><span>' + esc(sp.place) + '</span>' +
                  '<button type="button" class="' + (sp.settled ? 'amd-btn-ghost' : 'amd-btn-solid') + '" onclick="toggleCrowedSplitSettled(\'' + esc(sp.id) + '\')">' + (sp.settled ? 'Saldado (tocar para revertir)' : 'Marcar saldado') + '</button>' +
                '</div>';
              }).join('')
            : '<div class="amd-info-card"><strong>Sin cuentas divididas pendientes</strong><span>Cuando dividas una cuenta en mesa aparecerá aquí.</span></div>') +
        '</div>';
    }

    if (panelId === 'taste_prefs') {
      return backHdr('Perfil gustativo', 'Se aplican como referencia en tus futuras órdenes y reservas.') +
        '<div class="amd-info-card">' +
          '<strong>Alergias / restricciones</strong>' +
          '<div class="amd-chip-row">' +
            menuState.allergies.map(function (al) {
              var on = menuState.selectedAllergies.indexOf(al) !== -1;
              return '<button type="button" class="amd-chip' + (on ? ' active' : '') + '" onclick="toggleMenuAllergy(\'' + esc(al) + '\')">' + esc(al) + '</button>';
            }).join('') +
          '</div>' +
          '<strong style="margin-top:10px;">Dieta preferida</strong>' +
          '<div class="amd-chip-row">' +
            ['Omnívoro', 'Vegetariano', 'Vegano', 'Sin gluten'].map(function (d) {
              return '<button type="button" class="amd-chip' + (menuState.diet === d ? ' active' : '') + '" onclick="setMenuTasteOption(\'diet\',\'' + esc(d) + '\')">' + esc(d) + '</button>';
            }).join('') +
          '</div>' +
          '<strong style="margin-top:10px;">Nivel de picante</strong>' +
          '<div class="amd-chip-row">' +
            ['Sin picante', 'Suave', 'Medio', 'Picante'].map(function (sp) {
              return '<button type="button" class="amd-chip' + (menuState.spice === sp ? ' active' : '') + '" onclick="setMenuTasteOption(\'spice\',\'' + esc(sp) + '\')">' + esc(sp) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    if (panelId === 'payments') {
      return backHdr('Métodos de pago', 'Elige tu método preferido al ordenar.') +
        '<div class="amd-card-list">' +
          [
            { id: 'apple_pay', title: 'Apple Pay', sub: 'Pago biométrico instantáneo' },
            { id: 'card_stripe', title: 'Tarjeta bancaria', sub: 'Crédito o débito vía Stripe al pagar' },
            { id: 'spei', title: 'Transferencia SPEI', sub: 'Confirmación en tiempo real' }
          ].map(function (m) {
            var active = menuState.paymentMethod === m.id;
            return '<button type="button" class="amd-select-card' + (active ? ' active' : '') + '" onclick="setMenuPaymentMethod(\'' + m.id + '\')">' +
              '<div><strong>' + esc(m.title) + '</strong><span>' + esc(m.sub) + '</span></div>' +
              '<span class="amd-sc-radio"></span>' +
            '</button>';
          }).join('') +
        '</div>';
    }

    if (panelId === 'addresses') {
      return backHdr('Direcciones guardadas', 'Úsalas con un toque cuando pidas a domicilio.') +
        '<div class="amd-card-list">' +
          (menuState.addresses.length
            ? menuState.addresses.map(function (ad) {
                return '<div class="amd-info-card"><strong>' + esc(ad.label) + '</strong><span>' + esc(ad.street) + '</span><button type="button" class="amd-btn-solid" onclick="useCrowedSavedAddress(\'' + esc(ad.id) + '\')">Usar para delivery</button></div>';
              }).join('')
            : '<div class="amd-info-card"><strong>Sin direcciones guardadas</strong><span>Agrega tu domicilio cuando quieras agilizar tus envíos.</span></div>') +
          '<div class="amd-info-card">' +
            '<strong>Agregar dirección</strong>' +
            '<input class="amd-inp" id="amd-addr-label" type="text" placeholder="Etiqueta (Ej: Casa, Oficina)" />' +
            '<input class="amd-inp" id="amd-addr-street" type="text" placeholder="Calle, número, colonia y CP" />' +
            '<button type="button" class="amd-btn-solid" onclick="addCrowedSavedAddress()">Guardar dirección</button>' +
          '</div>' +
        '</div>';
    }

    if (panelId === 'notifications') {
      var rows = [
        { k: 'orderStatus', t: 'Estado del pedido', s: 'Avisos cuando cocina prepara o envía tu orden' },
        { k: 'resReminders', t: 'Recordatorios de reservas', s: 'Alerta 30 min antes de tu hora acordada' },
        { k: 'promos', t: 'Promociones y cupones', s: 'Nuevos descuentos en restaurantes visitados' },
        { k: 'passportStamps', t: 'Sellos en Crowed Passport', s: 'Confirmación al desbloquear marcos o rutas' }
      ];
      return backHdr('Notificaciones', 'Elige qué alertas deseas recibir.') +
        '<div class="amd-card-list">' +
          rows.map(function (r) {
            var on = Boolean(menuState.notifs[r.k]);
            return '<div class="amd-toggle-row"><div><strong>' + esc(r.t) + '</strong><span>' + esc(r.s) + '</span></div><button type="button" class="amd-switch' + (on ? ' on' : '') + '" onclick="toggleMenuNotif(\'' + r.k + '\')" aria-pressed="' + (on ? 'true' : 'false') + '"><span></span></button></div>';
          }).join('') +
        '</div>';
    }

    if (panelId === 'appearance') {
      return backHdr('Idioma, moneda y apariencia', 'Ajusta tu experiencia visual en Crowed.') +
        '<div class="amd-info-card">' +
          '<strong>Idioma</strong>' +
          '<div class="amd-chip-row">' +
            ['Español (MX)', 'English (US)'].map(function (l) {
              return '<button type="button" class="amd-chip' + (menuState.lang === l ? ' active' : '') + '" onclick="setMenuTasteOption(\'lang\',\'' + esc(l) + '\')">' + esc(l) + '</button>';
            }).join('') +
          '</div>' +
          '<strong style="margin-top:10px;">Moneda</strong>' +
          '<div class="amd-chip-row">' +
            ['MXN ($)', 'USD ($)'].map(function (c) {
              return '<button type="button" class="amd-chip' + (menuState.currency === c ? ' active' : '') + '" onclick="setMenuTasteOption(\'currency\',\'' + esc(c) + '\')">' + esc(c) + '</button>';
            }).join('') +
          '</div>' +
          '<strong style="margin-top:10px;">Apariencia y lectura</strong>' +
          '<div class="amd-chip-row">' +
            ['Claro Editorial', 'Automático'].map(function (tm) {
              return '<button type="button" class="amd-chip' + (menuState.themeMode === tm ? ' active' : '') + '" onclick="setMenuTasteOption(\'themeMode\',\'' + esc(tm) + '\')">' + esc(tm) + '</button>';
            }).join('') +
            '<button type="button" class="amd-chip' + (menuState.largeText ? ' active' : '') + '" onclick="toggleCrowedLargeText()">Texto ampliado</button>' +
          '</div>' +
        '</div>';
    }

    if (panelId === 'support') {
      return backHdr('Soporte y reportar problema', 'Cuéntanos si algo falló con un pedido, mesa o cobro.') +
        '<div class="amd-info-card">' +
          '<div class="amd-chip-row">' +
            ['Pedido incompleto', 'Demora en cocina', 'Duda con cobro', 'Otro'].map(function (cat) {
              return '<button type="button" class="amd-chip' + (menuState.supportCategory === cat ? ' active' : '') + '" onclick="setMenuTasteOption(\'supportCategory\',\'' + esc(cat) + '\')">' + esc(cat) + '</button>';
            }).join('') +
          '</div>' +
          '<textarea class="amd-textarea" id="amd-support-txt" rows="3" placeholder="Describe brevemente lo sucedido..."></textarea>' +
          '<button type="button" class="amd-btn-solid" onclick="submitMenuTextForm(\'amd-support-txt\',\'Reporte enviado a soporte Crowed\')">Enviar reporte</button>' +
        '</div>';
    }

    if (panelId === 'privacy') {
      return backHdr('Privacidad y datos', 'Tu información está protegida conforme a la LFPDPPP en México.') +
        '<div class="amd-info-card">' +
          '<strong>Cada restaurante solo ve sus propias visitas</strong>' +
          '<span>Tus sellos globales del Crowed Passport y gustos viven en tu cuenta personal.</span>' +
          '<button type="button" class="amd-btn-ghost" onclick="resetCrowedLocalDeviceData()">Reiniciar datos locales en este dispositivo</button>' +
        '</div>';
    }

    if (panelId === 'legal') {
      return backHdr('Términos, privacidad y accesibilidad', 'Transparencia de uso y lectura accesible.') +
        '<div class="amd-info-card">' +
          '<strong>Términos de servicio y Aviso de Privacidad</strong>' +
          '<span>Los precios incluyen IVA salvo indicación contraria. Las propinas son siempre voluntarias y los sellos de lealtad no son transferibles.</span>' +
          '<button type="button" class="amd-btn-solid" onclick="toggleCrowedLargeText()">' + (menuState.largeText ? 'Desactivar texto ampliado' : 'Activar texto ampliado') + '</button>' +
        '</div>';
    }

    if (panelId === 'about') {
      return backHdr('Sobre Crowed', 'Plataforma de experiencias gastronómicas y operación KDS en tiempo real.') +
        '<div class="amd-info-card" style="align-items:center;text-align:center;">' +
          '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" style="width:44px;height:44px;object-fit:contain;" />' +
          '<strong>Crowed App · v2.4 Preview</strong>' +
          '<span>Diseñada para pedir en mesa, reservar puntualmente, dividir cuentas sin fricción y coleccionar tu recorrido culinario.</span>' +
        '</div>';
    }

    return backHdr('Sugerir mejoras', 'Envía una sugerencia directa a ' + restName + ' sobre menú, tiempos o servicio.') +
      '<div class="amd-info-card">' +
        '<textarea class="amd-textarea" id="amd-feedback-txt" rows="3" placeholder="¿Qué podríamos mejorar en tu próxima visita?"></textarea>' +
        '<button type="button" class="amd-btn-solid" onclick="submitMenuTextForm(\'amd-feedback-txt\',\'Sugerencia enviada al restaurante\')">Enviar sugerencia</button>' +
      '</div>';
  }

  window.renderAppMenuDrawer = function () {
    var drawer = document.getElementById('app-menu-drawer');
    if (!drawer) return;
    var isHome = menuState.panel === 'home';

    drawer.innerHTML =
      '<div class="amd-head">' +
        (isHome
          ? '<div class="amd-head-brand"><img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" /><span>Menú Crowed</span></div>'
          : '<button type="button" class="amd-back-btn" onclick="backToAppMenuHome()">' + CM_SVG.back + '<span>Menú</span></button>') +
        '<button type="button" class="amd-close-btn" onclick="closeAppMenuDrawer()" aria-label="Cerrar menú">' + CM_SVG.close + '</button>' +
      '</div>' +
      '<div class="amd-body" id="amd-body">' +
        '<div class="amd-canvas' + (isHome ? '' : ' is-sub') + '">' +
          (isHome ? renderHomeView() : renderSubPanel(menuState.panel)) +
        '</div>' +
      '</div>';
  };

  window.openAppMenuDrawer = function (initialPanel) {
    if (typeof closeClientProfileDemo === 'function') closeClientProfileDemo();
    if (typeof closeHeaderInfoSheet === 'function') closeHeaderInfoSheet();
    var ov = document.getElementById('app-menu-overlay');
    var dr = document.getElementById('app-menu-drawer');
    if (!ov || !dr) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }

    menuState.panel = initialPanel || 'home';
    window.renderAppMenuDrawer();
    ov.classList.remove('hidden');
    dr.classList.remove('hidden');
    void dr.offsetWidth;
    ov.classList.add('open');
    dr.classList.add('open');
    isDrawerOpen = true;
  };

  window.closeAppMenuDrawer = function () {
    var ov = document.getElementById('app-menu-overlay');
    var dr = document.getElementById('app-menu-drawer');
    if (!ov || !dr || !isDrawerOpen) return;
    ov.classList.remove('open');
    dr.classList.remove('open');
    isDrawerOpen = false;
    closeTimer = setTimeout(function () {
      ov.classList.add('hidden');
      dr.classList.add('hidden');
      closeTimer = null;
    }, 320);
  };

  window.openAppMenuPanel = function (panelId) {
    menuState.panel = panelId || 'home';
    window.renderAppMenuDrawer();
    var body = document.getElementById('amd-body');
    if (body) body.scrollTop = 0;
  };

  window.backToAppMenuHome = function () {
    menuState.panel = 'home';
    window.renderAppMenuDrawer();
  };

  window.repeatCrowedOrder = function (presetKey) {
    if (presetKey === 'escandon_combo' && typeof quickAddPinchDish === 'function') {
      quickAddPinchDish('taco_bistec_queso');
      quickAddPinchDish('hotdog_tocino');
      window.closeAppMenuDrawer();
      if (typeof showToast === 'function') showToast('Pedido anterior agregado al carrito');
      return;
    }
    if (typeof showToast === 'function') showToast('Pedido repetido en carrito');
  };

  window.copyCrowedReferralCode = function () {
    var prof = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;
    if (!prof || !prof.passportCode) {
      if (window.CrowedAuth) window.CrowedAuth.openModal('login');
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(prof.passportCode).catch(function () {});
    }
    if (typeof showToast === 'function') showToast('Código ' + prof.passportCode + ' copiado');
  };

  window.saveCrowedCfdiProfile = function () {
    var rfc = (document.getElementById('amd-cfdi-rfc') || {}).value || '';
    var name = (document.getElementById('amd-cfdi-name') || {}).value || '';
    var cp = (document.getElementById('amd-cfdi-cp') || {}).value || '';
    saveMenuStorage('crowed_cfdi_profile_v1', {
      rfc: rfc.trim().toUpperCase(),
      businessName: name.trim(),
      cp: cp.trim()
    });
    if (typeof showToast === 'function') showToast('Datos fiscales guardados');
    window.renderAppMenuDrawer();
  };

  window.addCrowedSavedAddress = function () {
    var lblEl = document.getElementById('amd-addr-label');
    var stEl = document.getElementById('amd-addr-street');
    var label = (lblEl ? lblEl.value : '').trim() || 'Mi dirección';
    var street = (stEl ? stEl.value : '').trim();
    if (!street) {
      if (typeof showToast === 'function') showToast('Escribe la calle y número');
      if (stEl) stEl.focus();
      return;
    }
    menuState.addresses.push({ id: 'addr_' + Date.now(), label: label, street: street });
    saveMenuStorage('crowed_saved_addresses_v1', menuState.addresses);
    if (typeof showToast === 'function') showToast('Dirección guardada');
    window.renderAppMenuDrawer();
  };

  window.resetCrowedLocalDeviceData = function () {
    try {
      var toRemove = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k.indexOf('crowed') !== -1 || k.indexOf('escandon') !== -1 || k.indexOf('pro-') !== -1 || k.indexOf('dineos') !== -1 || k.indexOf('pinch') !== -1) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(function (k) { localStorage.removeItem(k); });
    } catch (_) {}
    if (typeof showToast === 'function') showToast('Datos locales reiniciados');
    setTimeout(function () { window.location.reload(); }, 250);
  };

  window.toggleCrowedSplitSettled = function (splitId) {
    for (var i = 0; i < menuState.splits.length; i++) {
      if (menuState.splits[i].id === splitId) {
        menuState.splits[i].settled = !menuState.splits[i].settled;
        break;
      }
    }
    window.renderAppMenuDrawer();
  };

  window.toggleMenuAllergy = function (val) {
    var idx = menuState.selectedAllergies.indexOf(val);
    if (idx >= 0) menuState.selectedAllergies.splice(idx, 1);
    else menuState.selectedAllergies.push(val);
    window.renderAppMenuDrawer();
  };

  window.setMenuTasteOption = function (key, val) {
    menuState[key] = val;
    window.renderAppMenuDrawer();
  };

  window.setMenuPaymentMethod = function (id) {
    menuState.paymentMethod = id;
    window.renderAppMenuDrawer();
  };

  window.useCrowedSavedAddress = function (id) {
    menuState.selectedAddressId = id;
    var found = menuState.addresses.find(function (a) { return a.id === id; });
    if (found) {
      var addrInp = document.getElementById('delivery-address-input');
      if (addrInp) addrInp.value = found.street;
      if (typeof showToast === 'function') showToast('Dirección aplicada para delivery: ' + found.label);
    }
    window.closeAppMenuDrawer();
  };

  window.toggleMenuNotif = function (k) {
    menuState.notifs[k] = !menuState.notifs[k];
    window.renderAppMenuDrawer();
  };

  window.toggleCrowedLargeText = function () {
    menuState.largeText = !menuState.largeText;
    document.body.classList.toggle('crowed-large-text', menuState.largeText);
    window.renderAppMenuDrawer();
  };

  window.submitMenuTextForm = function (inputId, okMsg) {
    var el = document.getElementById(inputId);
    var txt = el ? el.value.trim() : '';
    if (!txt) {
      if (typeof showToast === 'function') showToast('Escribe un mensaje antes de enviar');
      if (el) el.focus();
      return;
    }
    el.value = '';
    if (typeof showToast === 'function') showToast(okMsg);
    window.backToAppMenuHome();
  };

  function bootMenuDrawer() {
    syncMenuOrderDot();
    var _origRenderTracker = window.renderClientTracker;
    if (typeof _origRenderTracker === 'function') {
      window.renderClientTracker = function () {
        var r = _origRenderTracker.apply(this, arguments);
        syncMenuOrderDot();
        return r;
      };
    }
    var _origUpdateHeader = window.updateHeaderTrackerPill;
    if (typeof _origUpdateHeader === 'function') {
      window.updateHeaderTrackerPill = function () {
        var r = _origUpdateHeader.apply(this, arguments);
        syncMenuOrderDot();
        return r;
      };
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isDrawerOpen) {
        window.closeAppMenuDrawer();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMenuDrawer);
  } else {
    bootMenuDrawer();
  }
})();
