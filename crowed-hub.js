(function () {
  'use strict';

  var CH_SVG = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.4" y2="16.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3 1.7-1.1 3.2 1.1 3.2-3 1.7-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3-1.7 1.1-3.2-1.1-3.2 3-1.7.9-3.3 3.4.5L12 2z"/><polyline points="9 12 11 14 15 10"/></svg>',
    hammer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    stamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="10.5" r="3"/><line x1="8" y1="16.5" x2="16" y2="16.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M4 16v3a1 1 0 0 0 1 1h3"/><path d="M16 20h3a1 1 0 0 0 1-1v-3"/><rect x="7.5" y="7.5" width="3.5" height="3.5" rx="0.5"/><rect x="13" y="7.5" width="3.5" height="3.5" rx="0.5"/><rect x="7.5" y="13" width="3.5" height="3.5" rx="0.5"/><path d="M13 13h2v2h-2z"/><path d="M15.5 15.5H17V17h-1.5z"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',
    passport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="10.5" r="3.4"/><line x1="8.5" y1="10.5" x2="15.5" y2="10.5"/><line x1="8" y1="17.2" x2="16" y2="17.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="18.5" r="1.5"/></svg>',
    torch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    flipCamera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-15.5-6.3L3 8"/><polyline points="3 3 3 8 8 8"/><path d="M3 12a9 9 0 0 0 15.5 6.3L21 16"/><polyline points="21 21 21 16 16 16"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>',
    userCheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    discover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><line x1="12" y1="3" x2="12" y2="9.8"/><line x1="12" y1="14.2" x2="12" y2="21"/><line x1="4.2" y1="7.5" x2="10.1" y2="10.9"/><line x1="13.9" y1="13.1" x2="19.8" y2="16.5"/><line x1="19.8" y1="7.5" x2="13.9" y2="10.9"/><line x1="10.1" y1="13.1" x2="4.2" y2="16.5"/></svg>'
  };

  var HUB_VENUES = [
    {
      slug: 'escandon',
      name: 'Escandón',
      cuisine: 'Tacos y Hot Dogs',
      zone: 'CDMX · Condesa / Escandón',
      tag: 'EN VIVO',
      live: true,
      favorite: false,
      nearby: true,
      visits: 'Col. Escandón',
      image: 'assets/escandon-hero-logo.jpg',
      posterWord: 'TACOS',
      gradient: 'linear-gradient(155deg, #271810 0%, #110c0a 100%)'
    },
    {
      slug: 'tacos-rey',
      name: 'Tacos Rey',
      cuisine: 'Taquería Tradicional',
      zone: 'CDMX · Roma Norte',
      tag: 'PRONTO',
      live: false,
      favorite: false,
      nearby: true,
      visits: 'Roma Norte',
      image: '',
      posterWord: 'AL PASTOR',
      gradient: 'linear-gradient(155deg, #3c180f 0%, #170d0a 56%, #0b0b0e 100%)'
    },
    {
      slug: 'cafe-onda',
      name: 'Café Onda',
      cuisine: 'Café de Especialidad',
      zone: 'CDMX · Juárez',
      tag: 'PRONTO',
      live: false,
      favorite: false,
      nearby: true,
      visits: 'Col. Juárez',
      image: '',
      posterWord: 'ESPRESSO',
      gradient: 'linear-gradient(155deg, #1b2d2b 0%, #0d1617 58%, #090b0d 100%)'
    },
    {
      slug: 'bistro-roma',
      name: 'Bistro Roma',
      cuisine: 'Fuego & Brasa',
      zone: 'CDMX · Roma Sur',
      tag: 'PRONTO',
      live: false,
      favorite: false,
      nearby: true,
      visits: 'Roma Sur',
      image: '',
      posterWord: 'BRASA',
      gradient: 'linear-gradient(155deg, #281e2c 0%, #141018 58%, #09090d 100%)'
    },
    {
      slug: 'ramen-ko',
      name: 'Ramen Kō',
      cuisine: 'Izakaya Nocturno',
      zone: 'CDMX · Cuauhtémoc',
      tag: 'PRONTO',
      live: false,
      favorite: false,
      nearby: false,
      visits: 'Cuauhtémoc',
      image: '',
      posterWord: 'TONKOTSU',
      gradient: 'linear-gradient(155deg, #162438 0%, #0d1420 58%, #09090d 100%)'
    },
    {
      slug: 'barra-pacifico',
      name: 'Barra Pacífico',
      cuisine: 'Aguachile & Tostadas',
      zone: 'CDMX · Narvarte',
      tag: 'PRONTO',
      live: false,
      favorite: false,
      nearby: false,
      visits: 'Narvarte',
      image: '',
      posterWord: 'MARISCOS',
      gradient: 'linear-gradient(155deg, #12313b 0%, #0b1920 58%, #09090d 100%)'
    }
  ];

  function getVerifiedVisitsMap() {
    try {
      var raw = localStorage.getItem('crowed_verified_visits_v1');
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function getVerifiedStats() {
    var map = getVerifiedVisitsMap();
    var keys = Object.keys(map);
    var totalVisits = 0;
    var distinct = 0;
    keys.forEach(function (slug) {
      var entry = map[slug];
      var cnt = entry && typeof entry.count === 'number' ? entry.count : (entry ? 1 : 0);
      if (cnt > 0) {
        totalVisits += cnt;
        distinct += 1;
      }
    });
    var escandonCount = (map.escandon && typeof map.escandon.count === 'number')
      ? map.escandon.count
      : (map.escandon ? 1 : 0);
    return {
      map: map,
      totalVisits: totalVisits,
      distinct: distinct,
      escandonCount: escandonCount
    };
  }

  function getDynamicHubStamps(identity) {
    var vs = getVerifiedStats();
    var friendsCount = identity && typeof identity.friendsCount === 'number' ? identity.friendsCount : 0;
    return [
      {
        id: 'escandon',
        title: 'Escandón',
        sub: 'Tacos & Hot Dogs',
        stat: vs.escandonCount + ' / 5 sellos',
        unlocked: vs.escandonCount >= 1,
        word: '01',
        gradient: 'linear-gradient(155deg, #2b1a10 0%, #130d0a 100%)'
      },
      {
        id: 'primer-pedido',
        title: 'Primera Orden',
        sub: 'Tu primer pedido verificado',
        stat: vs.totalVisits >= 1 ? 'Obtenido' : '0 / 1 orden',
        unlocked: vs.totalVisits >= 1,
        word: '02',
        gradient: 'linear-gradient(155deg, #2f2010 0%, #12100b 100%)'
      },
      {
        id: 'ruta-cdmx',
        title: 'Explorador CDMX',
        sub: '3 restaurantes distintos',
        stat: Math.min(vs.distinct, 3) + ' / 3 lugares',
        unlocked: vs.distinct >= 3,
        word: '03',
        gradient: 'linear-gradient(155deg, #1a2234 0%, #0c1018 100%)'
      },
      {
        id: 'anfitrion',
        title: 'Anfitrión',
        sub: 'Conecta 1 amigo en Crowed',
        stat: friendsCount >= 1 ? 'Obtenido' : '0 / 1 amigo',
        unlocked: friendsCount >= 1,
        word: '04',
        gradient: 'linear-gradient(155deg, #182b24 0%, #0b1411 100%)'
      },
      {
        id: 'frecuente',
        title: 'Cliente Frecuente',
        sub: '5 visitas verificadas',
        stat: Math.min(vs.totalVisits, 5) + ' / 5 visitas',
        unlocked: vs.totalVisits >= 5,
        word: '05',
        gradient: 'linear-gradient(155deg, #1c1d22 0%, #0d0e11 100%)'
      },
      {
        id: 'leyenda',
        title: 'Leyenda Crowed',
        sub: '30 visitas totales',
        stat: Math.min(vs.totalVisits, 30) + ' / 30',
        unlocked: vs.totalVisits >= 30,
        word: '06',
        gradient: 'linear-gradient(155deg, #221d24 0%, #0e0c10 100%)'
      }
    ];
  }

  var FRIEND_CARD_GRADIENTS = [
    'linear-gradient(155deg, #23202d 0%, #111017 100%)',
    'linear-gradient(155deg, #192b29 0%, #0d1616 100%)',
    'linear-gradient(155deg, #2e2019 0%, #150f0c 100%)',
    'linear-gradient(155deg, #162438 0%, #0d1420 100%)'
  ];

  var hubState = {
    activeTab: 'restaurants', // 'restaurants' | 'stamps' | 'friends'
    filterByTab: {
      restaurants: 'all',
      stamps: 'all',
      friends: 'friends'
    },
    searchOpen: false,
    searchQuery: '',
    friendLookupQuery: '',
    friendLookupStatus: 'idle', // 'idle' | 'loading' | 'found' | 'not_found' | 'invalid'
    friendLookupResult: null,   // { profile, relation }
    friendDetailUid: '',
    confirmRemoveUid: '',
    scanOpen: false,
    scanTable: '',
    scanVenueCode: '',
    scannerStatus: 'idle',
    scannerMessage: 'Activando cámara...',
    scannerTorchSupported: false,
    scannerTorchOn: false,
    scannerDetectedFlash: false
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSlugTitle(slug) {
    return String(slug || 'Escandón')
      .split(/[-_]+/)
      .filter(Boolean)
      .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
      .join(' ');
  }

  function getInitials(name) {
    var parts = String(name || 'Crowed').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'CR';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getActiveAuthProfile() {
    if (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function') {
      return window.CrowedAuth.getActiveProfile();
    }
    return null;
  }

  function getFriendsData() {
    if (window.CrowedFriends && typeof window.CrowedFriends.getState === 'function') {
      return window.CrowedFriends.getState();
    }
    return { uid: '', isLocal: false, syncing: false, friends: [], incoming: [], outgoing: [] };
  }

  function getHubIdentity() {
    var authProf = getActiveAuthProfile();
    var loy = (typeof window.loyaltyProfile !== 'undefined' && window.loyaltyProfile) ? window.loyaltyProfile : null;
    var vs = getVerifiedStats();
    var fCounts = (window.CrowedFriends && typeof window.CrowedFriends.getCounts === 'function')
      ? window.CrowedFriends.getCounts()
      : { friends: 0, incoming: 0, outgoing: 0 };
    var unlockedStamps = getDynamicHubStamps({ friendsCount: fCounts.friends }).filter(function (s) {
      return s.unlocked;
    }).length;
    var visitsCount = Math.max(
      authProf ? Number(authProf.visitsCount || 0) : 0,
      loy && loy.visits ? Number(loy.visits) : 0,
      vs.totalVisits
    );
    var stampsCount = Math.max(
      authProf ? Number(authProf.stampsCount || 0) : 0,
      loy && loy.stamps ? Number(loy.stamps) : 0,
      unlockedStamps
    );

    if (authProf) {
      return {
        loggedIn: true,
        displayName: authProf.displayName || 'Comensal Crowed',
        username: authProf.username || '@comensal',
        photoURL: authProf.photoURL || '',
        bio: authProf.bio || '',
        passportCode: authProf.passportCode || 'CRW-000000',
        verified: true,
        isFounder: ['yvglezz@gmail.com', 'yvglezzz@gmail.com'].indexOf(String(authProf.email || '').trim().toLowerCase()) !== -1,
        visitsCount: visitsCount,
        stampsCount: stampsCount,
        friendsCount: fCounts.friends,
        incomingCount: fCounts.incoming
      };
    }

    return {
      loggedIn: false,
      displayName: 'Tu perfil Crowed',
      username: '@invitado',
      photoURL: '',
      bio: 'Inicia sesión para reservar tu @usuario único y comenzar tu Pasaporte.',
      passportCode: 'SIN PASAPORTE',
      verified: false,
      visitsCount: visitsCount,
      stampsCount: stampsCount,
      friendsCount: 0,
      incomingCount: 0
    };
  }

  function getActiveOrderRecord() {
    if (typeof activeTrackedOrderId === 'undefined' || !activeTrackedOrderId) return null;
    if (typeof orders === 'undefined' || !Array.isArray(orders)) return null;
    return orders.find(function (o) { return o && o.id === activeTrackedOrderId; }) || null;
  }

  function renderAvatarInner(identity, isSmall) {
    if (identity.photoURL) {
      return '<img src="' + esc(identity.photoURL) + '" alt="' + esc(identity.displayName) + '" class="' + (isSmall ? 'chub-dock-av-img' : 'chub-hero-av-img') + '" referrerPolicy="no-referrer" />';
    }
    if (identity.loggedIn) {
      return '<span class="' + (isSmall ? 'chub-dock-av-init' : 'chub-hero-av-init') + '">' + esc(getInitials(identity.displayName)) + '</span>';
    }
    return '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" class="' + (isSmall ? 'chub-dock-av-crow' : 'chub-hero-av-crow') + '" />';
  }

  function renderUserMiniAvatar(user) {
    if (user && user.photoURL) {
      return '<img src="' + esc(user.photoURL) + '" alt="' + esc(user.displayName || user.username) + '" class="chub-user-av-img" referrerPolicy="no-referrer" />';
    }
    return '<span class="chub-user-av-init">' + esc(getInitials((user && (user.displayName || user.username)) || 'CR')) + '</span>';
  }

  function getFilteredVenues() {
    var filter = hubState.filterByTab.restaurants || 'all';
    var q = String(hubState.searchQuery || '').trim().toLowerCase().replace(/^@/, '');
    var savedSlugs = (window.CrowedDiscover && typeof window.CrowedDiscover.getSavedSlugs === 'function')
      ? window.CrowedDiscover.getSavedSlugs()
      : [];
    var followedSlugs = (window.CrowedDiscover && typeof window.CrowedDiscover.getFollowedSlugs === 'function')
      ? window.CrowedDiscover.getFollowedSlugs()
      : [];
    return HUB_VENUES.filter(function (v) {
      if (filter === 'live' && !v.live) return false;
      if (filter === 'favorites' && !v.favorite) return false;
      if (filter === 'nearby' && !v.nearby) return false;
      if (filter === 'saved' && savedSlugs.indexOf(v.slug) === -1) return false;
      if (filter === 'following' && followedSlugs.indexOf(v.slug) === -1) return false;
      if (q) {
        var hay = (v.name + ' ' + v.cuisine + ' ' + v.zone + ' ' + v.slug).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function getFilteredStamps(identity) {
    var filter = hubState.filterByTab.stamps || 'all';
    var q = String(hubState.searchQuery || '').trim().toLowerCase();
    return getDynamicHubStamps(identity).filter(function (s) {
      if (filter === 'unlocked' && !s.unlocked) return false;
      if (filter === 'locked' && s.unlocked) return false;
      if (q) {
        var hay = (s.title + ' ' + s.sub + ' ' + s.stat).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderFilterChipsHtml(identity) {
    var tab = hubState.activeTab;
    var activeFilter = hubState.filterByTab[tab];
    var list;
    if (tab === 'stamps') {
      list = [
        { id: 'all', label: 'Todos' },
        { id: 'unlocked', label: 'Obtenidos' },
        { id: 'locked', label: 'Por lograr' }
      ];
    } else if (tab === 'friends') {
      var groupsCount = (window.CrowedGroups && typeof window.CrowedGroups.getCount === 'function')
        ? window.CrowedGroups.getCount()
        : 0;
      list = [
        { id: 'friends', label: identity.loggedIn ? ('Mis amigos (' + identity.friendsCount + ')') : 'Mis amigos' },
        { id: 'groups', label: identity.loggedIn && groupsCount > 0 ? ('Grupos (' + groupsCount + ')') : 'Grupos' },
        { id: 'requests', label: 'Solicitudes', badge: identity.incomingCount },
        { id: 'lookup', label: 'Buscar @' }
      ];
    } else {
      var savedCount = (window.CrowedDiscover && typeof window.CrowedDiscover.getSavedSlugs === 'function')
        ? window.CrowedDiscover.getSavedSlugs().length
        : 0;
      var folCount = (window.CrowedDiscover && typeof window.CrowedDiscover.getFollowedSlugs === 'function')
        ? window.CrowedDiscover.getFollowedSlugs().length
        : 0;
      list = [
        { id: 'all', label: 'Todos' },
        { id: 'live', label: 'Activos' },
        { id: 'saved', label: savedCount > 0 ? ('Por probar (' + savedCount + ')') : 'Por probar' },
        { id: 'following', label: folCount > 0 ? ('Siguiendo (' + folCount + ')') : 'Siguiendo' },
        { id: 'favorites', label: 'Favoritos' },
        { id: 'nearby', label: 'Cerca' }
      ];
    }

    return '<div class="chub-filters" role="group" aria-label="Filtros">' +
      list.map(function (chip) {
        var badgeHtml = chip.badge > 0
          ? ' <span class="chub-chip-badge">' + esc(chip.badge) + '</span>'
          : '';
        return '<button type="button" class="chub-chip' + (activeFilter === chip.id ? ' active' : '') + '" onclick="CrowedHub.setFilter(\'' + chip.id + '\')">' + esc(chip.label) + badgeHtml + '</button>';
      }).join('') +
    '</div>';
  }

  function renderRestaurantsGrid() {
    var items = getFilteredVenues();
    if (!items.length) {
      return '<div class="chub-empty">' +
        '<p class="chub-empty-title">Sin restaurantes para ese filtro</p>' +
        '<button type="button" class="chub-empty-btn" onclick="CrowedHub.setFilter(\'all\')">Ver todos</button>' +
      '</div>';
    }

    var visitsMap = getVerifiedVisitsMap();
    return '<div class="chub-grid">' +
      items.map(function (v) {
        var clickExpr = v.live
          ? 'if(typeof openRestaurantFromHub===\'function\'){openRestaurantFromHub(\'' + esc(v.slug) + '\');}'
          : 'CrowedHub.selectComingSoon(\'' + esc(v.name) + '\')';

        var bgHtml = v.image
          ? '<img src="' + esc(v.image) + '" alt="' + esc(v.name) + '" class="chub-card-img" />'
          : '<div class="chub-card-poster" style="background:' + esc(v.gradient) + '">' +
              '<span class="chub-poster-word">' + esc(v.posterWord) + '</span>' +
            '</div>';

        var visitEntry = visitsMap[v.slug];
        var vCount = visitEntry && typeof visitEntry.count === 'number' ? visitEntry.count : (visitEntry ? 1 : 0);
        var metaText = vCount > 0 ? (vCount + (vCount === 1 ? ' visita' : ' visitas')) : v.visits;

        return '<button type="button" class="chub-card' + (v.live ? ' is-live' : ' is-soon') + '" onclick="' + clickExpr + '" aria-label="' + esc(v.name) + '">' +
          bgHtml +
          '<div class="chub-card-scrim"></div>' +
          '<div class="chub-card-top">' +
            '<span class="chub-card-pill' + (v.live ? ' is-live' : '') + '">' +
              (v.live ? '<span class="chub-live-dot"></span>' : '') +
              esc(v.tag) +
            '</span>' +
            '<span class="chub-card-dots" aria-hidden="true">' + CH_SVG.dots + '</span>' +
          '</div>' +
          '<div class="chub-card-bottom">' +
            '<span class="chub-card-title">' + esc(v.name) + '</span>' +
            '<span class="chub-card-sub">' + esc(v.cuisine) + '</span>' +
            '<span class="chub-card-meta">' + esc(metaText) + '</span>' +
          '</div>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function renderStampsGrid(identity) {
    var items = getFilteredStamps(identity);
    if (!items.length) {
      return '<div class="chub-empty">' +
        '<p class="chub-empty-title">Sin sellos en esta categoría</p>' +
        '<button type="button" class="chub-empty-btn" onclick="CrowedHub.setFilter(\'all\')">Ver todos</button>' +
      '</div>';
    }

    return '<div class="chub-grid">' +
      items.map(function (s) {
        return '<button type="button" class="chub-card chub-stamp-card' + (s.unlocked ? ' is-unlocked' : ' is-locked') + '" onclick="if(typeof openCrowedPassportModal===\'function\'){openCrowedPassportModal(\'stamps\');}">' +
          '<div class="chub-card-poster" style="background:' + esc(s.gradient) + '">' +
            '<span class="chub-stamp-num">' + esc(s.word) + '</span>' +
          '</div>' +
          '<div class="chub-card-scrim"></div>' +
          '<div class="chub-card-top">' +
            '<span class="chub-card-pill' + (s.unlocked ? ' is-live' : '') + '">' +
              (s.unlocked ? CH_SVG.check : CH_SVG.lock) +
              '<span>' + esc(s.unlocked ? 'SELLO' : 'PENDIENTE') + '</span>' +
            '</span>' +
          '</div>' +
          '<div class="chub-card-bottom">' +
            '<span class="chub-card-title">' + esc(s.title) + '</span>' +
            '<span class="chub-card-sub">' + esc(s.sub) + '</span>' +
            '<span class="chub-card-meta">' + esc(s.stat) + '</span>' +
          '</div>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function renderFriendLookupResultHtml() {
    var st = hubState.friendLookupStatus;
    var res = hubState.friendLookupResult;
    if (st === 'idle') return '';
    if (st === 'loading') {
      return '<div class="chub-lookup-feedback">Buscando en Crowed...</div>';
    }
    if (st === 'invalid') {
      return '<div class="chub-lookup-feedback is-warn">Escribe al menos 3 caracteres después del @ o un código CRW-XXXXXX.</div>';
    }
    if (st === 'found' && res && res.profile) {
      var p = res.profile;
      var rel = (window.CrowedFriends && typeof window.CrowedFriends.getRelation === 'function')
        ? window.CrowedFriends.getRelation(p.uid)
        : (res.relation || 'none');

      var actionHtml = '';
      if (rel === 'self') {
        actionHtml = '<span class="chub-lookup-badge">Tu perfil</span>';
      } else if (rel === 'friend') {
        actionHtml = '<button type="button" class="chub-res-btn is-muted" onclick="CrowedHub.openFriendDetail(\'' + esc(p.uid) + '\')">' + CH_SVG.userCheck + '<span>Amigos</span></button>';
      } else if (rel === 'outgoing') {
        actionHtml = '<button type="button" class="chub-res-btn is-muted" onclick="CrowedHub.cancelFriendRequest(\'' + esc(p.uid) + '\')">Cancelar</button>';
      } else if (rel === 'incoming') {
        actionHtml = '<button type="button" class="chub-res-btn is-accept" onclick="CrowedHub.acceptFriendRequest(\'' + esc(p.uid) + '\')">' + CH_SVG.check + '<span>Aceptar</span></button>';
      } else if (rel === 'guest') {
        actionHtml = '<button type="button" class="chub-res-btn" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar sesión</button>';
      } else {
        actionHtml = '<button type="button" class="chub-res-btn" onclick="CrowedHub.sendFriendRequest()">' + CH_SVG.userPlus + '<span>Agregar</span></button>';
      }

      return '<div class="chub-user-result">' +
        '<div class="chub-user-av">' + renderUserMiniAvatar(p) + '</div>' +
        '<div class="chub-user-meta">' +
          '<strong>' + esc(p.displayName || p.username) + '</strong>' +
          '<span class="chub-user-handle">' + esc(p.username) + (p.passportCode ? ' · ' + esc(p.passportCode) : '') + '</span>' +
          (p.bio ? '<span class="chub-user-bio">' + esc(p.bio) + '</span>' : '') +
        '</div>' +
        '<div class="chub-user-action">' + actionHtml + '</div>' +
      '</div>';
    }
    return '<div class="chub-lookup-feedback">No encontramos ese @username o Passport todavía en Crowed.</div>';
  }

  function renderRequestsSection(fData, identity) {
    if (!identity.loggedIn) {
      return '<div class="chub-friends-empty">' +
        '<p class="chub-friends-empty-title">Inicia sesión para recibir y aceptar solicitudes</p>' +
        '<p class="chub-friends-empty-sub">Tu @username único te conecta con otros comensales en Crowed.</p>' +
        '<button type="button" class="chub-empty-primary" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar sesión con Google o correo</button>' +
      '</div>';
    }

    var incoming = fData.incoming || [];
    var outgoing = fData.outgoing || [];

    if (!incoming.length && !outgoing.length) {
      return '<div class="chub-friends-empty">' +
        '<p class="chub-friends-empty-title">Sin solicitudes pendientes</p>' +
        '<p class="chub-friends-empty-sub">Busca a tus amigos por su @usuario arriba o comparte el tuyo (' + esc(identity.username) + ').</p>' +
        '<button type="button" class="chub-empty-btn" onclick="CrowedHub.copyMyHandle()">Copiar mi @username</button>' +
      '</div>';
    }

    var html = '<div class="chub-req-wrap">';
    if (incoming.length) {
      html += '<span class="chub-req-section-lbl">RECIBIDAS (' + incoming.length + ')</span>';
      html += '<div class="chub-req-list">' +
        incoming.map(function (req) {
          return '<div class="chub-req-card">' +
            '<div class="chub-user-av">' + renderUserMiniAvatar(req) + '</div>' +
            '<div class="chub-user-meta">' +
              '<strong>' + esc(req.displayName || req.username) + '</strong>' +
              '<span class="chub-user-handle">' + esc(req.username) + '</span>' +
            '</div>' +
            '<div class="chub-req-actions">' +
              '<button type="button" class="chub-req-btn is-accept" onclick="CrowedHub.acceptFriendRequest(\'' + esc(req.uid) + '\')">Aceptar</button>' +
              '<button type="button" class="chub-req-btn is-decline" onclick="CrowedHub.declineFriendRequest(\'' + esc(req.uid) + '\')" aria-label="Rechazar">' + CH_SVG.close + '</button>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>';
    }

    if (outgoing.length) {
      html += '<span class="chub-req-section-lbl">ENVIADAS (' + outgoing.length + ')</span>';
      html += '<div class="chub-req-list">' +
        outgoing.map(function (req) {
          return '<div class="chub-req-card">' +
            '<div class="chub-user-av">' + renderUserMiniAvatar(req) + '</div>' +
            '<div class="chub-user-meta">' +
              '<strong>' + esc(req.displayName || req.username) + '</strong>' +
              '<span class="chub-user-handle">' + esc(req.username) + ' · Pendiente</span>' +
            '</div>' +
            '<div class="chub-req-actions">' +
              '<button type="button" class="chub-req-btn is-decline-txt" onclick="CrowedHub.cancelFriendRequest(\'' + esc(req.uid) + '\')">Cancelar</button>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderFriendsGridSection(fData, identity) {
    if (!identity.loggedIn) {
      return '<div class="chub-friends-empty">' +
        '<p class="chub-friends-empty-title">Conecta con tus amigos en Crowed</p>' +
        '<p class="chub-friends-empty-sub">Busca arriba cualquier @usuario o inicia sesión para guardar amigos y aceptar solicitudes.</p>' +
        '<button type="button" class="chub-empty-primary" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar sesión</button>' +
      '</div>';
    }

    var q = String(hubState.searchQuery || '').trim().toLowerCase();
    var list = (fData.friends || []).filter(function (f) {
      if (!q) return true;
      return (String(f.username || '') + ' ' + String(f.displayName || '')).toLowerCase().indexOf(q) !== -1;
    });

    if (!list.length) {
      return '<div class="chub-friends-empty">' +
        '<p class="chub-friends-empty-title">' + (q ? 'Sin coincidencias en tus amigos' : 'Aún no tienes amigos agregados') + '</p>' +
        '<p class="chub-friends-empty-sub">' + (q ? 'Prueba con otro nombre o @usuario.' : 'Busca el @username de tus amigos arriba para enviarles una solicitud.') + '</p>' +
        '<div class="chub-empty-actions">' +
          '<button type="button" class="chub-empty-btn" onclick="CrowedHub.copyMyHandle()">Copiar mi ' + esc(identity.username) + '</button>' +
          '<button type="button" class="chub-empty-primary" onclick="CrowedHub.setFilter(\'lookup\')">Buscar @usuario</button>' +
        '</div>' +
      '</div>';
    }

    return '<div class="chub-grid">' +
      list.map(function (f, idx) {
        var grad = FRIEND_CARD_GRADIENTS[idx % FRIEND_CARD_GRADIENTS.length];
        var bgHtml = f.photoURL
          ? '<img src="' + esc(f.photoURL) + '" alt="' + esc(f.displayName || f.username) + '" class="chub-card-img" referrerPolicy="no-referrer" />'
          : '<div class="chub-card-poster" style="background:' + esc(grad) + '">' +
              '<span class="chub-friend-monogram">' + esc(getInitials(f.displayName || f.username)) + '</span>' +
            '</div>';

        return '<button type="button" class="chub-card chub-friend-card" onclick="CrowedHub.openFriendDetail(\'' + esc(f.uid) + '\')">' +
          bgHtml +
          '<div class="chub-card-scrim"></div>' +
          '<div class="chub-card-top">' +
            '<span class="chub-card-pill is-live">AMIGO</span>' +
          '</div>' +
          '<div class="chub-card-bottom">' +
            '<span class="chub-card-title">' + esc(f.displayName || f.username) + '</span>' +
            '<span class="chub-card-sub">' + esc(f.username) + '</span>' +
            '<span class="chub-card-meta">' + esc(f.passportCode || 'Crowed') + '</span>' +
          '</div>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function renderFriendsPanel(identity) {
    var fData = getFriendsData();
    var activeFilter = hubState.filterByTab.friends || 'friends';

    var searchBox =
      '<div class="chub-friends-search">' +
        '<form class="chub-friend-form" onsubmit="event.preventDefault();CrowedHub.lookupFriendHandle();">' +
          '<div class="chub-friend-input-wrap">' +
            '<span class="chub-at-prefix">@</span>' +
            '<input id="chub-friend-handle-input" type="text" class="chub-friend-input" placeholder="Buscar @usuario o CRW-XXXXXX" value="' + esc(hubState.friendLookupQuery) + '" autocomplete="off" autocapitalize="none" />' +
          '</div>' +
          '<button type="submit" class="chub-friend-submit">Buscar</button>' +
        '</form>' +
        renderFriendLookupResultHtml() +
      '</div>';

    if (activeFilter === 'groups') {
      return (window.CrowedGroups && typeof window.CrowedGroups.renderHubGroupsSection === 'function')
        ? window.CrowedGroups.renderHubGroupsSection(identity)
        : '<div class="chub-friends-empty"><p class="chub-friends-empty-title">Grupos no disponibles</p></div>';
    }

    var bodyHtml = activeFilter === 'requests'
      ? renderRequestsSection(fData, identity)
      : renderFriendsGridSection(fData, identity);

    return searchBox + bodyHtml;
  }

  function renderHubContent() {
    var root = document.getElementById('view-crowed-hub');
    if (!root) return;

    var identity = getHubIdentity();
    var activeOrder = getActiveOrderRecord();
    var tab = hubState.activeTab;

    var tabPanelHtml = '';
    if (tab === 'stamps') {
      tabPanelHtml = renderStampsGrid(identity);
    } else if (tab === 'friends') {
      tabPanelHtml = renderFriendsPanel(identity);
    } else {
      tabPanelHtml = renderRestaurantsGrid();
    }

    var searchDrawerHtml = hubState.searchOpen
      ? '<div class="chub-search-wrap">' +
          '<div class="chub-search-box">' +
            CH_SVG.search +
            '<input id="chub-top-search-input" type="search" class="chub-search-input" placeholder="Buscar restaurantes, sellos o @usuario..." value="' + esc(hubState.searchQuery) + '" oninput="CrowedHub.onSearchInput(this.value)" />' +
            (hubState.searchQuery
              ? '<button type="button" class="chub-search-clear" onclick="CrowedHub.onSearchInput(\'\')" aria-label="Limpiar">' + CH_SVG.close + '</button>'
              : '') +
          '</div>' +
        '</div>'
      : '';

    var orderCode = activeOrder
      ? (activeOrder.num != null ? '#' + String(activeOrder.num).padStart(3, '0') : '')
      : '';
    var activeOrderBannerHtml = activeOrder
      ? '<button type="button" class="chub-active-order-pill" onclick="if(typeof openRestaurantFromHub===\'function\'){openRestaurantFromHub(typeof tenantId!==\'undefined\'?tenantId:\'escandon\',{tracker:true});}">' +
          '<span class="chub-live-dot"></span>' +
          '<span>Pedido ' + esc(orderCode || 'activo') + ' en curso · Ver rastreador</span>' +
          CH_SVG.chevronRight +
        '</button>'
      : '';

    var bioActionHtml = identity.loggedIn
      ? '<button type="button" class="chub-bio-more" onclick="if(typeof openClientProfileDemo===\'function\')openClientProfileDemo();">...más</button>'
      : '<button type="button" class="chub-bio-more" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Acceder</button>';

    var secondaryAuthPromptHtml = !identity.loggedIn
      ? '<button type="button" class="chub-auth-inline-cta" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar sesión con Google o correo para reservar tu @usuario</button>'
      : '';

    var avatarAction = identity.loggedIn
      ? 'if(typeof openClientProfileDemo===\'function\')openClientProfileDemo();'
      : 'if(window.CrowedAuth)CrowedAuth.openModal(\'login\');';

    var friendsTabBadge = identity.incomingCount > 0
      ? '<span class="chub-tab-badge">' + esc(identity.incomingCount) + '</span>'
      : '';

    var scrollContainer = root.querySelector('.chub-scroll');
    var prevScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;

    var decideBarHtml = tab === 'restaurants'
      ? '<div class="chub-decide-bar">' +
          '<div class="chub-decide-copy">' +
            '<strong>¿No sabes qué comer hoy?</strong>' +
            '<span>Gira la ruleta o explora clips por antojo</span>' +
          '</div>' +
          '<div class="chub-decide-actions">' +
            '<button type="button" class="chub-decide-btn is-wheel" onclick="if(window.CrowedDiscover)CrowedDiscover.openRoulette();">' + CH_SVG.wheel + '<span>Ruleta</span></button>' +
            '<button type="button" class="chub-decide-btn is-discover" onclick="if(typeof openCrowedDiscover===\'function\')openCrowedDiscover();">' + CH_SVG.discover + '<span>Discover</span></button>' +
          '</div>' +
        '</div>'
      : '';

    root.innerHTML =
      '<div class="chub-shell">' +
        '<div class="chub-scroll" id="chub-scroll">' +
          '<header class="chub-topbar">' +
            '<div class="chub-brand-left">' +
              '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" class="chub-top-logo" />' +
              '<span class="chub-top-wordmark">Crowed</span>' +
            '</div>' +
            '<div class="chub-top-actions">' +
              '<button type="button" class="chub-icon-btn' + (hubState.searchOpen ? ' is-active' : '') + '" onclick="CrowedHub.toggleSearch()" aria-label="Buscar">' + CH_SVG.search + '</button>' +
              '<button type="button" class="chub-icon-btn" onclick="if(typeof openAppMenuDrawer===\'function\')openAppMenuDrawer();" aria-label="Menú principal">' + CH_SVG.menu + '</button>' +
            '</div>' +
          '</header>' +

          searchDrawerHtml +

          '<section class="chub-hero" aria-label="Tu perfil en Crowed">' +
            '<button type="button" class="chub-avatar-btn" id="chub-hero-avatar" onclick="' + avatarAction + '" aria-label="Abrir perfil">' +
              renderAvatarInner(identity, false) +
            '</button>' +

            '<div class="chub-name-row">' +
              '<h1 class="chub-name">' + esc(identity.displayName) + '</h1>' +
              (identity.verified ? '<span class="chub-verified" title="Cuenta verificada">' + CH_SVG.verified + '</span>' : '') +
              (identity.isFounder ? '<span class="chub-founder-badge" title="Desarrollador y Fundador de Crowed">' + CH_SVG.hammer + '</span>' : '') +
            '</div>' +

            '<div class="chub-meta">' +
              '<span class="chub-meta-handle">' + esc(identity.username) + '</span>' +
              '<span class="chub-meta-item">' + CH_SVG.users + '<span>' + esc(identity.friendsCount) + '</span></span>' +
              '<span class="chub-meta-item">' + CH_SVG.stamp + '<span>' + esc(identity.stampsCount) + '</span></span>' +
              '<span class="chub-meta-item">' + CH_SVG.pin + '<span>' + esc(identity.visitsCount) + '</span></span>' +
            '</div>' +

            '<p class="chub-bio">' +
              '<span class="chub-bio-text">' + esc(identity.bio) + '</span> ' +
              bioActionHtml +
            '</p>' +

            '<button type="button" class="chub-link-row" onclick="if(typeof openCrowedPassportModal===\'function\')openCrowedPassportModal(\'cover\');">' +
              CH_SVG.link +
              '<span>crowed.app/' + esc(identity.passportCode) + '</span>' +
              '<span class="chub-link-muted">y Crowed Passport</span>' +
            '</button>' +

            activeOrderBannerHtml +

            '<button type="button" class="chub-scan-btn" id="chub-scan-order-btn" onclick="CrowedHub.openScanSheet()">' +
              '<span class="chub-scan-btn-ico">' + CH_SVG.qr + '</span>' +
              '<span class="chub-scan-btn-label">Scan to order</span>' +
              '<span class="chub-scan-btn-chev">' + CH_SVG.chevronRight + '</span>' +
            '</button>' +

            secondaryAuthPromptHtml +
          '</section>' +

          '<nav class="chub-tabs" role="tablist" aria-label="Explorar en Crowed">' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'restaurants' ? 'true' : 'false') + '" class="chub-tab' + (tab === 'restaurants' ? ' active' : '') + '" onclick="CrowedHub.setTab(\'restaurants\')">Restaurantes</button>' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'stamps' ? 'true' : 'false') + '" class="chub-tab' + (tab === 'stamps' ? ' active' : '') + '" onclick="CrowedHub.setTab(\'stamps\')">Sellos</button>' +
            '<button type="button" role="tab" aria-selected="' + (tab === 'friends' ? 'true' : 'false') + '" class="chub-tab' + (tab === 'friends' ? ' active' : '') + '" onclick="CrowedHub.setTab(\'friends\')">Amigos' + friendsTabBadge + '</button>' +
          '</nav>' +

          renderFilterChipsHtml(identity) +

          decideBarHtml +

          '<section class="chub-content">' +
            tabPanelHtml +
          '</section>' +
        '</div>' +

        '<nav class="chub-dock" aria-label="Navegación rápida Crowed">' +
          '<div class="chub-dock-pill is-5">' +
            '<button type="button" class="chub-dock-btn' + (tab === 'restaurants' ? ' is-active' : '') + '" onclick="CrowedHub.goHome()" aria-label="Inicio">' +
              CH_SVG.home +
            '</button>' +
            '<button type="button" class="chub-dock-btn" id="chub-dock-discover-btn" onclick="if(typeof openCrowedDiscover===\'function\')openCrowedDiscover();" aria-label="Discover">' +
              CH_SVG.discover +
            '</button>' +
            '<button type="button" class="chub-dock-btn is-scan" onclick="CrowedHub.openScanSheet()" aria-label="Scan to order">' +
              CH_SVG.qr +
            '</button>' +
            '<button type="button" class="chub-dock-btn" onclick="if(typeof openCrowedPassportModal===\'function\')openCrowedPassportModal(\'cover\');" aria-label="Crowed Passport">' +
              CH_SVG.passport +
            '</button>' +
            '<button type="button" class="chub-dock-btn is-profile" onclick="' + avatarAction + '" aria-label="Mi perfil">' +
              '<span class="chub-dock-avatar">' + renderAvatarInner(identity, true) + '</span>' +
            '</button>' +
          '</div>' +
        '</nav>' +
      '</div>';

    var nextScroll = root.querySelector('.chub-scroll');
    if (nextScroll && prevScrollTop > 0) {
      nextScroll.scrollTop = prevScrollTop;
    }

    if (hubState.friendDetailUid) {
      renderFriendDetailSheet();
    }
  }

  function updateScannerUiFromState() {
    var vf = document.getElementById('cs-viewfinder');
    var overlayEl = document.getElementById('cs-vf-overlay');
    var statusEl = document.getElementById('cs-vf-status');
    var retryBtn = document.getElementById('cs-vf-retry-btn');
    var torchBtn = document.getElementById('cs-vf-torch-btn');

    var isLive = hubState.scannerStatus === 'live';
    var isStarting = hubState.scannerStatus === 'starting';

    if (vf) {
      vf.classList.toggle('is-live', isLive);
      vf.classList.toggle('is-detected', hubState.scannerDetectedFlash);
    }
    if (overlayEl) {
      overlayEl.classList.toggle('is-hidden', isLive);
    }
    if (statusEl) {
      statusEl.textContent = hubState.scannerMessage || 'Activando cámara...';
    }
    if (retryBtn) {
      retryBtn.classList.toggle('hidden', isLive || isStarting);
    }
    if (torchBtn) {
      torchBtn.classList.toggle('hidden', !hubState.scannerTorchSupported);
      torchBtn.classList.toggle('is-on', hubState.scannerTorchOn);
    }
  }

  function startScannerCamera() {
    var videoEl = document.getElementById('cs-camera-video');
    if (!videoEl || !window.CrowedScanner) {
      hubState.scannerStatus = 'unsupported';
      hubState.scannerMessage = 'Escáner de cámara no disponible. Sube una foto del QR o entra directo abajo.';
      updateScannerUiFromState();
      return;
    }

    hubState.scannerDetectedFlash = false;
    window.CrowedScanner.start(videoEl, {
      onStateChange: function (st) {
        hubState.scannerStatus = st.status;
        hubState.scannerMessage = st.message;
        hubState.scannerTorchSupported = Boolean(st.torchSupported);
        hubState.scannerTorchOn = Boolean(st.torchOn);
        updateScannerUiFromState();
      },
      onDetect: function (rawText) {
        window.CrowedHub.handleScannedQr(rawText);
      }
    });
  }

  function renderScanSheetContent() {
    var sheet = document.getElementById('crowed-scan-sheet');
    if (!sheet) return;

    sheet.innerHTML =
      '<div class="cs-handle" aria-hidden="true"></div>' +
      '<div class="cs-head">' +
        '<div>' +
          '<span class="cs-kicker">CROWED SCANNER EN VIVO</span>' +
          '<h2 class="cs-title">Scan to order</h2>' +
          '<p class="cs-sub">Apunta al QR de la mesa, sube una foto o entra directo a un menú</p>' +
        '</div>' +
        '<button type="button" class="cs-close" onclick="CrowedHub.closeScanSheet()" aria-label="Cerrar">' + CH_SVG.close + '</button>' +
      '</div>' +

      '<div class="cs-viewfinder" id="cs-viewfinder" aria-label="Visor de cámara QR">' +
        '<video id="cs-camera-video" class="cs-video" playsinline muted autoplay></video>' +
        '<div class="cs-vf-corners">' +
          '<span class="cs-c tl"></span><span class="cs-c tr"></span>' +
          '<span class="cs-c bl"></span><span class="cs-c br"></span>' +
        '</div>' +
        '<div class="cs-vf-laser" aria-hidden="true"></div>' +
        '<div class="cs-vf-overlay" id="cs-vf-overlay">' +
          CH_SVG.qr +
          '<p class="cs-vf-hint" id="cs-vf-status">' + esc(hubState.scannerMessage) + '</p>' +
          '<button type="button" class="cs-vf-retry hidden" id="cs-vf-retry-btn" onclick="CrowedHub.retryCamera()">Activar cámara</button>' +
        '</div>' +
        '<div class="cs-vf-controls">' +
          '<button type="button" class="cs-vf-pill hidden" id="cs-vf-torch-btn" onclick="CrowedHub.toggleTorch()">' +
            CH_SVG.torch + '<span>Linterna</span>' +
          '</button>' +
          '<button type="button" class="cs-vf-pill" onclick="CrowedHub.switchCamera()">' +
            CH_SVG.flipCamera + '<span>Cambiar</span>' +
          '</button>' +
          '<button type="button" class="cs-vf-pill" onclick="CrowedHub.triggerQrImageUpload()">' +
            CH_SVG.upload + '<span>Subir foto QR</span>' +
          '</button>' +
        '</div>' +
        '<input id="cs-qr-file-input" type="file" accept="image/*" hidden onchange="CrowedHub.onQrFileSelected(this)" />' +
      '</div>' +

      '<div class="cs-featured-card">' +
        '<div class="cs-featured-top">' +
          '<img src="assets/escandon-hero-logo.jpg" alt="Escandón" class="cs-featured-thumb" />' +
          '<div class="cs-featured-info">' +
            '<div class="cs-featured-badges"><span class="chub-live-dot"></span><span>EN VIVO AHORA</span></div>' +
            '<strong>Escandón — Tacos y Hot Dogs</strong>' +
            '<span>Menú interactivo · Cocina KDS en tiempo real</span>' +
          '</div>' +
        '</div>' +
        '<form class="cs-featured-form" onsubmit="event.preventDefault();CrowedHub.enterRestaurantWithTable(\'escandon\');">' +
          '<input id="cs-table-input" type="text" class="cs-input" placeholder="Mesa opcional (ej. 4)" maxlength="24" value="' + esc(hubState.scanTable) + '" oninput="CrowedHub.setScanTable(this.value)" />' +
          '<button type="submit" class="cs-primary-btn">' +
            '<span>Entrar al menú</span>' +
            CH_SVG.arrowUpRight +
          '</button>' +
        '</form>' +
      '</div>' +

      '<form class="cs-code-form" onsubmit="event.preventDefault();CrowedHub.enterCustomCode();">' +
        '<label class="cs-code-label" for="cs-venue-code-input">O ingresa código o subdominio del restaurante</label>' +
        '<div class="cs-code-row">' +
          '<input id="cs-venue-code-input" type="text" class="cs-input" placeholder="Ej. escandon" value="' + esc(hubState.scanVenueCode) + '" autocapitalize="none" autocomplete="off" />' +
          '<button type="submit" class="cs-secondary-btn">Ir</button>' +
        '</div>' +
      '</form>';
  }

  function renderFriendDetailSheet() {
    var sheet = document.getElementById('crowed-friend-sheet');
    if (!sheet || !hubState.friendDetailUid) return;
    var fData = getFriendsData();
    var friend = (fData.friends || []).find(function (f) { return f.uid === hubState.friendDetailUid; });
    if (!friend) {
      window.CrowedHub.closeFriendDetail(true);
      return;
    }

    var confirming = hubState.confirmRemoveUid === friend.uid;
    var removeBtnHtml = confirming
      ? '<button type="button" class="cf-btn is-danger-confirm" onclick="CrowedHub.confirmRemoveFriend(\'' + esc(friend.uid) + '\')">' + CH_SVG.trash + '<span>Confirmar eliminar amigo</span></button>'
      : '<button type="button" class="cf-btn is-danger" onclick="CrowedHub.askRemoveFriend(\'' + esc(friend.uid) + '\')">' + CH_SVG.trash + '<span>Eliminar amigo</span></button>';

    sheet.innerHTML =
      '<div class="cs-handle" aria-hidden="true"></div>' +
      '<div class="cf-head">' +
        '<button type="button" class="cs-close" onclick="CrowedHub.closeFriendDetail()" aria-label="Cerrar">' + CH_SVG.close + '</button>' +
      '</div>' +
      '<div class="cf-hero">' +
        '<div class="cf-av">' + renderUserMiniAvatar(friend) + '</div>' +
        '<h3 class="cf-name">' + esc(friend.displayName || friend.username) + '</h3>' +
        '<span class="cf-handle">' + esc(friend.username) + (friend.passportCode ? ' · ' + esc(friend.passportCode) : '') + '</span>' +
        (friend.bio ? '<p class="cf-bio">' + esc(friend.bio) + '</p>' : '') +
      '</div>' +
      '<div class="cf-actions">' +
        '<button type="button" class="cf-btn is-primary" onclick="CrowedHub.copyText(\'' + esc(friend.username) + '\', \'Usuario copiado\')">' + CH_SVG.copy + '<span>Copiar ' + esc(friend.username) + '</span></button>' +
        removeBtnHtml +
      '</div>';
  }

  window.CrowedHub = {
    render: function () {
      renderHubContent();
    },

    goHome: function () {
      hubState.activeTab = 'restaurants';
      renderHubContent();
      var scroller = document.getElementById('chub-scroll');
      if (scroller && typeof scroller.scrollTo === 'function') {
        scroller.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    setTab: function (tab) {
      if (tab !== 'restaurants' && tab !== 'stamps' && tab !== 'friends') return;
      hubState.activeTab = tab;
      renderHubContent();
      if (tab === 'friends' && window.CrowedFriends && typeof window.CrowedFriends.sync === 'function') {
        window.CrowedFriends.sync(false);
      }
    },

    setFilter: function (filterId) {
      var tab = hubState.activeTab;
      hubState.filterByTab[tab] = filterId;
      renderHubContent();
      if (tab === 'friends' && filterId === 'lookup') {
        setTimeout(function () {
          var inp = document.getElementById('chub-friend-handle-input');
          if (inp) inp.focus();
        }, 20);
      }
      if (tab === 'friends' && filterId === 'requests' && window.CrowedFriends && typeof window.CrowedFriends.sync === 'function') {
        window.CrowedFriends.sync(true);
      }
    },

    toggleSearch: function () {
      hubState.searchOpen = !hubState.searchOpen;
      if (!hubState.searchOpen) {
        hubState.searchQuery = '';
      }
      renderHubContent();
      if (hubState.searchOpen) {
        setTimeout(function () {
          var inp = document.getElementById('chub-top-search-input');
          if (inp) inp.focus();
        }, 20);
      }
    },

    onSearchInput: function (val) {
      hubState.searchQuery = String(val || '');
      if (hubState.searchQuery.trim().charAt(0) === '@' && hubState.activeTab !== 'friends') {
        hubState.activeTab = 'friends';
        hubState.friendLookupQuery = hubState.searchQuery.trim().replace(/^@+/, '');
      }
      renderHubContent();
      var inp = document.getElementById('chub-top-search-input');
      if (inp) {
        inp.focus();
        try {
          var len = inp.value.length;
          inp.setSelectionRange(len, len);
        } catch (e) {}
      }
    },

    selectComingSoon: function (venueName) {
      if (typeof showToast === 'function') {
        showToast(venueName + ' llega pronto a Crowed. Abre Escandón en vivo.');
      }
    },

    lookupFriendHandle: function () {
      var inp = document.getElementById('chub-friend-handle-input');
      var raw = inp ? inp.value : hubState.friendLookupQuery;
      var trimmed = String(raw || '').trim();
      hubState.friendLookupQuery = trimmed.replace(/^@+/, '');

      if (!trimmed || trimmed.replace(/^@+/, '').length < 3) {
        hubState.friendLookupStatus = 'invalid';
        hubState.friendLookupResult = null;
        renderHubContent();
        return;
      }

      if (!window.CrowedFriends || typeof window.CrowedFriends.searchByHandle !== 'function') {
        hubState.friendLookupStatus = 'not_found';
        hubState.friendLookupResult = null;
        renderHubContent();
        return;
      }

      hubState.friendLookupStatus = 'loading';
      hubState.friendLookupResult = null;
      renderHubContent();

      window.CrowedFriends.searchByHandle(trimmed)
        .then(function (res) {
          if (res && res.ok && res.profile) {
            hubState.friendLookupStatus = 'found';
            hubState.friendLookupResult = res;
          } else if (res && res.reason === 'invalid') {
            hubState.friendLookupStatus = 'invalid';
            hubState.friendLookupResult = null;
          } else {
            hubState.friendLookupStatus = 'not_found';
            hubState.friendLookupResult = null;
          }
          renderHubContent();
        })
        .catch(function () {
          hubState.friendLookupStatus = 'not_found';
          hubState.friendLookupResult = null;
          renderHubContent();
        });
    },

    sendFriendRequest: function () {
      var res = hubState.friendLookupResult;
      if (!res || !res.profile || !window.CrowedFriends) return;
      window.CrowedFriends.sendRequest(res.profile).then(function (out) {
        if (out && out.ok) {
          res.relation = out.relation || 'outgoing';
          renderHubContent();
        }
      });
    },

    acceptFriendRequest: function (fromUid) {
      if (!window.CrowedFriends) return;
      window.CrowedFriends.acceptRequest(fromUid).then(function () {
        renderHubContent();
      });
    },

    declineFriendRequest: function (fromUid) {
      if (!window.CrowedFriends) return;
      window.CrowedFriends.declineRequest(fromUid).then(function () {
        renderHubContent();
      });
    },

    cancelFriendRequest: function (targetUid) {
      if (!window.CrowedFriends) return;
      window.CrowedFriends.cancelRequest(targetUid).then(function () {
        renderHubContent();
      });
    },

    openFriendDetail: function (uid) {
      var ov = document.getElementById('crowed-friend-overlay');
      var sheet = document.getElementById('crowed-friend-sheet');
      if (!ov || !sheet || !uid) return;
      hubState.friendDetailUid = uid;
      hubState.confirmRemoveUid = '';
      renderFriendDetailSheet();
      ov.classList.remove('hidden');
      sheet.classList.remove('hidden');
      void sheet.offsetWidth;
      ov.classList.add('open');
      sheet.classList.add('open');
    },

    closeFriendDetail: function (immediate) {
      var ov = document.getElementById('crowed-friend-overlay');
      var sheet = document.getElementById('crowed-friend-sheet');
      hubState.friendDetailUid = '';
      hubState.confirmRemoveUid = '';
      if (!ov || !sheet) return;
      ov.classList.remove('open');
      sheet.classList.remove('open');
      if (immediate) {
        ov.classList.add('hidden');
        sheet.classList.add('hidden');
        return;
      }
      setTimeout(function () {
        if (!hubState.friendDetailUid) {
          ov.classList.add('hidden');
          sheet.classList.add('hidden');
        }
      }, 240);
    },

    askRemoveFriend: function (uid) {
      hubState.confirmRemoveUid = uid;
      renderFriendDetailSheet();
    },

    confirmRemoveFriend: function (uid) {
      if (!window.CrowedFriends) return;
      window.CrowedFriends.removeFriend(uid).then(function () {
        window.CrowedHub.closeFriendDetail(true);
        renderHubContent();
      });
    },

    copyText: function (txt, label) {
      var clean = String(txt || '').trim();
      if (!clean) return;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(clean).catch(function () {});
      }
      if (typeof showToast === 'function') {
        showToast((label || 'Copiado') + ': ' + clean);
      }
    },

    copyMyHandle: function () {
      var id = getHubIdentity();
      window.CrowedHub.copyText(id.username, 'Tu @usuario copiado');
    },

    openScanSheet: function () {
      var ov = document.getElementById('crowed-scan-overlay');
      var sheet = document.getElementById('crowed-scan-sheet');
      if (!ov || !sheet) return;
      hubState.scannerStatus = 'starting';
      hubState.scannerMessage = 'Activando cámara...';
      hubState.scannerDetectedFlash = false;
      renderScanSheetContent();
      ov.classList.remove('hidden');
      sheet.classList.remove('hidden');
      void sheet.offsetWidth;
      ov.classList.add('open');
      sheet.classList.add('open');
      hubState.scanOpen = true;
      startScannerCamera();
    },

    closeScanSheet: function (immediate) {
      var ov = document.getElementById('crowed-scan-overlay');
      var sheet = document.getElementById('crowed-scan-sheet');
      if (window.CrowedScanner && typeof window.CrowedScanner.stop === 'function') {
        window.CrowedScanner.stop();
      }
      hubState.scannerStatus = 'idle';
      hubState.scannerTorchOn = false;
      if (!ov || !sheet) return;
      ov.classList.remove('open');
      sheet.classList.remove('open');
      hubState.scanOpen = false;
      if (immediate) {
        ov.classList.add('hidden');
        sheet.classList.add('hidden');
        return;
      }
      setTimeout(function () {
        if (!hubState.scanOpen) {
          ov.classList.add('hidden');
          sheet.classList.add('hidden');
        }
      }, 240);
    },

    retryCamera: function () {
      startScannerCamera();
    },

    toggleTorch: function () {
      if (window.CrowedScanner) {
        window.CrowedScanner.toggleTorch();
      }
    },

    switchCamera: function () {
      if (window.CrowedScanner) {
        window.CrowedScanner.switchCamera();
      }
    },

    triggerQrImageUpload: function () {
      var inp = document.getElementById('cs-qr-file-input');
      if (inp) {
        inp.value = '';
        inp.click();
      }
    },

    onQrFileSelected: function (inputEl) {
      var file = inputEl && inputEl.files && inputEl.files[0];
      if (!file || !window.CrowedScanner) return;
      window.CrowedScanner.decodeImageFile(file).then(function (res) {
        if (!res || !res.raw) {
          if (typeof showToast === 'function') {
            showToast('No detectamos un código QR claro en esa foto.');
          }
          return;
        }
        window.CrowedHub.handleScannedQr(res.raw);
      });
    },

    handleScannedQr: function (rawText) {
      var parsed = (window.CrowedScanner && typeof window.CrowedScanner.parseQrPayload === 'function')
        ? window.CrowedScanner.parseQrPayload(rawText)
        : { type: 'unknown', raw: rawText };

      if (parsed.type === 'restaurant') {
        var match = HUB_VENUES.find(function (v) { return v.slug === parsed.slug; });
        if (match && !match.live) {
          if (typeof showToast === 'function') {
            showToast(match.name + ' aún no activa pedidos en línea. Prueba con Escandón.');
          }
          return;
        }
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try { navigator.vibrate(45); } catch (e) {}
        }
        hubState.scannerDetectedFlash = true;
        updateScannerUiFromState();

        var venueTitle = match ? match.name : formatSlugTitle(parsed.slug);
        if (typeof showToast === 'function') {
          showToast('QR detectado · ' + venueTitle + (parsed.table ? ' (' + parsed.table + ')' : ''));
        }
        window.CrowedHub.closeScanSheet(true);
        if (typeof window.openRestaurantFromHub === 'function') {
          var navOpts = {};
          if (parsed.table) navOpts.table = parsed.table;
          else if (parsed.mode) navOpts.mode = parsed.mode;
          window.openRestaurantFromHub(parsed.slug || 'escandon', navOpts);
        }
        return;
      }

      if (parsed.type === 'friend' && parsed.query) {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try { navigator.vibrate(40); } catch (e) {}
        }
        window.CrowedHub.closeScanSheet(true);
        hubState.activeTab = 'friends';
        hubState.filterByTab.friends = 'lookup';
        hubState.friendLookupQuery = String(parsed.query).replace(/^@+/, '');
        renderHubContent();
        window.CrowedHub.lookupFriendHandle();
        return;
      }

      if (typeof showToast === 'function') {
        showToast('Este QR no pertenece a un restaurante o perfil de Crowed.');
      }
    },

    setScanTable: function (val) {
      hubState.scanTable = String(val || '');
    },

    enterRestaurantWithTable: function (slug) {
      var tblEl = document.getElementById('cs-table-input');
      var tbl = tblEl ? tblEl.value.trim() : hubState.scanTable.trim();
      hubState.scanTable = tbl;
      if (typeof window.openRestaurantFromHub === 'function') {
        window.openRestaurantFromHub(slug || 'escandon', tbl ? { table: tbl } : {});
      }
    },

    enterCustomCode: function () {
      var codeEl = document.getElementById('cs-venue-code-input');
      var raw = String(codeEl ? codeEl.value : hubState.scanVenueCode || '').trim();
      if (!raw) {
        if (typeof showToast === 'function') showToast('Escribe un código de restaurante, por ejemplo: escandon');
        return;
      }
      if (/^https?:\/\//i.test(raw) || /[./:?@]/.test(raw)) {
        window.CrowedHub.handleScannedQr(raw);
        return;
      }
      var slug = raw.toLowerCase().replace(/[^a-z0-9_-]/g, '');
      hubState.scanVenueCode = slug;
      if (!slug) {
        if (typeof showToast === 'function') showToast('Escribe un código de restaurante, por ejemplo: escandon');
        return;
      }
      var match = HUB_VENUES.find(function (v) { return v.slug === slug; });
      if (match && !match.live) {
        if (typeof showToast === 'function') showToast(match.name + ' aún no activa pedidos en línea. Prueba con escandon.');
        return;
      }
      if (typeof window.openRestaurantFromHub === 'function') {
        window.openRestaurantFromHub(slug);
      }
    }
  };

  function bootCrowedHub() {
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (hubState.friendDetailUid) {
          window.CrowedHub.closeFriendDetail();
          return;
        }
        if (hubState.scanOpen) {
          window.CrowedHub.closeScanSheet();
        }
      }
    });

    if (typeof currentView !== 'undefined' && currentView === 'hub') {
      renderHubContent();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCrowedHub);
  } else {
    bootCrowedHub();
  }
})();
