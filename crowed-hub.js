(function () {
  'use strict';

  var CH_SVG = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.4" y2="16.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3 1.7-1.1 3.2 1.1 3.2-3 1.7-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3-1.7 1.1-3.2-1.1-3.2 3-1.7.9-3.3 3.4.5L12 2z"/><polyline points="9 12 11 14 15 10"/></svg>',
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
    dots: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="18.5" r="1.5"/></svg>'
  };

  var HUB_VENUES = [
    {
      slug: 'escandon',
      name: 'Escandón',
      cuisine: 'Tacos y Hot Dogs',
      zone: 'CDMX · Condesa / Escandón',
      tag: 'EN VIVO',
      live: true,
      favorite: true,
      nearby: true,
      visits: '6 visitas',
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
      favorite: true,
      nearby: true,
      visits: '5 visitas',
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
      favorite: true,
      nearby: true,
      visits: '4 visitas',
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
      visits: '2 visitas',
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
      visits: '1 visita',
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
      visits: 'Nuevo',
      image: '',
      posterWord: 'MARISCOS',
      gradient: 'linear-gradient(155deg, #12313b 0%, #0b1920 58%, #09090d 100%)'
    }
  ];

  var HUB_STAMPS = [
    {
      id: 'escandon',
      title: 'Escandón',
      sub: 'Tacos & Hot Dogs',
      stat: '4 / 5 sellos',
      unlocked: true,
      word: '01',
      gradient: 'linear-gradient(155deg, #2b1a10 0%, #130d0a 100%)'
    },
    {
      id: 'ruta-taco',
      title: 'Ruta del Taco',
      sub: 'Ciudad de México',
      stat: 'Obtenido',
      unlocked: true,
      word: '02',
      gradient: 'linear-gradient(155deg, #2f2010 0%, #12100b 100%)'
    },
    {
      id: 'noctambulo',
      title: 'Noctámbulo',
      sub: 'Cenas después 21h',
      stat: 'Obtenido',
      unlocked: true,
      word: '03',
      gradient: 'linear-gradient(155deg, #1a2234 0%, #0c1018 100%)'
    },
    {
      id: 'anfitrion',
      title: 'Anfitrión',
      sub: 'Mesa compartida',
      stat: 'Obtenido',
      unlocked: true,
      word: '04',
      gradient: 'linear-gradient(155deg, #182b24 0%, #0b1411 100%)'
    },
    {
      id: 'cafe-onda',
      title: 'Café Onda',
      sub: 'Mañanas de barra',
      stat: '2 / 5 sellos',
      unlocked: false,
      word: '05',
      gradient: 'linear-gradient(155deg, #1c1d22 0%, #0d0e11 100%)'
    },
    {
      id: 'leyenda',
      title: 'Leyenda Crowed',
      sub: '30 visitas totales',
      stat: '18 / 30',
      unlocked: false,
      word: '06',
      gradient: 'linear-gradient(155deg, #221d24 0%, #0e0c10 100%)'
    }
  ];

  var HUB_FRIENDS = [
    {
      handle: '@ana',
      name: 'Ana',
      meta: '7 mesas juntos',
      initials: 'AN',
      gradient: 'linear-gradient(155deg, #23202d 0%, #111017 100%)'
    },
    {
      handle: '@carlos',
      name: 'Carlos',
      meta: '5 mesas juntos',
      initials: 'CA',
      gradient: 'linear-gradient(155deg, #192b29 0%, #0d1616 100%)'
    },
    {
      handle: '@sofia',
      name: 'Sofía',
      meta: '4 mesas juntos',
      initials: 'SO',
      gradient: 'linear-gradient(155deg, #2e2019 0%, #150f0c 100%)'
    }
  ];

  var hubState = {
    activeTab: 'restaurants', // 'restaurants' | 'stamps' | 'friends'
    filterByTab: {
      restaurants: 'all',
      stamps: 'all',
      friends: 'frequent'
    },
    searchOpen: false,
    searchQuery: '',
    friendLookupQuery: '',
    friendLookupStatus: 'idle', // 'idle' | 'loading' | 'found' | 'not_found' | 'invalid'
    friendLookupResult: null,
    scanOpen: false,
    scanTable: '',
    scanVenueCode: ''
  };

  function esc(str) {
    return String(str == null ? '' : str)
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

  function cleanHandleKey(raw) {
    return String(raw || '')
      .trim()
      .replace(/^@+/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '');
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

  function getHubIdentity() {
    var authProf = getActiveAuthProfile();
    var loy = (typeof window.loyaltyProfile !== 'undefined' && window.loyaltyProfile) ? window.loyaltyProfile : null;
    var visitsCount = authProf
      ? Math.max(Number(authProf.visitsCount || 0), loy ? Number(loy.visits || 0) : 0, 1)
      : (loy && loy.visits ? Number(loy.visits) : 18);
    var stampsCount = authProf
      ? Math.max(Number(authProf.stampsCount || 0), loy ? Number(loy.stamps || 0) : 0, 4)
      : (loy && loy.stamps ? Number(loy.stamps) : 4);
    var friendsCount = HUB_FRIENDS.length;

    if (authProf) {
      return {
        loggedIn: true,
        displayName: authProf.displayName || 'Comensal Crowed',
        username: authProf.username || '@comensal',
        photoURL: authProf.photoURL || '',
        bio: authProf.bio || 'Explora menús, colecciona sellos y ordena directo en mesa.',
        passportCode: authProf.passportCode || 'CRW-000123',
        verified: true,
        visitsCount: visitsCount,
        stampsCount: stampsCount,
        friendsCount: friendsCount
      };
    }

    return {
      loggedIn: false,
      displayName: 'Tu perfil Crowed',
      username: '@invitado',
      photoURL: '',
      bio: 'Inicia sesión para reservar tu @usuario único y guardar tus sellos.',
      passportCode: 'CRW-000123',
      verified: false,
      visitsCount: visitsCount,
      stampsCount: stampsCount,
      friendsCount: friendsCount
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

  function getFilteredVenues() {
    var filter = hubState.filterByTab.restaurants || 'all';
    var q = String(hubState.searchQuery || '').trim().toLowerCase().replace(/^@/, '');
    return HUB_VENUES.filter(function (v) {
      if (filter === 'live' && !v.live) return false;
      if (filter === 'favorites' && !v.favorite) return false;
      if (filter === 'nearby' && !v.nearby) return false;
      if (q) {
        var hay = (v.name + ' ' + v.cuisine + ' ' + v.zone + ' ' + v.slug).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function getFilteredStamps() {
    var filter = hubState.filterByTab.stamps || 'all';
    var q = String(hubState.searchQuery || '').trim().toLowerCase();
    return HUB_STAMPS.filter(function (s) {
      if (filter === 'unlocked' && !s.unlocked) return false;
      if (filter === 'locked' && s.unlocked) return false;
      if (q) {
        var hay = (s.title + ' ' + s.sub + ' ' + s.stat).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function getFilteredFriends() {
    var q = String(hubState.searchQuery || '').trim().toLowerCase();
    return HUB_FRIENDS.filter(function (f) {
      if (!q) return true;
      return (f.handle + ' ' + f.name).toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderFilterChipsHtml() {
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
      list = [
        { id: 'frequent', label: 'Frecuentes' },
        { id: 'lookup', label: 'Buscar @' }
      ];
    } else {
      list = [
        { id: 'all', label: 'Todos' },
        { id: 'live', label: 'Activos' },
        { id: 'favorites', label: 'Favoritos' },
        { id: 'nearby', label: 'Cerca' }
      ];
    }

    return '<div class="chub-filters" role="group" aria-label="Filtros">' +
      list.map(function (chip) {
        return '<button type="button" class="chub-chip' + (activeFilter === chip.id ? ' active' : '') + '" onclick="CrowedHub.setFilter(\'' + chip.id + '\')">' + esc(chip.label) + '</button>';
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
            '<span class="chub-card-meta">' + esc(v.visits) + '</span>' +
          '</div>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function renderStampsGrid() {
    var items = getFilteredStamps();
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
      return '<div class="chub-lookup-feedback">Buscando @usuario en Crowed...</div>';
    }
    if (st === 'invalid') {
      return '<div class="chub-lookup-feedback is-warn">Escribe al menos 3 caracteres después del @.</div>';
    }
    if (st === 'found' && res) {
      return '<div class="chub-lookup-feedback is-found">' +
        '<div class="chub-lookup-info">' +
          '<strong>' + esc(res.username) + '</strong>' +
          '<span>Perfil verificado en Crowed · Solicitudes de amistad disponibles en Fase 4</span>' +
        '</div>' +
        '<span class="chub-lookup-badge">Activo</span>' +
      '</div>';
    }
    return '<div class="chub-lookup-feedback">No encontramos ese @username todavía en Crowed.</div>';
  }

  function renderFriendsPanel() {
    var items = getFilteredFriends();
    var searchBox =
      '<div class="chub-friends-search">' +
        '<form class="chub-friend-form" onsubmit="event.preventDefault();CrowedHub.lookupFriendHandle();">' +
          '<div class="chub-friend-input-wrap">' +
            '<span class="chub-at-prefix">@</span>' +
            '<input id="chub-friend-handle-input" type="text" class="chub-friend-input" placeholder="Buscar por @usuario en Crowed" value="' + esc(hubState.friendLookupQuery) + '" autocomplete="off" autocapitalize="none" />' +
          '</div>' +
          '<button type="submit" class="chub-friend-submit">Buscar</button>' +
        '</form>' +
        renderFriendLookupResultHtml() +
      '</div>';

    var gridHtml = '<div class="chub-grid">' +
      items.map(function (f) {
        return '<button type="button" class="chub-card chub-friend-card" onclick="if(typeof openClientProfileDemo===\'function\'){openClientProfileDemo();}">' +
          '<div class="chub-card-poster" style="background:' + esc(f.gradient) + '">' +
            '<span class="chub-friend-monogram">' + esc(f.initials) + '</span>' +
          '</div>' +
          '<div class="chub-card-scrim"></div>' +
          '<div class="chub-card-top">' +
            '<span class="chub-card-pill">AMIGO</span>' +
          '</div>' +
          '<div class="chub-card-bottom">' +
            '<span class="chub-card-title">' + esc(f.name) + '</span>' +
            '<span class="chub-card-sub">' + esc(f.handle) + '</span>' +
            '<span class="chub-card-meta">' + esc(f.meta) + '</span>' +
          '</div>' +
        '</button>';
      }).join('') +
    '</div>';

    return searchBox + gridHtml;
  }

  function renderHubContent() {
    var root = document.getElementById('view-crowed-hub');
    if (!root) return;

    var identity = getHubIdentity();
    var activeOrder = getActiveOrderRecord();
    var tab = hubState.activeTab;

    var tabPanelHtml = '';
    if (tab === 'stamps') {
      tabPanelHtml = renderStampsGrid();
    } else if (tab === 'friends') {
      tabPanelHtml = renderFriendsPanel();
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

    var scrollContainer = root.querySelector('.chub-scroll');
    var prevScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;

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
            '<button type="button" role="tab" aria-selected="' + (tab === 'friends' ? 'true' : 'false') + '" class="chub-tab' + (tab === 'friends' ? ' active' : '') + '" onclick="CrowedHub.setTab(\'friends\')">Amigos</button>' +
          '</nav>' +

          renderFilterChipsHtml() +

          '<section class="chub-content">' +
            tabPanelHtml +
          '</section>' +
        '</div>' +

        '<nav class="chub-dock" aria-label="Navegación rápida Crowed">' +
          '<div class="chub-dock-pill">' +
            '<button type="button" class="chub-dock-btn' + (tab === 'restaurants' ? ' is-active' : '') + '" onclick="CrowedHub.goHome()" aria-label="Inicio">' +
              CH_SVG.home +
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
  }

  function renderScanSheetContent() {
    var sheet = document.getElementById('crowed-scan-sheet');
    if (!sheet) return;

    sheet.innerHTML =
      '<div class="cs-handle" aria-hidden="true"></div>' +
      '<div class="cs-head">' +
        '<div>' +
          '<span class="cs-kicker">CROWED SCANNER</span>' +
          '<h2 class="cs-title">Scan to order</h2>' +
          '<p class="cs-sub">Escanea el código QR de tu mesa o entra directo a un menú activo</p>' +
        '</div>' +
        '<button type="button" class="cs-close" onclick="CrowedHub.closeScanSheet()" aria-label="Cerrar">' + CH_SVG.close + '</button>' +
      '</div>' +

      '<div class="cs-viewfinder" aria-label="Vista previa del escáner QR">' +
        '<div class="cs-vf-corners">' +
          '<span class="cs-c tl"></span><span class="cs-c tr"></span>' +
          '<span class="cs-c bl"></span><span class="cs-c br"></span>' +
        '</div>' +
        '<div class="cs-vf-laser" aria-hidden="true"></div>' +
        '<div class="cs-vf-center">' +
          CH_SVG.qr +
          '<span class="cs-vf-badge">Cámara QR en vivo · Fase 3</span>' +
          '<p class="cs-vf-hint">Mientras habilitamos la cámara en vivo, entra directo a tu restaurante o indica tu mesa abajo.</p>' +
        '</div>' +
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
        hubState.friendLookupQuery = cleanHandleKey(hubState.searchQuery);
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
      var key = cleanHandleKey(raw);
      hubState.friendLookupQuery = key;

      if (!key || key.length < 3) {
        hubState.friendLookupStatus = 'invalid';
        hubState.friendLookupResult = null;
        renderHubContent();
        return;
      }

      var base = getRtdbBaseUrl();
      if (!base) {
        hubState.friendLookupStatus = 'not_found';
        hubState.friendLookupResult = null;
        renderHubContent();
        return;
      }

      hubState.friendLookupStatus = 'loading';
      hubState.friendLookupResult = null;
      renderHubContent();

      var settled = false;
      var finishLookup = function (status, result) {
        if (settled) return;
        settled = true;
        hubState.friendLookupStatus = status;
        hubState.friendLookupResult = result || null;
        renderHubContent();
      };

      var timerId = setTimeout(function () {
        finishLookup('not_found', null);
      }, 3500);

      fetch(base + '/crowed_usernames/' + encodeURIComponent(key) + '.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (record) {
          clearTimeout(timerId);
          if (record && record.uid) {
            finishLookup('found', {
              username: record.username || ('@' + key),
              uid: record.uid
            });
          } else {
            finishLookup('not_found', null);
          }
        })
        .catch(function () {
          clearTimeout(timerId);
          finishLookup('not_found', null);
        });
    },

    openScanSheet: function () {
      var ov = document.getElementById('crowed-scan-overlay');
      var sheet = document.getElementById('crowed-scan-sheet');
      if (!ov || !sheet) return;
      renderScanSheetContent();
      ov.classList.remove('hidden');
      sheet.classList.remove('hidden');
      void sheet.offsetWidth;
      ov.classList.add('open');
      sheet.classList.add('open');
      hubState.scanOpen = true;
    },

    closeScanSheet: function (immediate) {
      var ov = document.getElementById('crowed-scan-overlay');
      var sheet = document.getElementById('crowed-scan-sheet');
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
      var raw = codeEl ? codeEl.value : hubState.scanVenueCode;
      var slug = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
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
      if (ev.key === 'Escape' && hubState.scanOpen) {
        window.CrowedHub.closeScanSheet();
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
