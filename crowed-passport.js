(function () {
  'use strict';

  var PP_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    stamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"/><path d="M7 16h10l-1-4H8l-1 4z"/><path d="M12 12V7a2.5 2.5 0 1 1 2.5-2.5c0 1.4-2.5 2.5-2.5 2.5z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8l-2 10z"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 0 1 16 0H4z"/><line x1="3" y1="14.5" x2="21" y2="14.5"/><path d="M5 17.5h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/></svg>',
    taco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16a9 9 0 0 1 18 0H3z"/><path d="M7 16a5 5 0 0 1 10 0"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/></svg>',
    cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v8H4z"/><path d="M4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/><line x1="12" y1="7" x2="12" y2="12"/><circle cx="12" cy="5" r="1.2"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 5.2L19 10l-5 1.8L12 17l-2-5.2L5 10l5-1.8L12 3z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3 1.7-1.1 3.2 1.1 3.2-3 1.7-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3-1.7 1.1-3.2-1.1-3.2 3-1.7.9-3.3 3.4.5L12 2z"/><polyline points="9 12 11 14 15 10"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    qr: '<svg viewBox="0 0 44 44" fill="currentColor" stroke="none"><rect x="2" y="2" width="14" height="14" rx="2"/><rect x="5" y="5" width="8" height="8" rx="1" fill="#111114"/><rect x="7" y="7" width="4" height="4"/><rect x="28" y="2" width="14" height="14" rx="2"/><rect x="31" y="5" width="8" height="8" rx="1" fill="#111114"/><rect x="33" y="7" width="4" height="4"/><rect x="2" y="28" width="14" height="14" rx="2"/><rect x="5" y="31" width="8" height="8" rx="1" fill="#111114"/><rect x="7" y="33" width="4" height="4"/><rect x="20" y="4" width="4" height="4"/><rect x="20" y="12" width="4" height="4"/><rect x="19" y="20" width="6" height="6"/><rect x="28" y="20" width="4" height="4"/><rect x="36" y="20" width="6" height="4"/><rect x="20" y="29" width="4" height="5"/><rect x="27" y="29" width="5" height="4"/><rect x="35" y="28" width="7" height="7"/><rect x="28" y="37" width="6" height="5"/><rect x="38" y="38" width="4" height="4"/><rect x="4" y="20" width="5" height="4"/><rect x="12" y="20" width="4" height="5"/></svg>'
  };

  var PP_PAGES = [
    { id: 'cover', label: 'Portada' },
    { id: 'stamps', label: 'Sellos' },
    { id: 'cuisines', label: 'Sabores' },
    { id: 'dishes', label: 'Platillos' },
    { id: 'wishlist', label: 'Quiero ir' },
    { id: 'routes', label: 'Rutas' },
    { id: 'badges', label: 'Badges' },
    { id: 'cosmetics', label: 'Marcos' },
    { id: 'stats', label: 'Stats' },
    { id: 'moments', label: 'Momentos' }
  ];

  var EXTRA_DEMO_STAMPS = [
    { place: 'Mariscos Pacífico', zone: 'Col. Nápoles', visits: '1 visita', date: '04 DIC', ink: 'indigo', rot: 3.5 },
    { place: 'Cantina Norte', zone: 'Col. Condesa', visits: '1 visita', date: '04 DIC', ink: 'emerald', rot: -2.8 },
    { place: 'Trattoria Vela', zone: 'Col. Roma', visits: '1 visita', date: '04 DIC', ink: 'rose', rot: 2.2 }
  ];

  var ppState = {
    page: 'cover',
    dir: 1,
    freshStampId: null,
    demoStampCount: 0,
    stamps: [
      { id: 'st_escandon', place: 'Escandon', zone: 'Col. Escandón', visits: '6 visitas', date: '04 DIC', ink: 'terracotta', rot: -3.5 },
      { id: 'st_tacos', place: 'Tacos Rey', zone: 'Col. Del Valle', visits: '5 visitas', date: '28 NOV', ink: 'ink', rot: 2.8 },
      { id: 'st_cafe', place: 'Café Onda', zone: 'Col. Escandón', visits: '4 visitas', date: '21 NOV', ink: 'emerald', rot: -2.2 },
      { id: 'st_bistro', place: 'Bistro Roma', zone: 'Col. Roma', visits: '2 visitas', date: '14 NOV', ink: 'indigo', rot: 3.2 },
      { id: 'st_ramen', place: 'Ramen Kō', zone: 'Col. Juárez', visits: '1 visita', date: '03 NOV', ink: 'rose', rot: -1.8 }
    ],
    cuisines: [
      { name: 'Burgers de autor', count: 6, top: true },
      { name: 'Cocina Mexicana', count: 5, top: false },
      { name: 'Café de especialidad', count: 4, top: false },
      { name: 'Ramen & Asiática', count: 2, top: false },
      { name: 'Postres artesanales', count: 2, top: false },
      { name: 'Bistro contemporáneo', count: 1, top: false },
      { name: 'Italiana artesanal', count: 1, top: false },
      { name: 'Mariscos', count: 1, top: false },
      { name: 'Brunch', count: 1, top: false }
    ],
    dishes: [
      { id: 'pd_1', name: 'Pinch Burger', place: 'Escandon', qty: '6×', fav: true },
      { id: 'pd_2', name: 'K-town Guac', place: 'Escandon', qty: '4×', fav: true },
      { id: 'pd_3', name: 'Pinch Croquetas', place: 'Escandon', qty: '3×', fav: false },
      { id: 'pd_4', name: 'Agua de Jamaica', place: 'Escandon', qty: '5×', fav: true },
      { id: 'pd_5', name: 'Tacos al Pastor Especial', place: 'Tacos Rey', qty: '5×', fav: false },
      { id: 'pd_6', name: 'Flat White de Origen', place: 'Café Onda', qty: '4×', fav: true }
    ],
    wishlist: [
      { place: 'Osteria Condesa', cuisine: 'Italiana artesanal', zone: 'Col. Condesa' },
      { place: 'Barra Omakase', cuisine: 'Sushi de autor', zone: 'Col. Roma' },
      { place: 'Panadería Nube', cuisine: 'Repostería francesa', zone: 'Col. Escandón' },
      { place: 'Parrilla del Parque', cuisine: 'Cortes al carbón', zone: 'Col. Nápoles' }
    ],
    routes: [
      { title: 'Ruta de las Hamburguesas', cur: 3, max: 4, reward: 'Marco Reto Burger + 150 pts', stops: ['Escandon', 'Pinch Bar', 'Burger Club', 'Pendiente'] },
      { title: '5 Postres Distintos', cur: 2, max: 5, reward: 'Insignia Dulce Experto', stops: ['Key Lime Pie', 'Bread Pudding', 'Pendiente', 'Pendiente', 'Pendiente'] },
      { title: 'Tour Cafeterías Escandón', cur: 2, max: 3, reward: 'Banner Botánico Exclusivo', stops: ['Café Onda', 'Tostador Sur', 'Pendiente'] }
    ],
    badges: [
      { label: 'Explorador', sub: '1 visita · Desbloqueado', icon: 'compass', unlocked: true, pct: 100 },
      { label: 'Comensal', sub: '5 visitas · Desbloqueado', icon: 'star', unlocked: true, pct: 100 },
      { label: 'Gourmet', sub: '15 visitas · Desbloqueado', icon: 'crown', unlocked: true, pct: 100 },
      { label: 'Leyenda', sub: '18 / 30 visitas', icon: 'spark', unlocked: false, pct: 60 },
      { label: 'Experto Burgers', sub: '6 visitas · Desbloqueado', icon: 'burger', unlocked: true, pct: 100 },
      { label: 'Experto Tacos', sub: '5 visitas · Desbloqueado', icon: 'taco', unlocked: true, pct: 100 },
      { label: 'Aficionado Café', sub: '4 visitas · Desbloqueado', icon: 'coffee', unlocked: true, pct: 100 },
      { label: 'Postres', sub: '2 / 5 pedidos', icon: 'cake', unlocked: false, pct: 40 },
      { label: 'Fiel al Lugar', sub: '6 visitas en Escandon', icon: 'heart', unlocked: true, pct: 100 },
      { label: 'Noctámbulo', sub: 'Cenas +21:00 h', icon: 'moon', unlocked: true, pct: 100 },
      { label: 'Generoso', sub: 'Pagó cuenta grupal', icon: 'gift', unlocked: true, pct: 100 },
      { label: 'Guía Local', sub: 'Verificado + reseñas', icon: 'verified', unlocked: true, pct: 100 }
    ],
    cosmetics: [
      { type: 'frame', key: 'gold', name: 'Marco Oro', rule: '5 visitas completadas', unlocked: true },
      { type: 'frame', key: 'burger_challenge', name: 'Marco Reto Burger', rule: 'Visita Escandon y ordena Pinch Burger', unlocked: true },
      { type: 'frame', key: 'winter', name: 'Marco Invierno 2026', rule: 'Temporada Dic – Feb', unlocked: true },
      { type: 'frame', key: 'classic', name: 'Marco Leyenda (30 visitas)', rule: '18 / 30 visitas para desbloquear', unlocked: false },
      { type: 'banner', key: 'escandon', name: 'Banner Escandón', rule: 'Insignia local activa', unlocked: true },
      { type: 'banner', key: 'midnight', name: 'Banner Medianoche', rule: '3 cenas después de las 21:00 h', unlocked: true },
      { type: 'banner', key: 'botanical', name: 'Banner Botánico', rule: 'Reto Cafeterías / Naturaleza', unlocked: true }
    ],
    moments: [
      { date: '18 ENE 2026', title: 'Primera visita en Crowed', desc: 'Estreno de tu Pasaporte en Escandon · Folio CRW-000123.' },
      { date: '02 FEB 2026', title: 'Primera reservación puntual', desc: 'Mesa en Terraza con bebidas listas a las 19:30.' },
      { date: '19 FEB 2026', title: 'Primer pedido en grupo', desc: 'Mesa dividida con subgrupos junto a @ana y @carlos.' },
      { date: '04 MAR 2026', title: 'Nivel Oro en Escandon', desc: 'Alcanzaste 340 pts y desbloqueaste el Marco Oro.' },
      { date: 'ACTIVO', title: 'Racha de 6 semanas seguidas', desc: 'Visitando al menos un restaurante Crowed cada semana.' }
    ]
  };

  var isOpen = false;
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

  function renderActivePageBody() {
    var p = ppState.page;

    if (p === 'cover') {
      var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
        ? window.CrowedAuth.getActiveProfile()
        : null;
      var ppName = authProf ? authProf.displayName : 'Bowl & Crow';
      var ppUser = authProf ? authProf.username : '@bowlandcrow';
      var ppCode = authProf ? authProf.passportCode : 'CRW-000123';
      var ppSince = authProf ? String(authProf.memberSince || '2026').toUpperCase() : '18 ENE 2026';
      var ppAv = (authProf && authProf.photoURL) ? authProf.photoURL : 'assets/crowed-logo.png?v=20261124v46';
      return (
        '<div class="pp-cover-card">' +
          '<div class="pp-cover-inner">' +
            '<div class="pp-cover-head">' +
              '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" class="pp-cover-logo" />' +
              '<div><span>CROWED PASSPORT</span><strong>EDICIÓN MÉXICO</strong></div>' +
            '</div>' +
            '<div class="pp-cover-identity">' +
              '<div class="pp-cover-av"><img src="' + esc(ppAv) + '" alt="' + esc(ppUser) + '" /></div>' +
              '<div class="pp-cover-user">' +
                '<h2>' + esc(ppName) + '</h2>' +
                '<strong>' + esc(ppUser) + '</strong>' +
                '<span>' + (authProf ? esc(authProf.title || 'Miembro Crowed') : 'Nivel Gourmet · Titular') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="pp-cover-meta">' +
              '<div><span>PASAPORTE NO.</span><strong>' + esc(ppCode) + '</strong></div>' +
              '<div><span>EMISIÓN</span><strong>' + esc(ppSince) + '</strong></div>' +
              '<div><span>SELLOS</span><strong>' + (13 + ppState.stamps.length) + ' TOTALES</strong></div>' +
              '<div><span>COCINAS</span><strong>9 DISTINTAS</strong></div>' +
            '</div>' +
            '<div class="pp-cover-qr-row">' +
              '<div class="pp-qr-box" aria-label="Código QR de pasaporte">' + PP_SVG.qr + '</div>' +
              '<div class="pp-qr-copy">' +
                '<strong>' + (authProf ? 'Credencial activa verificada' : 'Credencial verificable (demo)') + '</strong>' +
                '<span>Los sellos se estampan al completar una orden o reservación.</span>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="pp-open-book-btn" onclick="switchCrowedPassportPage(\'stamps\')">Abrir Pasaporte →</button>' +
          '</div>' +
        '</div>'
      );
    }

    if (p === 'stamps') {
      return (
        '<div class="pp-page-head">' +
          '<div><h3>Sellos de lugares</h3><p>Cada visita confirmada deja su tinta en tu pasaporte.</p></div>' +
          '<button type="button" class="pp-demo-stamp-btn" onclick="triggerDemoPassportStamp()">' + PP_SVG.stamp + '<span>Estampar demo</span></button>' +
        '</div>' +
        '<div class="pp-stamp-grid">' +
          ppState.stamps.map(function (st) {
            var isFresh = ppState.freshStampId === st.id;
            return (
              '<div class="pp-stamp-seal is-ink-' + esc(st.ink) + (isFresh ? ' is-fresh-slam' : '') + '" style="--st-rot:' + st.rot + 'deg;">' +
                (isFresh ? '<span class="pp-ink-ring" aria-hidden="true"></span>' : '') +
                '<span class="pp-st-top">CROWED · ' + esc(st.date) + '</span>' +
                '<strong>' + esc(st.place) + '</strong>' +
                '<span class="pp-st-zone">' + esc(st.zone) + '</span>' +
                '<span class="pp-st-count">' + esc(st.visits) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<p class="pp-policy-note">Los sellos oficiales se estampan al completar un pedido o reserva (demo interactiva).</p>'
      );
    }

    if (p === 'cuisines') {
      var maxC = 6;
      return (
        '<div class="pp-page-head"><div><h3>Sabores del mundo</h3><p>9 cocinas probadas · Tu favorita histórica en #1.</p></div></div>' +
        '<div class="pp-cuisine-list">' +
          ppState.cuisines.map(function (c, idx) {
            var w = Math.round((c.count / maxC) * 100);
            return (
              '<div class="pp-cuisine-row' + (c.top ? ' is-top' : '') + '">' +
                '<div class="pp-cui-top">' +
                  '<span><strong>#' + (idx + 1) + '</strong> ' + esc(c.name) + (c.top ? ' · Favorita' : '') + '</span>' +
                  '<strong>' + c.count + ' visitas</strong>' +
                '</div>' +
                '<div class="pp-cui-bar"><div class="pp-cui-fill" style="width:' + w + '%"></div></div>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'dishes') {
      return (
        '<div class="pp-page-head"><div><h3>Platillos probados</h3><p>Toca el corazón para marcar tus imperdibles.</p></div></div>' +
        '<div class="pp-dish-list">' +
          ppState.dishes.map(function (d) {
            return (
              '<div class="pp-dish-row">' +
                '<div class="pp-dish-info">' +
                  '<strong>' + esc(d.name) + '</strong>' +
                  '<span>' + esc(d.place) + ' · Pedido ' + esc(d.qty) + '</span>' +
                '</div>' +
                '<button type="button" class="pp-heart-btn' + (d.fav ? ' active' : '') + '" onclick="togglePassportDishFav(\'' + esc(d.id) + '\')" aria-label="Marcar favorito">' +
                  (d.fav ? PP_SVG.heartFill : PP_SVG.heart) +
                '</button>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'wishlist') {
      return (
        '<div class="pp-page-head"><div><h3>Quiero ir</h3><p>Lugares guardados como sellos grises pendientes de visita.</p></div></div>' +
        '<div class="pp-stamp-grid">' +
          ppState.wishlist.map(function (w, idx) {
            var rot = (idx % 2 === 0 ? -2.2 : 2.1);
            return (
              '<div class="pp-wish-seal" style="--st-rot:' + rot + 'deg;">' +
                '<span class="pp-ws-tag">PENDIENTE</span>' +
                '<strong>' + esc(w.place) + '</strong>' +
                '<span>' + esc(w.cuisine) + '</span>' +
                '<span class="pp-ws-zone">' + esc(w.zone) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'routes') {
      return (
        '<div class="pp-page-head"><div><h3>Rutas y colecciones</h3><p>Completa retos por categoría para ganar marcos y puntos.</p></div></div>' +
        '<div class="pp-routes-list">' +
          ppState.routes.map(function (rt) {
            var pct = Math.round((rt.cur / rt.max) * 100);
            return (
              '<div class="pp-route-card">' +
                '<div class="pp-rt-top">' +
                  '<strong>' + esc(rt.title) + '</strong>' +
                  '<span>' + rt.cur + ' / ' + rt.max + '</span>' +
                '</div>' +
                '<div class="pp-rt-reward">' + PP_SVG.spark + '<span>Recompensa: ' + esc(rt.reward) + '</span></div>' +
                '<div class="pp-rt-bar"><div class="pp-rt-fill" style="width:' + pct + '%"></div></div>' +
                '<div class="pp-rt-stops">' +
                  rt.stops.map(function (st, sIdx) {
                    var done = sIdx < rt.cur;
                    return '<span class="pp-rt-stop' + (done ? ' is-done' : '') + '">' + (done ? PP_SVG.check : '') + '<span>' + esc(st) + '</span></span>';
                  }).join('') +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'badges') {
      return (
        '<div class="pp-page-head"><div><h3>Logros y badges</h3><p>10 desbloqueados · 2 en progreso hacia el siguiente nivel.</p></div></div>' +
        '<div class="pp-badges-list">' +
          ppState.badges.map(function (b) {
            return (
              '<div class="pp-badge-row' + (b.unlocked ? '' : ' is-locked') + '">' +
                '<span class="pp-br-ico">' + PP_SVG[b.icon] + '</span>' +
                '<div class="pp-br-copy">' +
                  '<strong>' + esc(b.label) + '</strong>' +
                  '<span>' + esc(b.sub) + '</span>' +
                  (!b.unlocked ? '<div class="pp-br-bar"><div style="width:' + b.pct + '%"></div></div>' : '') +
                '</div>' +
                '<span class="pp-br-state">' + (b.unlocked ? 'Activo' : b.pct + '%') + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'cosmetics') {
      return (
        '<div class="pp-page-head"><div><h3>Marcos y banners</h3><p>Pruébalos directo sobre el perfil @bowlandcrow.</p></div></div>' +
        '<div class="pp-cosmetics-list">' +
          ppState.cosmetics.map(function (c) {
            return (
              '<div class="pp-cos-row' + (c.unlocked ? '' : ' is-locked') + '">' +
                '<div class="pp-cos-info">' +
                  '<span class="pp-cos-type">' + (c.type === 'frame' ? 'MARCO DE AVATAR' : 'BANNER DE PERFIL') + '</span>' +
                  '<strong>' + esc(c.name) + '</strong>' +
                  '<span>' + esc(c.rule) + '</span>' +
                '</div>' +
                (c.unlocked
                  ? '<button type="button" class="pp-cos-btn" onclick="previewPassportCosmetic(\'' + esc(c.type) + '\',\'' + esc(c.key) + '\')">Probar</button>'
                  : '<span class="pp-cos-lock">Bloqueado</span>') +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (p === 'stats') {
      return (
        '<div class="pp-page-head"><div><h3>Estadísticas ligeras</h3><p>Resumen de actividad acumulada en Crowed.</p></div></div>' +
        '<div class="pp-stats-grid">' +
          '<div class="pp-stat-card"><span>VISITAS TOTALES</span><strong>18</strong><small>En 5 lugares distintos</small></div>' +
          '<div class="pp-stat-card"><span>COCINAS DISTINTAS</span><strong>9</strong><small>#1 Burgers de autor</small></div>' +
          '<div class="pp-stat-card"><span>RACHA ACTIVA</span><strong>6 sem.</strong><small>Sin interrupciones</small></div>' +
          '<div class="pp-stat-card"><span>PLATILLO ESTRELLA</span><strong>Pinch Burger</strong><small>Pedido 6 veces</small></div>' +
          '<div class="pp-stat-card"><span>RESTAURANTE FAV.</span><strong>Escandon</strong><small>6 visitas · Nivel Oro</small></div>' +
          '<div class="pp-stat-card"><span>HORARIO HABITUAL</span><strong>Cena · 19:30</strong><small>Con @ana y @carlos</small></div>' +
        '</div>'
      );
    }

    return (
      '<div class="pp-page-head"><div><h3>Momentos</h3><p>Hitos clave dentro de tu recorrido gastronómico.</p></div></div>' +
      '<div class="pp-timeline">' +
        ppState.moments.map(function (m) {
          return (
            '<div class="pp-tl-item">' +
              '<span class="pp-tl-dot"></span>' +
              '<div class="pp-tl-copy">' +
                '<span class="pp-tl-date">' + esc(m.date) + '</span>' +
                '<strong>' + esc(m.title) + '</strong>' +
                '<p>' + esc(m.desc) + '</p>' +
              '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderPassportModal() {
    var modal = document.getElementById('passport-demo-modal');
    if (!modal) return;
    var idx = PP_PAGES.findIndex(function (pg) { return pg.id === ppState.page; });
    if (idx < 0) idx = 0;
    var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;
    var tbCode = authProf ? authProf.passportCode : 'CRW-000123';
    var tbUser = authProf ? authProf.username : '@bowlandcrow';

    modal.innerHTML =
      '<div class="pp-topbar">' +
        '<div class="pp-tb-left">' +
          '<span class="pp-tb-kicker">CROWED PASSPORT · ' + esc(ppState.page === 'cover' ? 'PORTADA' : ('PÁG ' + idx + ' DE 9')) + '</span>' +
          '<strong>' + esc(tbCode) + ' · ' + esc(tbUser) + '</strong>' +
        '</div>' +
        '<button type="button" class="pp-close-btn" onclick="closeCrowedPassportModal()" aria-label="Cerrar Pasaporte">' + PP_SVG.close + '</button>' +
      '</div>' +
      '<nav class="pp-nav-tabs" id="pp-nav-tabs" aria-label="Secciones del Pasaporte">' +
        PP_PAGES.map(function (pg) {
          return '<button type="button" class="pp-nav-tab' + (pg.id === ppState.page ? ' active' : '') + '" data-ppage="' + pg.id + '" onclick="switchCrowedPassportPage(\'' + pg.id + '\')">' + esc(pg.label) + '</button>';
        }).join('') +
      '</nav>' +
      '<div class="pp-stage" id="pp-stage">' +
        '<div class="pp-page-canvas ' + (ppState.dir >= 0 ? 'anim-next' : 'anim-prev') + '">' +
          renderActivePageBody() +
        '</div>' +
      '</div>' +
      '<div class="pp-footer">' +
        '<button type="button" class="pp-pager-btn" onclick="stepCrowedPassportPage(-1)"' + (idx === 0 ? ' disabled' : '') + '>← Anterior</button>' +
        '<span class="pp-pager-ind">' + (idx + 1) + ' / ' + PP_PAGES.length + (authProf ? ' · Cuenta activa' : ' · Vista previa') + '</span>' +
        '<button type="button" class="pp-pager-btn is-dark" onclick="stepCrowedPassportPage(1)"' + (idx === PP_PAGES.length - 1 ? ' disabled' : '') + '>Siguiente →</button>' +
      '</div>';

    var activeTab = modal.querySelector('.pp-nav-tab.active');
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ inline: 'center', block: 'nearest' });
    }
  }

  window.openCrowedPassportModal = function (initialPage) {
    var ov = document.getElementById('passport-demo-overlay');
    var md = document.getElementById('passport-demo-modal');
    if (!ov || !md) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }

    var valid = PP_PAGES.some(function (pg) { return pg.id === initialPage; });
    ppState.page = valid ? initialPage : 'cover';
    ppState.dir = 1;
    ppState.freshStampId = null;

    renderPassportModal();
    ov.classList.remove('hidden');
    md.classList.remove('hidden');
    void md.offsetWidth;
    ov.classList.add('open');
    md.classList.add('open');
    isOpen = true;
  };

  window.closeCrowedPassportModal = function () {
    var ov = document.getElementById('passport-demo-overlay');
    var md = document.getElementById('passport-demo-modal');
    if (!ov || !md || !isOpen) return;
    ov.classList.remove('open');
    md.classList.remove('open');
    isOpen = false;
    closeTimer = setTimeout(function () {
      ov.classList.add('hidden');
      md.classList.add('hidden');
      closeTimer = null;
    }, 280);
  };

  window.switchCrowedPassportPage = function (pageId) {
    var nextIdx = PP_PAGES.findIndex(function (pg) { return pg.id === pageId; });
    var curIdx = PP_PAGES.findIndex(function (pg) { return pg.id === ppState.page; });
    if (nextIdx === -1) return;
    ppState.dir = nextIdx >= curIdx ? 1 : -1;
    ppState.page = pageId;
    ppState.freshStampId = null;
    renderPassportModal();
  };

  window.stepCrowedPassportPage = function (delta) {
    var curIdx = PP_PAGES.findIndex(function (pg) { return pg.id === ppState.page; });
    var targetIdx = Math.max(0, Math.min(PP_PAGES.length - 1, curIdx + delta));
    if (targetIdx === curIdx) return;
    ppState.dir = delta >= 0 ? 1 : -1;
    ppState.page = PP_PAGES[targetIdx].id;
    ppState.freshStampId = null;
    renderPassportModal();
  };

  window.triggerDemoPassportStamp = function () {
    var tpl = EXTRA_DEMO_STAMPS[ppState.demoStampCount % EXTRA_DEMO_STAMPS.length];
    ppState.demoStampCount += 1;
    var newId = 'st_demo_' + Date.now();
    ppState.stamps.unshift({
      id: newId,
      place: tpl.place,
      zone: tpl.zone,
      visits: tpl.visits,
      date: tpl.date,
      ink: tpl.ink,
      rot: tpl.rot
    });
    ppState.freshStampId = newId;
    ppState.dir = 1;
    renderPassportModal();
    if (typeof showToast === 'function') {
      showToast('Nuevo sello estampado: ' + tpl.place + ' (demo)');
    }
  };

  window.togglePassportDishFav = function (dishId) {
    for (var i = 0; i < ppState.dishes.length; i++) {
      if (ppState.dishes[i].id === dishId) {
        ppState.dishes[i].fav = !ppState.dishes[i].fav;
        break;
      }
    }
    renderPassportModal();
  };

  window.previewPassportCosmetic = function (type, key) {
    if (type === 'frame' && typeof window.setDemoProfileFrame === 'function') {
      window.setDemoProfileFrame(key);
    } else if (type === 'banner' && typeof window.setDemoProfileBanner === 'function') {
      window.setDemoProfileBanner(key);
    }
    if (typeof showToast === 'function') {
      showToast('Aplicado en la vista previa del perfil @bowlandcrow');
    }
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) {
      window.closeCrowedPassportModal();
    }
  });
})();
