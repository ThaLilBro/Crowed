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

  var VENDOR_PASSPORT_META = {
    'escandon': { place: 'Escandón', cuisine: 'Tacos y Hot Dogs', zone: 'Col. Escandón', ink: 'terracotta' },
    'tacos-rey': { place: 'Tacos Rey', cuisine: 'Taquería Tradicional', zone: 'Roma Norte', ink: 'ink' },
    'cafe-onda': { place: 'Café Onda', cuisine: 'Café de Especialidad', zone: 'Col. Juárez', ink: 'emerald' },
    'bistro-roma': { place: 'Bistro Roma', cuisine: 'Fuego & Brasa', zone: 'Roma Sur', ink: 'indigo' },
    'ramen-ko': { place: 'Ramen Kō', cuisine: 'Izakaya Nocturno', zone: 'Cuauhtémoc', ink: 'rose' },
    'barra-pacifico': { place: 'Barra Pacífico', cuisine: 'Aguachile & Tostadas', zone: 'Narvarte', ink: 'indigo' }
  };

  function loadFavDishesMap() {
    try {
      var raw = localStorage.getItem('crowed_passport_fav_dishes_v1');
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveFavDishesMap(map) {
    try {
      localStorage.setItem('crowed_passport_fav_dishes_v1', JSON.stringify(map || {}));
    } catch (_) {}
  }

  function readVerifiedVisits() {
    try {
      var raw = localStorage.getItem('crowed_verified_visits_v1');
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function formatStampDate(ts) {
    if (!ts) return 'HOY';
    try {
      var d = new Date(ts);
      var months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
      return String(d.getDate()).padStart(2, '0') + ' ' + (months[d.getMonth()] || 'ENE');
    } catch (_) {
      return 'HOY';
    }
  }

  function buildDynamicPassportData(authProf) {
    var vMap = readVerifiedVisits();
    var favDishes = loadFavDishesMap();
    var stamps = [];
    var cuisineMap = {};
    var totalVisits = 0;

    Object.keys(vMap).forEach(function (slug, idx) {
      var entry = vMap[slug];
      var cnt = entry && typeof entry.count === 'number' ? entry.count : (entry ? 1 : 0);
      if (cnt <= 0) return;
      totalVisits += cnt;
      var meta = VENDOR_PASSPORT_META[slug] || { place: slug, cuisine: 'Restaurante Crowed', zone: 'CDMX', ink: 'terracotta' };
      stamps.push({
        id: 'st_' + slug,
        slug: slug,
        place: meta.place,
        zone: meta.zone,
        countNum: cnt,
        visits: cnt + (cnt === 1 ? ' visita' : ' visitas'),
        date: formatStampDate(entry && entry.visitedAt),
        ink: meta.ink,
        rot: idx % 2 === 0 ? -2.8 : 2.5
      });
      cuisineMap[meta.cuisine] = (cuisineMap[meta.cuisine] || 0) + cnt;
    });

    stamps.sort(function (a, b) { return b.countNum - a.countNum; });

    var cuisines = Object.keys(cuisineMap).map(function (name) {
      return { name: name, count: cuisineMap[name], top: false };
    }).sort(function (a, b) { return b.count - a.count; });
    if (cuisines.length) cuisines[0].top = true;

    var dishCounts = {};
    var pool = [];
    if (typeof orders !== 'undefined' && Array.isArray(orders)) pool = pool.concat(orders);
    if (typeof completedOrders !== 'undefined' && Array.isArray(completedOrders)) pool = pool.concat(completedOrders);
    var myIds = (typeof myOrderIds !== 'undefined' && myOrderIds && typeof myOrderIds.has === 'function') ? myOrderIds : null;
    pool.forEach(function (o) {
      if (!o || !Array.isArray(o.items)) return;
      if (!myIds || myIds.size === 0 || !myIds.has(o.id)) return;
      var placeName = (o.tenantName || (VENDOR_PASSPORT_META[o.tenantId] && VENDOR_PASSPORT_META[o.tenantId].place) || 'Escandón');
      o.items.forEach(function (it) {
        if (!it || !it.name) return;
        var key = it.name;
        if (!dishCounts[key]) dishCounts[key] = { id: 'pd_' + key.toLowerCase().replace(/[^a-z0-9]+/g, '_'), name: key, place: placeName, qtyNum: 0 };
        dishCounts[key].qtyNum += (it.qty || 1);
      });
    });

    var dishes = Object.keys(dishCounts).map(function (k) {
      var d = dishCounts[k];
      return {
        id: d.id,
        name: d.name,
        place: d.place,
        qtyNum: d.qtyNum,
        qty: d.qtyNum + '×',
        fav: Boolean(favDishes[d.id])
      };
    }).sort(function (a, b) { return b.qtyNum - a.qtyNum; });

    var savedSlugs = (window.CrowedDiscover && typeof window.CrowedDiscover.getSavedSlugs === 'function')
      ? window.CrowedDiscover.getSavedSlugs()
      : [];
    var discVenues = (window.CrowedDiscover && typeof window.CrowedDiscover.getAllVenues === 'function')
      ? window.CrowedDiscover.getAllVenues()
      : [];
    var wishlist = savedSlugs.map(function (slug) {
      var dv = discVenues.find(function (v) { return v.slug === slug; });
      var meta = VENDOR_PASSPORT_META[slug];
      return {
        place: (dv && dv.name) || (meta && meta.place) || slug,
        cuisine: (dv && dv.cuisine) || (meta && meta.cuisine) || 'Restaurante',
        zone: (dv && dv.zone) || (meta && meta.zone) || 'CDMX'
      };
    });

    var friendsCount = (window.CrowedFriends && typeof window.CrowedFriends.getCounts === 'function')
      ? (window.CrowedFriends.getCounts().friends || 0)
      : 0;
    var maxPlaceVisits = stamps.length ? stamps[0].countNum : 0;

    var routes = [
      {
        title: 'Ruta CDMX · 3 Lugares',
        cur: Math.min(stamps.length, 3),
        max: 3,
        reward: 'Banner Botánico Exclusivo',
        stops: [
          stamps[0] ? stamps[0].place : 'Pendiente',
          stamps[1] ? stamps[1].place : 'Pendiente',
          stamps[2] ? stamps[2].place : 'Pendiente'
        ]
      },
      {
        title: 'Frecuente Crowed · 5 Visitas',
        cur: Math.min(totalVisits, 5),
        max: 5,
        reward: 'Marco Oro + Nivel Plata',
        stops: ['Visita 1', 'Visita 2', 'Visita 3', 'Visita 4', 'Visita 5']
      },
      {
        title: 'Explorador · 10 Visitas',
        cur: Math.min(totalVisits, 10),
        max: 10,
        reward: 'Insignia Gourmet',
        stops: ['2 visitas', '4 visitas', '6 visitas', '8 visitas', '10 visitas']
      }
    ];

    var badges = [
      { label: 'Explorador', sub: totalVisits >= 1 ? '1+ visita · Desbloqueado' : '0 / 1 visita', icon: 'compass', unlocked: totalVisits >= 1, pct: totalVisits >= 1 ? 100 : 0 },
      { label: 'Comensal', sub: totalVisits >= 5 ? '5+ visitas · Desbloqueado' : totalVisits + ' / 5 visitas', icon: 'star', unlocked: totalVisits >= 5, pct: Math.min(100, Math.round((totalVisits / 5) * 100)) },
      { label: 'Gourmet', sub: totalVisits >= 15 ? '15+ visitas · Desbloqueado' : totalVisits + ' / 15 visitas', icon: 'crown', unlocked: totalVisits >= 15, pct: Math.min(100, Math.round((totalVisits / 15) * 100)) },
      { label: 'Leyenda', sub: totalVisits + ' / 30 visitas', icon: 'spark', unlocked: totalVisits >= 30, pct: Math.min(100, Math.round((totalVisits / 30) * 100)) },
      { label: 'Ruta Local', sub: stamps.length + ' / 3 lugares', icon: 'taco', unlocked: stamps.length >= 3, pct: Math.min(100, Math.round((stamps.length / 3) * 100)) },
      { label: 'Anfitrión', sub: friendsCount >= 1 ? '1+ amigo · Desbloqueado' : '0 / 1 amigo', icon: 'gift', unlocked: friendsCount >= 1, pct: friendsCount >= 1 ? 100 : 0 },
      { label: 'Fiel al Lugar', sub: maxPlaceVisits + ' / 5 en un lugar', icon: 'heart', unlocked: maxPlaceVisits >= 5, pct: Math.min(100, Math.round((maxPlaceVisits / 5) * 100)) },
      { label: 'Noctámbulo', sub: 'Cenas después 21:00 h', icon: 'moon', unlocked: false, pct: 0 },
      { label: 'Aficionado Café', sub: 'Próximamente', icon: 'coffee', unlocked: false, pct: 0 },
      { label: 'Postres', sub: 'Próximamente', icon: 'cake', unlocked: false, pct: 0 },
      { label: 'Experto Burgers', sub: 'Próximamente', icon: 'burger', unlocked: false, pct: 0 },
      { label: 'Guía Local', sub: 'Verificado + reseñas', icon: 'verified', unlocked: false, pct: 0 }
    ];

    var cosmetics = [
      { type: 'frame', key: 'classic', name: 'Marco Clásico', rule: 'Disponible desde tu inicio en Crowed', unlocked: true },
      { type: 'frame', key: 'gold', name: 'Marco Oro', rule: '5 visitas completadas (' + Math.min(totalVisits, 5) + '/5)', unlocked: totalVisits >= 5 },
      { type: 'frame', key: 'burger_challenge', name: 'Marco Reto Local', rule: 'Visita Escandón y ordena directo en mesa', unlocked: Boolean(vMap.escandon) },
      { type: 'frame', key: 'winter', name: 'Marco Leyenda (30 visitas)', rule: totalVisits + ' / 30 visitas para desbloquear', unlocked: totalVisits >= 30 },
      { type: 'banner', key: 'escandon', name: 'Banner Terracota', rule: 'Disponible desde tu inicio', unlocked: true },
      { type: 'banner', key: 'midnight', name: 'Banner Medianoche', rule: 'Conecta con 1 amigo en Crowed', unlocked: friendsCount >= 1 },
      { type: 'banner', key: 'botanical', name: 'Banner Botánico', rule: 'Visita 3 lugares distintos', unlocked: stamps.length >= 3 }
    ];

    var moments = [];
    if (authProf) {
      moments.push({
        date: String(authProf.memberSince || 'HOY').toUpperCase(),
        title: 'Cuenta creada en Crowed',
        desc: 'Pasaporte asignado · Folio ' + (authProf.passportCode || 'CRW') + '.'
      });
    }
    stamps.forEach(function (st) {
      moments.push({
        date: st.date,
        title: 'Visita confirmada en ' + st.place,
        desc: st.visits + ' · ' + st.zone
      });
    });

    return {
      totalVisits: totalVisits,
      stamps: stamps,
      cuisines: cuisines,
      dishes: dishes,
      wishlist: wishlist,
      routes: routes,
      badges: badges,
      cosmetics: cosmetics,
      moments: moments,
      friendsCount: friendsCount
    };
  }

  var ppState = {
    page: 'cover',
    dir: 1,
    freshStampId: null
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
    var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;
    var data = buildDynamicPassportData(authProf);
    var ppName = authProf ? (authProf.displayName || 'Miembro Crowed') : 'Tu perfil Crowed';
    var ppUser = authProf ? (authProf.username || '@comensal') : '@invitado';
    var ppCode = authProf ? (authProf.passportCode || 'CRW-000000') : 'SIN PASAPORTE';
    var ppSince = authProf ? String(authProf.memberSince || 'HOY').toUpperCase() : 'HOY';
    var ppAv = (authProf && authProf.photoURL) ? authProf.photoURL : 'assets/crowed-logo.png?v=20261124v46';

    if (p === 'cover') {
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
                '<span>' + (authProf ? esc(authProf.title || 'Miembro Crowed') : 'Inicia sesión para tu Pasaporte') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="pp-cover-meta">' +
              '<div><span>PASAPORTE NO.</span><strong>' + esc(ppCode) + '</strong></div>' +
              '<div><span>EMISIÓN</span><strong>' + esc(ppSince) + '</strong></div>' +
              '<div><span>SELLOS</span><strong>' + data.stamps.length + ' TOTALES</strong></div>' +
              '<div><span>COCINAS</span><strong>' + data.cuisines.length + ' DISTINTAS</strong></div>' +
            '</div>' +
            '<div class="pp-cover-qr-row">' +
              '<div class="pp-qr-box" aria-label="Código QR de pasaporte">' + PP_SVG.qr + '</div>' +
              '<div class="pp-qr-copy">' +
                '<strong>' + (authProf ? 'Credencial activa verificada' : 'Pasaporte listo para estrenar') + '</strong>' +
                '<span>Los sellos se estampan automáticamente al completar un pedido o reservación.</span>' +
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
        '</div>' +
        (data.stamps.length
          ? '<div class="pp-stamp-grid">' +
              data.stamps.map(function (st) {
                return (
                  '<div class="pp-stamp-seal is-ink-' + esc(st.ink) + '" style="--st-rot:' + st.rot + 'deg;">' +
                    '<span class="pp-st-top">CROWED · ' + esc(st.date) + '</span>' +
                    '<strong>' + esc(st.place) + '</strong>' +
                    '<span class="pp-st-zone">' + esc(st.zone) + '</span>' +
                    '<span class="pp-st-count">' + esc(st.visits) + '</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>'
          : '<div class="pp-stamp-grid">' +
              '<div class="pp-wish-seal" style="--st-rot:-1.2deg;">' +
                '<span class="pp-ws-tag">0 SELLOS</span>' +
                '<strong>Pasaporte en blanco</strong>' +
                '<span>Haz tu primera orden en cualquier restaurante Crowed para estampar tu primer sello.</span>' +
              '</div>' +
            '</div>') +
        '<p class="pp-policy-note">Los sellos oficiales se estampan al completar un pedido o reserva verificada.</p>'
      );
    }

    if (p === 'cuisines') {
      var maxC = data.cuisines.length ? Math.max(1, data.cuisines[0].count) : 1;
      return (
        '<div class="pp-page-head"><div><h3>Sabores del mundo</h3><p>' +
          (data.cuisines.length
            ? data.cuisines.length + (data.cuisines.length === 1 ? ' cocina probada' : ' cocinas probadas') + ' · Tu favorita en #1.'
            : '0 cocinas probadas · Aparecerán aquí conforme visites restaurantes.') +
        '</p></div></div>' +
        (data.cuisines.length
          ? '<div class="pp-cuisine-list">' +
              data.cuisines.map(function (c, idx) {
                var w = Math.round((c.count / maxC) * 100);
                return (
                  '<div class="pp-cuisine-row' + (c.top ? ' is-top' : '') + '">' +
                    '<div class="pp-cui-top">' +
                      '<span><strong>#' + (idx + 1) + '</strong> ' + esc(c.name) + (c.top ? ' · Favorita' : '') + '</span>' +
                      '<strong>' + c.count + (c.count === 1 ? ' visita' : ' visitas') + '</strong>' +
                    '</div>' +
                    '<div class="pp-cui-bar"><div class="pp-cui-fill" style="width:' + w + '%"></div></div>' +
                  '</div>'
                );
              }).join('') +
            '</div>'
          : '<p class="pp-policy-note">Aún no registras visitas a restaurantes para clasificar sabores.</p>')
      );
    }

    if (p === 'dishes') {
      return (
        '<div class="pp-page-head"><div><h3>Platillos probados</h3><p>Toca el corazón para marcar tus imperdibles.</p></div></div>' +
        (data.dishes.length
          ? '<div class="pp-dish-list">' +
              data.dishes.map(function (d) {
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
          : '<p class="pp-policy-note">Aún no has pedido platillos. Tu historial real aparecerá aquí al ordenar.</p>')
      );
    }

    if (p === 'wishlist') {
      return (
        '<div class="pp-page-head"><div><h3>Quiero ir</h3><p>Lugares guardados desde Discover pendientes de visita.</p></div></div>' +
        (data.wishlist.length
          ? '<div class="pp-stamp-grid">' +
              data.wishlist.map(function (w, idx) {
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
          : '<p class="pp-policy-note">Tu lista está vacía. Guarda restaurantes en Discover para planear tus próximas visitas.</p>')
      );
    }

    if (p === 'routes') {
      return (
        '<div class="pp-page-head"><div><h3>Rutas y colecciones</h3><p>Completa retos por categoría para ganar marcos y puntos.</p></div></div>' +
        '<div class="pp-routes-list">' +
          data.routes.map(function (rt) {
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
      var unl = data.badges.filter(function (b) { return b.unlocked; }).length;
      return (
        '<div class="pp-page-head"><div><h3>Logros y badges</h3><p>' + unl + ' desbloqueados · ' + (data.badges.length - unl) + ' por lograr.</p></div></div>' +
        '<div class="pp-badges-list">' +
          data.badges.map(function (b) {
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
        '<div class="pp-page-head"><div><h3>Marcos y banners</h3><p>Pruébalos directo sobre tu perfil ' + esc(ppUser) + '.</p></div></div>' +
        '<div class="pp-cosmetics-list">' +
          data.cosmetics.map(function (c) {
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
      var topCuisine = data.cuisines.length ? ('#1 ' + data.cuisines[0].name) : 'Sin visitas aún';
      var topDish = data.dishes.length ? data.dishes[0] : null;
      var topPlace = data.stamps.length ? data.stamps[0] : null;
      return (
        '<div class="pp-page-head"><div><h3>Estadísticas ligeras</h3><p>Resumen de actividad acumulada en Crowed.</p></div></div>' +
        '<div class="pp-stats-grid">' +
          '<div class="pp-stat-card"><span>VISITAS TOTALES</span><strong>' + data.totalVisits + '</strong><small>En ' + data.stamps.length + (data.stamps.length === 1 ? ' lugar' : ' lugares') + '</small></div>' +
          '<div class="pp-stat-card"><span>COCINAS DISTINTAS</span><strong>' + data.cuisines.length + '</strong><small>' + esc(topCuisine) + '</small></div>' +
          '<div class="pp-stat-card"><span>RACHA ACTIVA</span><strong>' + (data.totalVisits >= 1 ? '1 sem.' : '0 sem.') + '</strong><small>' + (data.totalVisits >= 1 ? 'En progreso' : 'Haz tu primera visita') + '</small></div>' +
          '<div class="pp-stat-card"><span>PLATILLO ESTRELLA</span><strong>' + esc(topDish ? topDish.name : 'Sin pedidos') + '</strong><small>' + (topDish ? ('Pedido ' + topDish.qtyNum + (topDish.qtyNum === 1 ? ' vez' : ' veces')) : 'Ordena para descubrirlo') + '</small></div>' +
          '<div class="pp-stat-card"><span>RESTAURANTE FAV.</span><strong>' + esc(topPlace ? topPlace.place : 'Ninguno aún') + '</strong><small>' + (topPlace ? esc(topPlace.visits) : '0 visitas registradas') + '</small></div>' +
          '<div class="pp-stat-card"><span>AMIGOS CROWED</span><strong>' + data.friendsCount + '</strong><small>' + (data.friendsCount > 0 ? 'Conectados contigo' : 'Agrega amigos por @usuario') + '</small></div>' +
        '</div>'
      );
    }

    return (
      '<div class="pp-page-head"><div><h3>Momentos</h3><p>Hitos clave dentro de tu recorrido gastronómico.</p></div></div>' +
      (data.moments.length
        ? '<div class="pp-timeline">' +
            data.moments.map(function (m) {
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
        : '<p class="pp-policy-note">Tu línea del tiempo comenzará cuando crees tu cuenta o realices tu primera visita.</p>')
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
    var tbCode = authProf ? (authProf.passportCode || 'CRW-000000') : 'SIN PASAPORTE';
    var tbUser = authProf ? (authProf.username || '@comensal') : '@invitado';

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

  window.togglePassportDishFav = function (dishId) {
    var map = loadFavDishesMap();
    map[dishId] = !map[dishId];
    saveFavDishesMap(map);
    renderPassportModal();
  };

  window.previewPassportCosmetic = function (type, key) {
    if (type === 'frame' && typeof window.setDemoProfileFrame === 'function') {
      window.setDemoProfileFrame(key);
    } else if (type === 'banner' && typeof window.setDemoProfileBanner === 'function') {
      window.setDemoProfileBanner(key);
    }
    if (typeof showToast === 'function') {
      showToast('Aplicado en la vista previa de tu perfil');
    }
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) {
      window.closeCrowedPassportModal();
    }
  });
})();
