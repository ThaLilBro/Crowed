(function () {
  'use strict';

  var CP_SVG = {
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3 1.7-1.1 3.2 1.1 3.2-3 1.7-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3-1.7 1.1-3.2-1.1-3.2 3-1.7.9-3.3 3.4.5L12 2z"/><polyline points="9 12 11 14 15 10"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8l-2 10z"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 0 1 16 0H4z"/><line x1="3" y1="14.5" x2="21" y2="14.5"/><path d="M5 17.5h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/></svg>',
    taco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16a9 9 0 0 1 18 0H3z"/><path d="M7 16a5 5 0 0 1 10 0"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/></svg>',
    cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v8H4z"/><path d="M4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/><line x1="12" y1="7" x2="12" y2="12"/><circle cx="12" cy="5" r="1.2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c2.5 3.5 6 6.2 6 11a6 6 0 1 1-12 0c0-2.5 1.2-4.7 2.8-6.4.2 1.7 1.1 2.7 2.2 3.2C10.5 7.4 11 4.6 12 2z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    passport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><line x1="8.5" y1="10.5" x2="15.5" y2="10.5"/><line x1="8" y1="17.5" x2="16" y2="17.5"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16"/><path d="M12 10v10"/><path d="M8 20h8"/><path d="M6 10l1.5-4h9L18 10"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.2 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.2 1.1-2.3 1.1-2.4-.1 0-2.2-.9-2.2-3.2zM14.4 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z"/></svg>',
    google: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.9h5a4.3 4.3 0 0 1-1.9 2.8v2.3h3c1.8-1.6 2.9-4 2.9-7z"/><path d="M12 21c2.5 0 4.6-.8 6.1-2.2l-3-2.3c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H3.8v2.4A9 9 0 0 0 12 21z"/><path d="M6.9 13.6a5.4 5.4 0 0 1 0-3.2V8H3.8a9 9 0 0 0 0 8l3.1-2.4z"/><path d="M12 6.6c1.4 0 2.6.5 3.6 1.4l2.7-2.7A9 9 0 0 0 3.8 8l3.1 2.4c.7-2.2 2.7-3.8 5.1-3.8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 5.2L19 10l-5 1.8L12 17l-2-5.2L5 10l5-1.8L12 3z"/></svg>'
  };

  var VENUE_META = {
    'escandon': { name: 'Escandón', cuisine: 'Tacos y Hot Dogs' },
    'tacos-rey': { name: 'Tacos Rey', cuisine: 'Taquería Tradicional' },
    'cafe-onda': { name: 'Café Onda', cuisine: 'Café de Especialidad' },
    'bistro-roma': { name: 'Bistro Roma', cuisine: 'Fuego & Brasa' },
    'ramen-ko': { name: 'Ramen Kō', cuisine: 'Izakaya Nocturno' },
    'barra-pacifico': { name: 'Barra Pacífico', cuisine: 'Aguachile & Tostadas' }
  };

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

  function computeUsualOrderFromHistory() {
    var counts = {};
    var pool = [];
    if (typeof orders !== 'undefined' && Array.isArray(orders)) pool = pool.concat(orders);
    if (typeof completedOrders !== 'undefined' && Array.isArray(completedOrders)) pool = pool.concat(completedOrders);
    var myIds = (typeof myOrderIds !== 'undefined' && myOrderIds && typeof myOrderIds.has === 'function') ? myOrderIds : null;
    pool.forEach(function (o) {
      if (!o || !Array.isArray(o.items)) return;
      if (!myIds || myIds.size === 0 || !myIds.has(o.id)) return;
      o.items.forEach(function (it) {
        if (!it || !it.name) return;
        counts[it.name] = (counts[it.name] || 0) + (it.qty || 1);
      });
    });
    var bestName = null;
    var bestQty = 0;
    Object.keys(counts).forEach(function (name) {
      if (counts[name] > bestQty) {
        bestQty = counts[name];
        bestName = name;
      }
    });
    if (!bestName) return null;
    return {
      name: bestName,
      note: 'Pedido ' + bestQty + (bestQty === 1 ? ' vez' : ' veces'),
      img: 'assets/escandon-hero-logo.jpg'
    };
  }

  function getRealUserActivity() {
    var vMap = readVerifiedVisits();
    var visitsTotal = 0;
    var distinctPlaces = 0;
    var maxPlaceVisits = 0;
    var favorites = [];

    Object.keys(vMap).forEach(function (slug) {
      var entry = vMap[slug];
      var cnt = entry && typeof entry.count === 'number' ? entry.count : (entry ? 1 : 0);
      if (cnt > 0) {
        visitsTotal += cnt;
        distinctPlaces += 1;
        if (cnt > maxPlaceVisits) maxPlaceVisits = cnt;
        var meta = VENUE_META[slug] || { name: slug, cuisine: 'Restaurante Crowed' };
        favorites.push({ slug: slug, name: meta.name, cuisine: meta.cuisine, visits: cnt });
      }
    });
    favorites.sort(function (a, b) { return b.visits - a.visits; });

    var friendsCount = (window.CrowedFriends && typeof window.CrowedFriends.getCounts === 'function')
      ? (window.CrowedFriends.getCounts().friends || 0)
      : 0;

    var allBadges = [
      { label: 'Explorador', sub: visitsTotal >= 1 ? '1+ visita' : '0 / 1 visita', icon: 'compass', unlocked: visitsTotal >= 1 },
      { label: 'Comensal', sub: visitsTotal >= 5 ? '5+ visitas' : visitsTotal + ' / 5 visitas', icon: 'star', unlocked: visitsTotal >= 5 },
      { label: 'Gourmet', sub: visitsTotal >= 15 ? '15+ visitas' : visitsTotal + ' / 15 visitas', icon: 'crown', unlocked: visitsTotal >= 15 },
      { label: 'Leyenda', sub: visitsTotal >= 30 ? '30+ visitas' : visitsTotal + ' / 30', icon: 'spark', unlocked: visitsTotal >= 30 },
      { label: 'Ruta Local', sub: distinctPlaces >= 2 ? '2+ lugares' : distinctPlaces + ' / 2 lugares', icon: 'mapPin', unlocked: distinctPlaces >= 2 },
      { label: 'Anfitrión', sub: friendsCount >= 1 ? '1+ amigo' : '0 / 1 amigo', icon: 'users', unlocked: friendsCount >= 1 },
      { label: 'Fiel al Lugar', sub: maxPlaceVisits >= 5 ? '5 en un lugar' : maxPlaceVisits + ' / 5 en un lugar', icon: 'heart', unlocked: maxPlaceVisits >= 5 },
      { label: 'Primera Mesa', sub: visitsTotal >= 1 ? 'Completado' : 'Haz tu 1ra orden', icon: 'taco', unlocked: visitsTotal >= 1 },
      { label: 'Café Lover', sub: 'Próximamente', icon: 'coffee', unlocked: false },
      { label: 'Dulce Final', sub: 'Próximamente', icon: 'cake', unlocked: false },
      { label: 'Noctámbulo', sub: 'Cenas +21h', icon: 'moon', unlocked: false },
      { label: 'Generoso', sub: 'Cuenta compartida', icon: 'gift', unlocked: false }
    ];

    var unlockedCount = allBadges.filter(function (b) { return b.unlocked; }).length;
    var pinnedBadges = allBadges.filter(function (b) { return b.unlocked; }).slice(0, 3).map(function (b, idx) {
      return {
        label: b.label,
        icon: b.icon,
        tone: idx === 0 ? 'gold' : (idx === 1 ? 'dark' : 'slate')
      };
    });

    return {
      visitsTotal: visitsTotal,
      cuisinesCount: distinctPlaces,
      streakWeeks: visitsTotal >= 1 ? 1 : 0,
      stampsUnlocked: distinctPlaces,
      favorites: favorites,
      friendsCount: friendsCount,
      allBadges: allBadges,
      unlockedBadgeCount: unlockedCount,
      pinnedBadges: pinnedBadges,
      seasonalBadges: [],
      usualOrder: computeUsualOrderFromHistory()
    };
  }

  var GUEST_EMPTY_PROFILE = {
    displayName: 'Tu perfil Crowed',
    username: '@invitado',
    memberSince: 'Hoy',
    verified: false,
    title: 'Nuevo en Crowed',
    bio: '',
    passportCode: 'SIN PASAPORTE',
    streakWeeks: 0,
    visitsTotal: 0,
    cuisinesCount: 0,
    loyaltyRingPct: 0,
    loyaltyPoints: 0,
    loyaltyGoal: 500,
    loyaltyTier: 'Nuevo miembro',
    loyaltyStamps: 0,
    loyaltyStampsMax: 5,
    usualOrder: null,
    favoriteTable: '',
    birthday: '',
    tastes: [],
    allergies: [],
    socials: []
  };

  var previewState = {
    theme: 'obsidian',
    frame: 'classic',
    banner: 'escandon',
    avatarMode: 'crow',
    isPublic: true,
    venueFilter: 'all'
  };

  var isProfileOpen = false;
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

  function getRestaurantName() {
    if (typeof getActiveTenantProfile === 'function') {
      var p = getActiveTenantProfile();
      if (p && p.name) return p.name;
    }
    return 'Escandon';
  }

  function getAuthProfile() {
    if (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function') {
      return window.CrowedAuth.getActiveProfile();
    }
    return null;
  }

  function getEffectiveProfile() {
    var authProf = getAuthProfile();
    var act = getRealUserActivity();
    var hasPersonalOrders = (act.visitsTotal > 0) || (typeof myOrderIds !== 'undefined' && myOrderIds && myOrderIds.size > 0);
    var livePts = (hasPersonalOrders && typeof loyaltyProfile !== 'undefined' && loyaltyProfile && typeof loyaltyProfile.points === 'number')
      ? loyaltyProfile.points
      : 0;
    var loyStamps = (hasPersonalOrders && typeof loyaltyProfile !== 'undefined' && loyaltyProfile && typeof loyaltyProfile.stamps === 'number')
      ? loyaltyProfile.stamps
      : 0;
    var loyPts = livePts > 0 ? livePts : 0;
    var loyGoal = 500;
    var loyTier = loyPts >= 600 ? 'Oro VIP' : (loyPts >= 200 ? 'Plata Frecuente' : 'Nuevo miembro');
    var ringPct = loyPts > 0 ? Math.min(100, Math.max(8, Math.round((loyPts / loyGoal) * 100))) : 0;

    if (!authProf) {
      return Object.assign({}, GUEST_EMPTY_PROFILE, {
        isSignedIn: false,
        visitsTotal: act.visitsTotal,
        cuisinesCount: act.cuisinesCount,
        streakWeeks: act.streakWeeks,
        loyaltyPoints: loyPts,
        loyaltyGoal: loyGoal,
        loyaltyTier: loyTier,
        loyaltyStamps: Math.min(5, Math.max(loyStamps, act.visitsTotal)),
        loyaltyRingPct: ringPct,
        usualOrder: act.usualOrder
      });
    }

    return Object.assign({}, GUEST_EMPTY_PROFILE, authProf, {
      isSignedIn: true,
      visitsTotal: Math.max(Number(authProf.visitsCount || 0), act.visitsTotal),
      cuisinesCount: act.cuisinesCount,
      streakWeeks: act.streakWeeks,
      loyaltyPoints: loyPts,
      loyaltyGoal: loyGoal,
      loyaltyTier: loyTier,
      loyaltyStamps: Math.min(5, Math.max(loyStamps, act.visitsTotal)),
      loyaltyRingPct: ringPct,
      usualOrder: act.usualOrder,
      tastes: Array.isArray(authProf.tastes) ? authProf.tastes : [],
      allergies: Array.isArray(authProf.allergies) ? authProf.allergies : []
    });
  }

  function renderAvatarFaceHTML(sizeClass) {
    var prof = getEffectiveProfile();
    var mode = prof.isSignedIn ? (prof.avatarMode || 'letter') : previewState.avatarMode;
    if (mode === 'photo') {
      var photo = (prof.isSignedIn && prof.photoURL) ? prof.photoURL : 'assets/escandon-hero-logo.jpg';
      return '<img src="' + esc(photo) + '" alt="' + esc(prof.displayName || 'Avatar') + '" class="cp-av-photo ' + (sizeClass || '') + '" />';
    }
    if (mode === 'letter') {
      var ch = String(prof.displayName || prof.username || 'C').replace(/^@/, '').charAt(0).toUpperCase() || 'C';
      return '<span class="cp-av-letter ' + (sizeClass || '') + '">' + esc(ch) + '</span>';
    }
    return '<img src="assets/crowed-logo.png?v=20261124v46" alt="' + esc(prof.displayName || 'Crowed') + '" class="cp-av-crow ' + (sizeClass || '') + '" />';
  }

  function syncTopbarAvatar() {
    var prof = getEffectiveProfile();
    var inner = document.getElementById('client-avatar-inner');
    var ring = document.getElementById('client-avatar-ring-prog');
    if (inner) {
      inner.innerHTML = renderAvatarFaceHTML('is-sm');
    }
    if (ring) {
      var circ = 2 * Math.PI * 19;
      var offset = circ * (1 - (prof.loyaltyRingPct || 0) / 100);
      ring.style.strokeDasharray = circ.toFixed(2);
      ring.style.strokeDashoffset = offset.toFixed(2);
    }
  }

  function renderProfileSheetContent() {
    var sheet = document.getElementById('profile-demo-sheet');
    if (!sheet) return;
    var restName = getRestaurantName();
    var prof = getEffectiveProfile();
    var act = getRealUserActivity();
    var isSignedIn = Boolean(prof.isSignedIn);
    var activeTheme = isSignedIn ? (prof.theme || 'obsidian') : previewState.theme;
    var activeFrame = isSignedIn ? (prof.frame || 'classic') : previewState.frame;
    var activeBanner = isSignedIn ? (prof.banner || 'escandon') : previewState.banner;
    var activeAvatarMode = isSignedIn ? (prof.avatarMode || 'letter') : previewState.avatarMode;
    var activePublic = isSignedIn ? (prof.isPublic !== false) : previewState.isPublic;

    sheet.classList.remove('theme-obsidian', 'theme-terracotta', 'theme-sage', 'theme-sapphire');
    sheet.classList.add('theme-' + activeTheme);

    var frameLabels = {
      classic: 'Marco Clásico Crowed',
      gold: 'Marco Oro · Miembro frecuente',
      burger_challenge: 'Marco Reto · Visita Escandón',
      winter: 'Marco Temporada · Edición Invierno'
    };

    var stampsHtml = '';
    for (var s = 1; s <= prof.loyaltyStampsMax; s++) {
      var filled = s <= prof.loyaltyStamps;
      stampsHtml += '<span class="cp-loy-stamp' + (filled ? ' is-filled' : '') + '">' + (filled ? CP_SVG.check : s) + '</span>';
    }

    var loyPct = Math.min(100, Math.round((prof.loyaltyPoints / Math.max(1, prof.loyaltyGoal)) * 100));
    var tastesList = prof.tastes || [];
    var allergiesList = prof.allergies || [];
    var firstInitial = String(prof.displayName || prof.username || 'C').replace(/^@/, '').charAt(0).toUpperCase() || 'C';

    var authBannerTop = !isSignedIn
      ? '<section class="cp-card cp-auth-callout">' +
          '<div class="cp-auth-callout-copy">' +
            '<strong>Guarda tu perfil en Crowed</strong>' +
            '<span>Inicia sesión con Google o correo para conservar tus puntos, alergias, orden habitual y Crowed Passport en cualquier restaurante.</span>' +
          '</div>' +
          '<div class="cp-auth-callout-btns">' +
            '<button type="button" class="cp-auth-btn is-google" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\', { triggerGoogle: true })">' + CP_SVG.google + '<span>Continuar con Google</span></button>' +
            '<button type="button" class="cp-auth-btn is-outline" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'register\')"><span>Crear con correo</span></button>' +
          '</div>' +
        '</section>'
      : '';

    var footerHtml = isSignedIn
      ? '<div class="cp-demo-footer">' +
          '<div class="cp-demo-footer-copy">' +
            '<strong>' + esc(prof.username) + ' · ' + esc(prof.passportCode) + '</strong>' +
            '<span>Sesión iniciada' + (prof.email ? ' como ' + esc(prof.email) : '') + '</span>' +
          '</div>' +
          '<div class="cp-demo-auth-btns">' +
            '<button type="button" class="cp-auth-btn is-outline-dark" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'edit\')">' + CP_SVG.edit + '<span>Editar</span></button>' +
            '<button type="button" class="cp-auth-btn is-danger" onclick="if(window.CrowedAuth)CrowedAuth.signOut()"><span>Salir</span></button>' +
          '</div>' +
        '</div>'
      : '<div class="cp-demo-footer">' +
          '<div class="cp-demo-footer-copy">' +
            '<strong>Crea tu cuenta gratis en Crowed</strong>' +
            '<span>Entra en segundos con Google o tu correo para guardar tu Crowed Passport.</span>' +
          '</div>' +
          '<div class="cp-demo-auth-btns">' +
            '<button type="button" class="cp-auth-btn is-google" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\', { triggerGoogle: true })">' + CP_SVG.google + '<span>Google</span></button>' +
            '<button type="button" class="cp-auth-btn is-apple" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\')"><span>Correo</span></button>' +
          '</div>' +
        '</div>';

    var customBannerStyle = (isSignedIn && prof.bannerURL)
      ? ' style="background-image:linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.45) 100%), url(\'' + esc(prof.bannerURL) + '\');background-size:cover;background-position:center;"'
      : '';

    sheet.innerHTML =
      '<div class="cp-scroll">' +
        '<div class="cp-banner is-ban-' + esc(activeBanner) + '"' + customBannerStyle + '>' +
          (isSignedIn && prof.bannerURL ? '' : '<div class="cp-banner-pattern" aria-hidden="true"></div>') +
          '<div class="cp-banner-top">' +
            '<span class="cp-demo-chip">' + (isSignedIn ? 'CUENTA CROWED ACTIVA' : 'VISTA PREVIA · INVITADO') + '</span>' +
            '<div class="cp-banner-btns">' +
              '<button type="button" class="cp-circle-btn" onclick="triggerDemoProfileAction(\'share\')" aria-label="Compartir tarjeta de perfil" title="Compartir tarjeta">' + CP_SVG.share + '</button>' +
              '<button type="button" class="cp-circle-btn" onclick="triggerDemoProfileAction(\'edit\')" aria-label="Editar perfil" title="Editar perfil">' + CP_SVG.edit + '</button>' +
              '<button type="button" class="cp-circle-btn" onclick="closeClientProfileDemo()" aria-label="Cerrar perfil">' + CP_SVG.close + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="cp-identity-wrap">' +
          '<div class="cp-avatar-hero-row">' +
            '<div class="cp-avatar-frame is-frame-' + esc(activeFrame) + '">' +
              '<div class="cp-avatar-hero-inner">' + renderAvatarFaceHTML('is-lg') + '</div>' +
            '</div>' +
            '<button type="button" class="cp-privacy-pill" onclick="toggleDemoProfilePrivacy()">' +
              (activePublic ? CP_SVG.globe : CP_SVG.lock) +
              '<span>' + (activePublic ? 'Perfil público' : 'Perfil privado') + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="cp-name-row">' +
            '<h2 class="cp-display-name">' + esc(prof.displayName) + '</h2>' +
            (prof.verified && isSignedIn ? '<span class="cp-verified-ico" title="Cuenta verificada">' + CP_SVG.verified + '</span>' : '') +
            (isSignedIn && ['yvglezz@gmail.com', 'yvglezzz@gmail.com'].indexOf(String(prof.email || '').trim().toLowerCase()) !== -1
              ? '<span class="cp-founder-ico" title="Desarrollador y Fundador de Crowed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg></span>'
              : '') +
          '</div>' +
          '<div class="cp-handle-row">' +
            '<strong>' + esc(prof.username) + '</strong>' +
            '<span class="cp-dot">·</span>' +
            '<span>Miembro desde ' + esc(prof.memberSince) + '</span>' +
          '</div>' +

          '<div class="cp-title-badge">' + CP_SVG.taco + '<span>' + esc(prof.title) + '</span></div>' +
          (prof.bio ? '<p class="cp-bio">' + esc(prof.bio) + '</p>' : '') +

          (act.pinnedBadges.length
            ? '<div class="cp-pinned-row">' +
                act.pinnedBadges.map(function (b) {
                  return '<span class="cp-pin-badge is-' + esc(b.tone) + '">' + CP_SVG[b.icon] + '<span>' + esc(b.label) + '</span></span>';
                }).join('') +
              '</div>'
            : '') +

          '<div class="cp-metrics-bar">' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val">' + CP_SVG.flame + '<strong>' + prof.streakWeeks + ' sem.</strong></div>' +
              '<span>Racha activa</span>' +
            '</div>' +
            '<div class="cp-metric-sep"></div>' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val"><strong>' + prof.visitsTotal + '</strong></div>' +
              '<span>Visitas</span>' +
            '</div>' +
            '<div class="cp-metric-sep"></div>' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val"><strong>' + prof.cuisinesCount + '</strong></div>' +
              '<span>Cocinas</span>' +
            '</div>' +
          '</div>' +

          '<div class="cp-quick-passport-row">' +
            '<button type="button" class="cp-passport-cta" onclick="if(typeof openCrowedPassportModal===\'function\'){closeClientProfileDemo();openCrowedPassportModal(\'cover\');}">' +
              '<span>Crowed Passport · <strong>' + esc(prof.passportCode || 'CRW-000000') + '</strong></span>' +
              '<span class="cp-pp-arrow">Ver sellos →</span>' +
            '</button>' +
          '</div>' +

          '<div class="cp-venue-filters" role="group" aria-label="Tus restaurantes">' +
            [
              { id: 'all', label: 'Todos' },
              { id: 'live', label: 'Activos' },
              { id: 'saved', label: 'Por probar' },
              { id: 'following', label: 'Siguiendo' },
              { id: 'favorites', label: 'Favoritos' }
            ].map(function (c) {
              var active = previewState.venueFilter === c.id;
              return '<button type="button" class="cp-vfilter-chip' + (active ? ' active' : '') + '" onclick="window.setProfileVenueFilter(\'' + c.id + '\')">' + esc(c.label) + '</button>';
            }).join('') +
          '</div>' +
          (function () {
            var vf = previewState.venueFilter || 'all';
            var saved = (window.CrowedDiscover && typeof window.CrowedDiscover.getSavedSlugs === 'function')
              ? window.CrowedDiscover.getSavedSlugs() : [];
            var fol = (window.CrowedDiscover && typeof window.CrowedDiscover.getFollowedSlugs === 'function')
              ? window.CrowedDiscover.getFollowedSlugs() : [];
            var allV = [
              { slug: 'escandon', name: 'Escandón', sub: 'Tacos y Hot Dogs · En vivo', live: true, fav: false },
              { slug: 'tacos-rey', name: 'Tacos Rey', sub: 'Roma Norte · Pronto', live: false, fav: false },
              { slug: 'cafe-onda', name: 'Café Onda', sub: 'Col. Juárez · Pronto', live: false, fav: false }
            ];
            var shown = allV.filter(function (v) {
              if (vf === 'live') return v.live;
              if (vf === 'saved') return saved.indexOf(v.slug) !== -1;
              if (vf === 'following') return fol.indexOf(v.slug) !== -1;
              if (vf === 'favorites') return v.fav;
              return true;
            });
            if (!shown.length) {
              return '<div class="cp-vfilter-empty">Sin lugares en esta categoría todavía. Explora <strong>Discover</strong> para guardar tus favoritos.</div>';
            }
            return '<div class="cp-vfilter-list">' +
              shown.map(function (v) {
                var clk = v.live
                  ? 'closeClientProfileDemo();if(typeof openRestaurantFromHub===\'function\')openRestaurantFromHub(\'' + esc(v.slug) + '\');'
                  : 'if(typeof showToast===\'function\')showToast(\'' + esc(v.name) + ' llega pronto a Crowed\');';
                return '<button type="button" class="cp-vfilter-item" onclick="' + clk + '">' +
                  '<strong>' + esc(v.name) + '</strong><span>' + esc(v.sub) + '</span>' +
                '</button>';
              }).join('') +
            '</div>';
          })() +
        '</div>' +

        '<div class="cp-body">' +
          authBannerTop +
          '<section class="cp-card cp-loyalty-card">' +
            '<div class="cp-loy-head">' +
              '<div>' +
                '<span class="cp-loy-kicker">TARJETA DE LEALTAD · RESTAURANTE ACTUAL</span>' +
                '<h3 class="cp-loy-rest">' + esc(restName) + '</h3>' +
              '</div>' +
              '<span class="cp-loy-tier">' + esc(prof.loyaltyTier) + '</span>' +
            '</div>' +
            '<div class="cp-loy-pts-row">' +
              '<strong>' + prof.loyaltyPoints + ' <span>/ ' + prof.loyaltyGoal + ' pts</span></strong>' +
              '<span class="cp-loy-pct">' + loyPct + '%</span>' +
            '</div>' +
            '<div class="cp-loy-bar"><div class="cp-loy-fill" style="width:' + loyPct + '%"></div></div>' +
            '<div class="cp-loy-stamps">' + stampsHtml + '</div>' +
            '<p class="cp-loy-foot">Próxima recompensa: <strong>Taco o Hot dog gratis</strong> · Canjea tus puntos al pagar.</p>' +
          '</section>' +

          '<section class="cp-card cp-passport-teaser" onclick="if(typeof openCrowedPassportModal===\'function\'){openCrowedPassportModal(\'cover\');}else{triggerDemoProfileAction(\'passport\');}">' +
            '<div class="cp-pp-left">' +
              '<span class="cp-pp-ico">' + CP_SVG.passport + '</span>' +
              '<div>' +
                '<span class="cp-pp-code">' + esc(prof.passportCode) + '</span>' +
                '<strong>Crowed Passport</strong>' +
                '<p>' + act.stampsUnlocked + (act.stampsUnlocked === 1 ? ' sello' : ' sellos') + ' · ' + act.cuisinesCount + (act.cuisinesCount === 1 ? ' cocina' : ' cocinas') + ' · Tu historial</p>' +
              '</div>' +
            '</div>' +
            '<span class="cp-pp-arrow" aria-hidden="true">→</span>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head">' +
              '<h4>Personalización del perfil</h4>' +
              '<span class="cp-mini-tag">' + (isSignedIn ? 'Guardado en cuenta' : 'Vista previa') + '</span>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Tema de color</span>' +
              '<div class="cp-swatch-row">' +
                '<button type="button" class="cp-swatch is-obsidian' + (activeTheme === 'obsidian' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'obsidian\')">Obsidiana</button>' +
                '<button type="button" class="cp-swatch is-terracotta' + (activeTheme === 'terracotta' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'terracotta\')">Terracota</button>' +
                '<button type="button" class="cp-swatch is-sage' + (activeTheme === 'sage' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'sage\')">Salvia</button>' +
                '<button type="button" class="cp-swatch is-sapphire' + (activeTheme === 'sapphire' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'sapphire\')">Zafiro</button>' +
              '</div>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Marco exclusivo (por reto o temporada)</span>' +
              '<div class="cp-pill-row">' +
                '<button type="button" class="cp-opt-pill' + (activeFrame === 'classic' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'classic\')">Clásico</button>' +
                '<button type="button" class="cp-opt-pill' + (activeFrame === 'gold' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'gold\')">Oro · 5 visitas</button>' +
                '<button type="button" class="cp-opt-pill' + (activeFrame === 'burger_challenge' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'burger_challenge\')">Reto Local</button>' +
                '<button type="button" class="cp-opt-pill' + (activeFrame === 'winter' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'winter\')">Invierno</button>' +
              '</div>' +
              '<p class="cp-frame-hint">' + esc(frameLabels[activeFrame] || '') + '</p>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Banner y estilo de avatar</span>' +
              '<div class="cp-pill-row">' +
                '<button type="button" class="cp-opt-pill' + (activeBanner === 'escandon' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'escandon\')">Banner Terracota</button>' +
                '<button type="button" class="cp-opt-pill' + (activeBanner === 'midnight' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'midnight\')">Medianoche</button>' +
                '<button type="button" class="cp-opt-pill' + (activeBanner === 'botanical' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'botanical\')">Botánico</button>' +
              '</div>' +
              '<div class="cp-pill-row" style="margin-top:6px;">' +
                '<button type="button" class="cp-opt-pill' + (activeAvatarMode === 'crow' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'crow\')">Avatar Cuervo</button>' +
                '<button type="button" class="cp-opt-pill' + (activeAvatarMode === 'letter' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'letter\')">Inicial ' + esc(firstInitial) + '</button>' +
                '<button type="button" class="cp-opt-pill' + (activeAvatarMode === 'photo' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'photo\')">Foto</button>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Mi estilo en mesa</h4></div>' +
            (prof.usualOrder
              ? '<div class="cp-usual-box">' +
                  '<img src="' + esc(prof.usualOrder.img) + '" alt="Orden habitual" />' +
                  '<div>' +
                    '<span class="cp-mini-kicker">MI ORDEN DE SIEMPRE</span>' +
                    '<strong>' + esc(prof.usualOrder.name) + '</strong>' +
                    '<span>' + esc(prof.usualOrder.note) + '</span>' +
                  '</div>' +
                '</div>'
              : '<div class="cp-usual-box">' +
                  '<div>' +
                    '<span class="cp-mini-kicker">MI ORDEN DE SIEMPRE</span>' +
                    '<strong>Sin historial todavía</strong>' +
                    '<span>Aquí aparecerá tu platillo favorito al ordenar.</span>' +
                  '</div>' +
                '</div>') +
            '<div class="cp-detail-grid">' +
              '<div class="cp-detail-item">' + CP_SVG.table + '<div><span>Mesa y zona favorita</span><strong>' + esc(prof.favoriteTable || 'Sin definir') + '</strong></div></div>' +
              '<div class="cp-detail-item">' + CP_SVG.gift + '<div><span>Cumpleaños</span><strong>' + esc(prof.birthday || 'Sin definir') + '</strong></div></div>' +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Gustos, alergias y especificaciones</h4></div>' +
            '<span class="cp-custom-lbl">Cocinas y favoritos</span>' +
            '<div class="cp-tag-cloud">' +
              (tastesList.length ? tastesList.map(function (t) { return '<span class="cp-tag">' + esc(t) + '</span>'; }).join('') : '<span class="cp-tag">Sin preferencias guardadas</span>') +
            '</div>' +
            '<span class="cp-custom-lbl" style="margin-top:10px;">Alergias y restricciones</span>' +
            '<div class="cp-tag-cloud">' +
              (allergiesList.length ? allergiesList.map(function (a) { return '<span class="cp-tag is-alert">' + CP_SVG.shield + '<span>' + esc(a) + '</span></span>'; }).join('') : '<span class="cp-tag">Sin alergias registradas</span>') +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head">' +
              '<h4>Insignias y logros</h4>' +
              '<span class="cp-mini-tag">' + act.unlockedBadgeCount + ' / ' + act.allBadges.length + '</span>' +
            '</div>' +
            '<div class="cp-badge-grid">' +
              act.allBadges.map(function (b) {
                return '<div class="cp-badge-tile' + (b.unlocked ? '' : ' is-locked') + '">' +
                  '<span class="cp-bt-ico">' + CP_SVG[b.icon] + '</span>' +
                  '<strong>' + esc(b.label) + '</strong>' +
                  '<span>' + esc(b.sub) + '</span>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Favoritos, lista y amigos</h4></div>' +
            '<span class="cp-custom-lbl">Restaurantes visitados</span>' +
            '<div class="cp-fav-list">' +
              (act.favorites.length
                ? act.favorites.map(function (f) {
                    return '<div class="cp-fav-row">' +
                      '<div><strong>' + esc(f.name) + '</strong><span>' + esc(f.cuisine) + '</span></div>' +
                      '<span class="cp-fav-visits">' + f.visits + (f.visits === 1 ? ' visita' : ' visitas') + '</span>' +
                    '</div>';
                  }).join('')
                : '<span class="cp-tag">Aún sin visitas registradas</span>') +
            '</div>' +
            (function () {
              if (!window.CrowedDiscover || typeof window.CrowedDiscover.getSavedSlugs !== 'function') return '';
              var saved = window.CrowedDiscover.getSavedSlugs();
              if (!saved.length) return '';
              var venues = typeof window.CrowedDiscover.getAllVenues === 'function' ? window.CrowedDiscover.getAllVenues() : [];
              return '<span class="cp-custom-lbl" style="margin-top:10px;">Por probar (Discover)</span>' +
                '<div class="cp-tag-cloud">' +
                  saved.map(function (slug) {
                    var v = venues.find(function (x) { return x.slug === slug; });
                    return '<span class="cp-tag">' + esc(v ? v.name : slug) + '</span>';
                  }).join('') +
                '</div>';
            })() +
            '<span class="cp-custom-lbl" style="margin-top:10px;">Amigos en Crowed</span>' +
            '<div class="cp-tag-cloud">' +
              (function () {
                if (isSignedIn && window.CrowedFriends && typeof window.CrowedFriends.getState === 'function') {
                  var fList = window.CrowedFriends.getState().friends || [];
                  if (fList.length) {
                    return fList.map(function (f) {
                      return '<span class="cp-tag"><strong>' + esc(f.username) + '</strong> · ' + esc(f.displayName) + '</span>';
                    }).join('');
                  }
                  return '<button type="button" class="cp-tag" onclick="closeClientProfileDemo();if(typeof openCrowedHub===\'function\'){openCrowedHub();}if(window.CrowedHub){CrowedHub.setTab(\'friends\');}">Agregar amigos por @usuario</button>';
                }
                return '<button type="button" class="cp-tag" onclick="if(window.CrowedAuth){CrowedAuth.openModal(\'login\');}">Inicia sesión para agregar amigos</button>';
              })() +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +

      footerHtml;
  }

  function computeMorphVars(sheet) {
    if (!sheet) return;
    var btn = document.getElementById('btn-client-avatar');
    var btnRect = btn ? btn.getBoundingClientRect() : null;
    if (!btnRect || btnRect.width === 0) {
      var hubBtn = document.getElementById('chub-hero-avatar');
      btnRect = hubBtn ? hubBtn.getBoundingClientRect() : null;
    }
    if (!btnRect || btnRect.width === 0) {
      sheet.style.setProperty('--cp-morph-dx', '0px');
      sheet.style.setProperty('--cp-morph-dy', '0px');
      return;
    }
    var btnCx = btnRect.left + btnRect.width / 2;
    var btnCy = btnRect.top + btnRect.height / 2;
    var sheetCx = window.innerWidth / 2;
    var sheetCy = window.innerHeight / 2;
    sheet.style.setProperty('--cp-morph-dx', Math.round(btnCx - sheetCx) + 'px');
    sheet.style.setProperty('--cp-morph-dy', Math.round(btnCy - sheetCy) + 'px');
  }

  window.openClientProfileDemo = function () {
    if (typeof closeAppMenuDrawer === 'function') closeAppMenuDrawer();
    if (typeof closeHeaderInfoSheet === 'function') closeHeaderInfoSheet();
    var ov = document.getElementById('profile-demo-overlay');
    var sheet = document.getElementById('profile-demo-sheet');
    if (!ov || !sheet) return;
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    renderProfileSheetContent();
    ov.classList.remove('hidden');
    sheet.classList.remove('hidden', 'is-closing');
    sheet.classList.add('is-morph-start');

    computeMorphVars(sheet);
    void sheet.offsetWidth;

    ov.classList.add('open');
    sheet.classList.remove('is-morph-start');
    sheet.classList.add('open');
    isProfileOpen = true;
  };

  window.closeClientProfileDemo = function () {
    var ov = document.getElementById('profile-demo-overlay');
    var sheet = document.getElementById('profile-demo-sheet');
    if (!ov || !sheet || !isProfileOpen) return;

    computeMorphVars(sheet);
    ov.classList.remove('open');
    sheet.classList.remove('open');
    sheet.classList.add('is-closing');
    isProfileOpen = false;

    closeTimer = setTimeout(function () {
      ov.classList.add('hidden');
      sheet.classList.add('hidden');
      sheet.classList.remove('is-closing');
      closeTimer = null;
    }, 320);
  };

  window.setDemoProfileTheme = function (theme) {
    var next = ['obsidian', 'terracotta', 'sage', 'sapphire'].indexOf(theme) !== -1 ? theme : 'obsidian';
    previewState.theme = next;
    if (getAuthProfile() && window.CrowedAuth) {
      window.CrowedAuth.saveProfilePatch({ theme: next });
      return;
    }
    renderProfileSheetContent();
  };

  window.setDemoProfileFrame = function (frame) {
    var next = ['classic', 'gold', 'burger_challenge', 'winter'].indexOf(frame) !== -1 ? frame : 'gold';
    previewState.frame = next;
    if (getAuthProfile() && window.CrowedAuth) {
      window.CrowedAuth.saveProfilePatch({ frame: next });
      return;
    }
    renderProfileSheetContent();
  };

  window.setDemoProfileBanner = function (banner) {
    var next = ['escandon', 'midnight', 'botanical'].indexOf(banner) !== -1 ? banner : 'escandon';
    previewState.banner = next;
    if (getAuthProfile() && window.CrowedAuth) {
      window.CrowedAuth.saveProfilePatch({ banner: next });
      return;
    }
    renderProfileSheetContent();
  };

  window.setDemoProfileAvatarStyle = function (mode) {
    var next = ['crow', 'letter', 'photo'].indexOf(mode) !== -1 ? mode : 'crow';
    previewState.avatarMode = next;
    if (getAuthProfile() && window.CrowedAuth) {
      window.CrowedAuth.saveProfilePatch({ avatarMode: next });
      return;
    }
    syncTopbarAvatar();
    renderProfileSheetContent();
  };

  window.toggleDemoProfilePrivacy = function () {
    var prof = getAuthProfile();
    if (prof && window.CrowedAuth) {
      var nextVal = !(prof.isPublic !== false);
      window.CrowedAuth.saveProfilePatch({ isPublic: nextVal });
      if (typeof showToast === 'function') {
        showToast(nextVal ? 'Perfil público guardado' : 'Perfil privado guardado');
      }
      return;
    }
    previewState.isPublic = !previewState.isPublic;
    renderProfileSheetContent();
    if (typeof showToast === 'function') {
      showToast(previewState.isPublic ? 'Vista previa: Perfil público' : 'Vista previa: Perfil privado');
    }
  };

  window.triggerDemoProfileAction = function (kind) {
    var prof = getAuthProfile();
    if (kind === 'edit') {
      if (window.CrowedAuth) {
        window.CrowedAuth.openModal(prof ? 'edit' : 'login');
        return;
      }
    }
    if (kind === 'auth') {
      if (window.CrowedAuth) {
        window.CrowedAuth.openModal('login');
        return;
      }
    }
    if (kind === 'share') {
      var eff = getEffectiveProfile();
      var shareTxt = eff.displayName + ' (' + eff.username + ') · Crowed Passport ' + eff.passportCode;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(shareTxt).catch(function () {});
      }
      if (typeof showToast === 'function') {
        showToast('Tarjeta copiada: ' + eff.username);
      }
      return;
    }
    var msgs = {
      passport: 'Crowed Passport',
      social: 'Vinculación de redes disponible al editar cuenta'
    };
    if (typeof showToast === 'function') {
      showToast(msgs[kind] || 'Crowed');
    }
  };

  window.setProfileVenueFilter = function (filterId) {
    previewState.venueFilter = filterId || 'all';
    renderProfileSheetContent();
  };

  window.refreshCrowedProfileUI = function () {
    syncTopbarAvatar();
    if (isProfileOpen) {
      renderProfileSheetContent();
    }
  };

  function bootProfileDemo() {
    syncTopbarAvatar();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isProfileOpen) {
        window.closeClientProfileDemo();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootProfileDemo);
  } else {
    bootProfileDemo();
  }
})();
