(function () {
  'use strict';

  var STORAGE_PREFS_KEY = 'crowed_social_prefs_v1';

  var CD_SVG = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><line x1="12" y1="3" x2="12" y2="9.8"/><line x1="12" y1="14.2" x2="12" y2="21"/><line x1="4.2" y1="7.5" x2="10.1" y2="10.9"/><line x1="13.9" y1="13.1" x2="19.8" y2="16.5"/><line x1="19.8" y1="7.5" x2="13.9" y2="10.9"/><line x1="10.1" y1="13.1" x2="4.2" y2="16.5"/></svg>',
    volumeOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>',
    volumeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2.5 15.09 8.62 21.85 9.6 16.92 14.4 18.08 21.13 12 17.95 5.92 21.13 7.08 14.4 2.15 9.6 8.91 8.62 12 2.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    menuBook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',
    discover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M4 16v3a1 1 0 0 0 1 1h3"/><path d="M16 20h3a1 1 0 0 0 1-1v-3"/><rect x="7.5" y="7.5" width="3.5" height="3.5" rx="0.5"/><rect x="13" y="7.5" width="3.5" height="3.5" rx="0.5"/><rect x="7.5" y="13" width="3.5" height="3.5" rx="0.5"/><path d="M13 13h2v2h-2z"/></svg>',
    passport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="10.5" r="3.4"/><line x1="8.5" y1="10.5" x2="15.5" y2="10.5"/><line x1="8" y1="17.2" x2="16" y2="17.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>'
  };

  var MOOD_OPTIONS = [
    { id: 'all', label: 'Todo' },
    { id: 'fresco', label: 'Fresco' },
    { id: 'rapido', label: 'Rápido' },
    { id: 'nocturno', label: 'Nocturno' },
    { id: 'cafe', label: 'Café' },
    { id: 'compartir', label: 'Compartir' },
    { id: 'picante', label: 'Picante' }
  ];

  var DISCOVER_VENUES = [
    {
      slug: 'escandon',
      name: 'Escandón',
      cuisine: 'Tacos y Hot Dogs',
      zone: 'Col. Escandón · CDMX',
      live: true,
      isOpen: true,
      statusLabel: 'Abierto · 15–20 min',
      moods: ['rapido', 'nocturno', 'compartir', 'picante'],
      avatarImg: 'assets/escandon-hero-logo.jpg',
      wheelColor: '#c2410c',
      clips: [
        {
          id: 'esc_clip_1',
          caption: 'Bistec asado directo al comal con cebolla morada, cilantro y salsa de la casa.',
          creator: '@santi_eats',
          likes: 342,
          dishId: 'taco_bistec',
          dishName: 'Taco de bistec',
          dishPrice: '$28',
          image: 'assets/food/taco_bistec.png',
          badgeBg: 'radial-gradient(circle at 50% 42%, #3a1f10 0%, #160c07 62%, #08080a 100%)',
          kicker: 'CLIP DEL COMAL · TACOS',
          videoUrl: ''
        },
        {
          id: 'esc_clip_2',
          caption: 'Salchicha envuelta en tocino crujiente con chiles curados y aderezos.',
          creator: '@sofia.food',
          likes: 289,
          dishId: 'hotdog_tocino',
          dishName: 'Hot dog con tocino',
          dishPrice: '$45',
          image: 'assets/food/hotdog_base.png',
          badgeBg: 'radial-gradient(circle at 50% 42%, #3b2412 0%, #170e08 62%, #08080a 100%)',
          kicker: 'ESPECIAL DE LA BARRA',
          videoUrl: ''
        },
        {
          id: 'esc_clip_3',
          caption: 'Longaniza dorada al punto en tortilla recién calentada.',
          creator: '@diego_cdmx',
          likes: 214,
          dishId: 'taco_longaniza',
          dishName: 'Taco de longaniza',
          dishPrice: '$28',
          image: 'assets/food/taco_longaniza.png',
          badgeBg: 'radial-gradient(circle at 50% 42%, #351610 0%, #140908 62%, #08080a 100%)',
          kicker: 'RECOMENDADO DE NOCHE',
          videoUrl: ''
        }
      ]
    },
    {
      slug: 'barra-pacifico',
      name: 'Barra Pacífico',
      cuisine: 'Aguachile & Tostadas',
      zone: 'Col. Narvarte · CDMX',
      live: false,
      isOpen: true,
      statusLabel: 'Abierto · 15–20 min',
      moods: ['fresco', 'compartir', 'picante'],
      avatarImg: '',
      avatarInit: 'BP',
      wheelColor: '#0e7490',
      clips: [
        {
          id: 'bp_clip_1',
          caption: 'Aguachile verde de camarón con pepino persa, cebolla morada y serrano.',
          creator: '@marina_narvarte',
          likes: 418,
          dishId: '',
          dishName: 'Aguachile verde',
          dishPrice: '$145',
          image: '',
          displayWord: 'AGUACHILE',
          badgeBg: 'radial-gradient(circle at 50% 40%, #11434b 0%, #092128 62%, #070b0d 100%)',
          kicker: 'FRESCO DEL DÍA · MARISCOS',
          videoUrl: ''
        },
        {
          id: 'bp_clip_2',
          caption: 'Atún sellado en ajonjolí sobre tostada artesanal con poro frito.',
          creator: '@ana_mesa4',
          likes: 305,
          dishId: '',
          dishName: 'Tostada de atún',
          dishPrice: '$95',
          image: '',
          displayWord: 'TOSTADA',
          badgeBg: 'radial-gradient(circle at 50% 40%, #133b4d 0%, #0a1b24 62%, #07090d 100%)',
          kicker: 'PARA COMPARTIR',
          videoUrl: ''
        }
      ]
    },
    {
      slug: 'cafe-onda',
      name: 'Café Onda',
      cuisine: 'Café de Especialidad',
      zone: 'Col. Juárez · CDMX',
      live: false,
      isOpen: true,
      statusLabel: 'Abierto · 8–12 min',
      moods: ['cafe', 'fresco', 'rapido'],
      avatarImg: '',
      avatarInit: 'CO',
      wheelColor: '#047857',
      clips: [
        {
          id: 'co_clip_1',
          caption: 'Doble espresso de origen Oaxaca sobre agua tónica y piel de toronja.',
          creator: '@valeria_cafe',
          likes: 512,
          dishId: '',
          dishName: 'Cold Brew Tónica',
          dishPrice: '$75',
          image: '',
          displayWord: 'COLD BREW',
          badgeBg: 'radial-gradient(circle at 50% 40%, #193b36 0%, #0c1f1d 62%, #07090a 100%)',
          kicker: 'BARRA DE ESPECIALIDAD',
          videoUrl: ''
        },
        {
          id: 'co_clip_2',
          caption: 'Hojaldre de mantequilla francesa relleno de praliné de pistache tostado.',
          creator: '@mateo.juarez',
          likes: 390,
          dishId: '',
          dishName: 'Croissant de pistache',
          dishPrice: '$85',
          image: '',
          displayWord: 'HORNEADO',
          badgeBg: 'radial-gradient(circle at 50% 40%, #2a3324 0%, #131811 62%, #080909 100%)',
          kicker: 'RECIÉN SALIDO',
          videoUrl: ''
        }
      ]
    },
    {
      slug: 'tacos-rey',
      name: 'Tacos Rey',
      cuisine: 'Taquería Tradicional',
      zone: 'Roma Norte · CDMX',
      live: false,
      isOpen: true,
      statusLabel: 'Abierto · 10–15 min',
      moods: ['rapido', 'nocturno', 'picante'],
      avatarImg: '',
      avatarInit: 'TR',
      wheelColor: '#b91c1c',
      clips: [
        {
          id: 'tr_clip_1',
          caption: 'Corte directo del trompo con piña caramelizada y salsa de chile de árbol.',
          creator: '@luis_mx',
          likes: 477,
          dishId: '',
          dishName: 'Orden al pastor',
          dishPrice: '$90',
          image: '',
          displayWord: 'AL PASTOR',
          badgeBg: 'radial-gradient(circle at 50% 40%, #4d1b12 0%, #200c08 62%, #090707 100%)',
          kicker: 'TROMPO EN VIVO',
          videoUrl: ''
        },
        {
          id: 'tr_clip_2',
          caption: 'Tortilla dorada al comal con queso fundido y carne bien sazonada.',
          creator: '@fer.roma',
          likes: 263,
          dishId: '',
          dishName: 'Volcán con queso',
          dishPrice: '$55',
          image: '',
          displayWord: 'VOLCÁN',
          badgeBg: 'radial-gradient(circle at 50% 40%, #422211 0%, #1c0f08 62%, #080809 100%)',
          kicker: 'FAVORITO NOCTURNO',
          videoUrl: ''
        }
      ]
    },
    {
      slug: 'bistro-roma',
      name: 'Bistro Roma',
      cuisine: 'Fuego & Brasa',
      zone: 'Roma Sur · CDMX',
      live: false,
      isOpen: true,
      statusLabel: 'Abierto · 20–25 min',
      moods: ['compartir', 'nocturno'],
      avatarImg: 'assets/pinch-burger-hero.jpg',
      wheelColor: '#7c3aed',
      clips: [
        {
          id: 'br_clip_1',
          caption: 'Doble carne smash en plancha de hierro con queso cheddar añejo y pan brioche.',
          creator: '@diego_cdmx',
          likes: 619,
          dishId: '',
          dishName: 'Smash Burger de autor',
          dishPrice: '$175',
          image: 'assets/pinch-burger-hero.jpg',
          badgeBg: 'radial-gradient(circle at 50% 40%, #2f2036 0%, #140e18 62%, #08080b 100%)',
          kicker: 'BRASA Y PLANCHA',
          videoUrl: ''
        },
        {
          id: 'br_clip_2',
          caption: 'Papas rústicas al romero con aceite de trufa negra y parmesano.',
          creator: '@sofia.food',
          likes: 241,
          dishId: '',
          dishName: 'Papas trufadas',
          dishPrice: '$95',
          image: '',
          displayWord: 'TRUFADAS',
          badgeBg: 'radial-gradient(circle at 50% 40%, #2c2638 0%, #13101a 62%, #08080b 100%)',
          kicker: 'AL CENTRO DE LA MESA',
          videoUrl: ''
        }
      ]
    },
    {
      slug: 'ramen-ko',
      name: 'Ramen Kō',
      cuisine: 'Izakaya Nocturno',
      zone: 'Cuauhtémoc · CDMX',
      live: false,
      isOpen: true,
      statusLabel: 'Abierto · 18–22 min',
      moods: ['nocturno', 'picante'],
      avatarImg: '',
      avatarInit: 'RK',
      wheelColor: '#1d4ed8',
      clips: [
        {
          id: 'rk_clip_1',
          caption: 'Caldo tonkotsu cocido 14 horas con fideo artesanal y chashu sellado.',
          creator: '@kenji.mx',
          likes: 384,
          dishId: '',
          dishName: 'Ramen Tonkotsu',
          dishPrice: '$195',
          image: '',
          displayWord: 'TONKOTSU',
          badgeBg: 'radial-gradient(circle at 50% 40%, #182b47 0%, #0b1424 62%, #07090d 100%)',
          kicker: 'BARRA JAPONESA',
          videoUrl: ''
        },
        {
          id: 'rk_clip_2',
          caption: 'Gyozas selladas al vapor y sartén con aceite de chile crujiente.',
          creator: '@ana_mesa4',
          likes: 229,
          dishId: '',
          dishName: 'Gyozas al carbón',
          dishPrice: '$110',
          image: '',
          displayWord: 'GYOZAS',
          badgeBg: 'radial-gradient(circle at 50% 40%, #242142 0%, #100f20 62%, #07080c 100%)',
          kicker: 'ENTRADA CALIENTE',
          videoUrl: ''
        }
      ]
    }
  ];

  var discoverState = {
    mood: 'all',
    slideByVenue: {}, // slug -> index
    prefs: loadPrefs(),
    rouletteOpen: false,
    rouletteMood: 'all',
    rouletteSpinning: false,
    rouletteRotation: 0,
    rouletteWinner: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPrefs() {
    try {
      var raw = localStorage.getItem(STORAGE_PREFS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            following: Array.isArray(parsed.following) ? parsed.following : [],
            liked: Array.isArray(parsed.liked) ? parsed.liked : [],
            saved: Array.isArray(parsed.saved) ? parsed.saved : [],
            muted: typeof parsed.muted === 'boolean' ? parsed.muted : true
          };
        }
      }
    } catch (e) {}
    return { following: [], liked: [], saved: [], muted: true };
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(discoverState.prefs));
    } catch (e) {}
  }

  function notifySocialChanged() {
    if (typeof currentView !== 'undefined' && currentView === 'discover') {
      renderDiscoverView();
    }
    if (window.CrowedHub && typeof window.CrowedHub.render === 'function') {
      window.CrowedHub.render();
    }
    if (typeof window.refreshCrowedProfileUI === 'function') {
      window.refreshCrowedProfileUI();
    }
  }

  function getFilteredVenues(moodOverride) {
    var m = moodOverride || discoverState.mood || 'all';
    if (m === 'all') return DISCOVER_VENUES.slice();
    return DISCOVER_VENUES.filter(function (v) {
      return Array.isArray(v.moods) && v.moods.indexOf(m) !== -1;
    });
  }

  function getVenueRatingInfo(slug) {
    if (window.CrowedReviews && typeof window.CrowedReviews.getVenueSummary === 'function') {
      return window.CrowedReviews.getVenueSummary(slug);
    }
    return { avg: '4.9', count: 96 };
  }

  function getActiveAuthIdentity() {
    var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;
    return {
      loggedIn: Boolean(authProf),
      photoURL: authProf ? (authProf.photoURL || '') : '',
      displayName: authProf ? (authProf.displayName || 'Crowed') : 'Crowed'
    };
  }

  function renderDockAvatar() {
    var id = getActiveAuthIdentity();
    if (id.photoURL) {
      return '<img src="' + esc(id.photoURL) + '" alt="' + esc(id.displayName) + '" class="chub-dock-av-img" referrerPolicy="no-referrer" />';
    }
    if (id.loggedIn) {
      var init = String(id.displayName || 'CR').trim().slice(0, 2).toUpperCase();
      return '<span class="chub-dock-av-init">' + esc(init) + '</span>';
    }
    return '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" class="chub-dock-av-crow" />';
  }

  function toggleInArray(arr, val) {
    var idx = arr.indexOf(val);
    if (idx === -1) {
      arr.push(val);
      return true;
    }
    arr.splice(idx, 1);
    return false;
  }

  function openVenueMenuOrNotice(venue, dishId) {
    if (!venue) return;
    if (venue.live && typeof window.openRestaurantFromHub === 'function') {
      window.openRestaurantFromHub(venue.slug, dishId ? { dishId: dishId } : {});
      return;
    }
    if (typeof showToast === 'function') {
      showToast(venue.name + ' llega pronto a Crowed. Abre Escandón para pedir en vivo.');
    }
  }

  function renderSlideMedia(clip) {
    if (clip.videoUrl) {
      return '<video class="cd-video" src="' + esc(clip.videoUrl) + '" autoplay loop playsinline ' + (discoverState.prefs.muted ? 'muted' : '') + '></video>';
    }
    if (clip.image) {
      var isPlateAsset = clip.image.indexOf('assets/food/') === 0;
      return '<div class="cd-clip-stage" style="background:' + esc(clip.badgeBg) + '">' +
        '<img src="' + esc(clip.image) + '" alt="' + esc(clip.dishName) + '" class="' + (isPlateAsset ? 'cd-plate-art' : 'cd-photo-bg') + '" />' +
      '</div>';
    }
    return '<div class="cd-clip-stage" style="background:' + esc(clip.badgeBg) + '">' +
      '<span class="cd-stage-word">' + esc(clip.displayWord || clip.dishName.toUpperCase()) + '</span>' +
    '</div>';
  }

  function renderDiscoverView() {
    var root = document.getElementById('view-discover');
    if (!root) return;

    var venues = getFilteredVenues();
    var avatarAction = getActiveAuthIdentity().loggedIn
      ? 'if(typeof openClientProfileDemo===\'function\')openClientProfileDemo();'
      : 'if(window.CrowedAuth)CrowedAuth.openModal(\'login\');';

    var hudHtml =
      '<header class="cd-top-hud">' +
        '<div class="cd-hud-row">' +
          '<button type="button" class="cd-hud-back" onclick="if(typeof openCrowedHub===\'function\')openCrowedHub();">' +
            CD_SVG.back +
            '<span>Discover</span>' +
          '</button>' +
          '<div class="cd-hud-actions">' +
            '<button type="button" class="cd-roulette-trigger" onclick="CrowedDiscover.openRoulette()">' +
              CD_SVG.wheel +
              '<span>Ruleta</span>' +
            '</button>' +
            '<button type="button" class="cd-sound-btn" onclick="CrowedDiscover.toggleMute()" aria-label="' + (discoverState.prefs.muted ? 'Activar sonido' : 'Silenciar') + '" title="' + (discoverState.prefs.muted ? 'Sonido silenciado' : 'Sonido activo') + '">' +
              (discoverState.prefs.muted ? CD_SVG.volumeOff : CD_SVG.volumeOn) +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cd-mood-strip" role="group" aria-label="Hoy quiero">' +
          '<span class="cd-mood-prefix">Hoy quiero</span>' +
          MOOD_OPTIONS.map(function (m) {
            var active = discoverState.mood === m.id;
            return '<button type="button" class="cd-mood-pill' + (active ? ' active' : '') + '" onclick="CrowedDiscover.setMood(\'' + m.id + '\')">' + esc(m.label) + '</button>';
          }).join('') +
        '</div>' +
      '</header>';

    var rowsHtml = venues.map(function (v) {
      var activeSlide = Math.max(0, Math.min(v.clips.length - 1, Number(discoverState.slideByVenue[v.slug]) || 0));
      var isFollowed = discoverState.prefs.following.indexOf(v.slug) !== -1;
      var isSaved = discoverState.prefs.saved.indexOf(v.slug) !== -1;
      var revInfo = getVenueRatingInfo(v.slug);

      var storyBarsHtml =
        '<div class="cd-story-bars" id="cd-bars-' + esc(v.slug) + '">' +
          v.clips.map(function (c, idx) {
            return '<button type="button" class="cd-story-seg' + (idx === activeSlide ? ' active' : '') + '" onclick="CrowedDiscover.goToSlide(\'' + esc(v.slug) + '\',' + idx + ')" aria-label="Clip ' + (idx + 1) + ' de ' + esc(v.name) + '"></button>';
          }).join('') +
        '</div>';

      var slidesHtml = v.clips.map(function (clip, cIdx) {
        var isLiked = discoverState.prefs.liked.indexOf(clip.id) !== -1;
        var likesTotal = Number(clip.likes || 0) + (isLiked ? 1 : 0);

        var avatarInner = v.avatarImg
          ? '<img src="' + esc(v.avatarImg) + '" alt="' + esc(v.name) + '" />'
          : '<span>' + esc(v.avatarInit || v.name.slice(0, 2).toUpperCase()) + '</span>';

        return '<article class="cd-clip-slide" data-venue="' + esc(v.slug) + '" data-slide="' + cIdx + '">' +
          renderSlideMedia(clip) +
          '<div class="cd-clip-scrim"></div>' +

          '<div class="cd-status-row">' +
            '<span class="cd-open-pill"><span class="cd-open-dot"></span><span>' + esc(v.statusLabel) + '</span></span>' +
            '<button type="button" class="cd-rating-pill" onclick="if(window.CrowedReviews)CrowedReviews.openSheet(\'' + esc(v.slug) + '\');">' +
              CD_SVG.star +
              '<strong>' + esc(revInfo.avg) + '</strong>' +
              '<span>(' + esc(revInfo.count) + ')</span>' +
            '</button>' +
          '</div>' +

          (v.clips.length > 1
            ? '<div class="cd-slide-nav-btns">' +
                (cIdx > 0 ? '<button type="button" class="cd-slide-arrow is-prev" onclick="CrowedDiscover.stepSlide(\'' + esc(v.slug) + '\',-1)" aria-label="Clip anterior">' + CD_SVG.chevronLeft + '</button>' : '<span></span>') +
                (cIdx < v.clips.length - 1 ? '<button type="button" class="cd-slide-arrow is-next" onclick="CrowedDiscover.stepSlide(\'' + esc(v.slug) + '\',1)" aria-label="Siguiente clip">' + CD_SVG.chevronRight + '</button>' : '<span></span>') +
              '</div>'
            : '') +

          '<div class="cd-right-rail">' +
            '<div class="cd-rail-av-wrap">' +
              '<button type="button" class="cd-rail-avatar" onclick="CrowedDiscover.openVenue(\'' + esc(v.slug) + '\')" aria-label="Ver ' + esc(v.name) + '">' +
                avatarInner +
              '</button>' +
              '<button type="button" class="cd-follow-mini' + (isFollowed ? ' is-on' : '') + '" onclick="CrowedDiscover.toggleFollow(\'' + esc(v.slug) + '\')" aria-label="' + (isFollowed ? 'Siguiendo' : 'Seguir') + '">' +
                (isFollowed ? CD_SVG.check : CD_SVG.plus) +
              '</button>' +
            '</div>' +

            '<button type="button" class="cd-rail-btn' + (isLiked ? ' is-liked' : '') + '" onclick="CrowedDiscover.toggleLike(\'' + esc(clip.id) + '\')">' +
              (isLiked ? CD_SVG.heartFill : CD_SVG.heart) +
              '<span>' + esc(likesTotal) + '</span>' +
            '</button>' +

            '<button type="button" class="cd-rail-btn' + (isSaved ? ' is-saved' : '') + '" onclick="CrowedDiscover.toggleSave(\'' + esc(v.slug) + '\')">' +
              (isSaved ? CD_SVG.bookmarkFill : CD_SVG.bookmark) +
              '<span>' + (isSaved ? 'Guardado' : 'Guardar') + '</span>' +
            '</button>' +

            '<button type="button" class="cd-rail-btn" onclick="if(window.CrowedReviews)CrowedReviews.openSheet(\'' + esc(v.slug) + '\');">' +
              CD_SVG.message +
              '<span>Reseñas</span>' +
            '</button>' +

            '<button type="button" class="cd-rail-btn" onclick="CrowedDiscover.openVenue(\'' + esc(v.slug) + '\')">' +
              CD_SVG.menuBook +
              '<span>Menú</span>' +
            '</button>' +
          '</div>' +

          '<div class="cd-bottom-meta">' +
            '<div class="cd-venue-head">' +
              '<button type="button" class="cd-venue-name-btn" onclick="CrowedDiscover.openVenue(\'' + esc(v.slug) + '\')">' +
                '<span class="cd-venue-name">' + esc(v.name) + '</span>' +
                (v.live ? '<span class="cd-live-tag">EN VIVO</span>' : '') +
              '</button>' +
              '<button type="button" class="cd-follow-text-btn' + (isFollowed ? ' is-on' : '') + '" onclick="CrowedDiscover.toggleFollow(\'' + esc(v.slug) + '\')">' +
                (isFollowed ? 'Siguiendo' : 'Seguir') +
              '</button>' +
            '</div>' +

            '<span class="cd-clip-kicker">' + esc(clip.kicker) + ' · ' + esc(v.zone) + '</span>' +
            '<p class="cd-clip-caption">' + esc(clip.caption) + '</p>' +
            '<span class="cd-creator-credit">Publicado por ' + esc(v.name) + ' · Clip por ' + esc(clip.creator) + '</span>' +

            '<button type="button" class="cd-dish-pill" onclick="CrowedDiscover.orderTaggedDish(\'' + esc(v.slug) + '\',\'' + esc(clip.dishId || '') + '\')">' +
              '<span class="cd-dish-pill-main">' +
                '<strong>' + esc(clip.dishName) + '</strong>' +
                '<span class="cd-dish-price">' + esc(clip.dishPrice) + '</span>' +
              '</span>' +
              '<span class="cd-dish-cta">' + (v.live ? 'Pedir esto' : 'Ver lugar') + CD_SVG.arrowUpRight + '</span>' +
            '</button>' +
          '</div>' +
        '</article>';
      }).join('');

      return '<section class="cd-venue-row" data-venue-row="' + esc(v.slug) + '">' +
        storyBarsHtml +
        '<div class="cd-venue-horizontal" id="cd-horiz-' + esc(v.slug) + '" onscroll="CrowedDiscover.onHorizScroll(\'' + esc(v.slug) + '\', this)">' +
          slidesHtml +
        '</div>' +
      '</section>';
    }).join('');

    var dockHtml =
      '<nav class="chub-dock" aria-label="Navegación rápida Crowed">' +
        '<div class="chub-dock-pill is-5">' +
          '<button type="button" class="chub-dock-btn" onclick="if(typeof openCrowedHub===\'function\')openCrowedHub();" aria-label="Inicio">' + CD_SVG.home + '</button>' +
          '<button type="button" class="chub-dock-btn is-active" onclick="CrowedDiscover.render()" aria-label="Discover">' + CD_SVG.discover + '</button>' +
          '<button type="button" class="chub-dock-btn is-scan" onclick="if(typeof openCrowedHub===\'function\')openCrowedHub();if(window.CrowedHub)CrowedHub.openScanSheet();" aria-label="Scan to order">' + CD_SVG.qr + '</button>' +
          '<button type="button" class="chub-dock-btn" onclick="if(typeof openCrowedPassportModal===\'function\')openCrowedPassportModal(\'cover\');" aria-label="Crowed Passport">' + CD_SVG.passport + '</button>' +
          '<button type="button" class="chub-dock-btn is-profile" onclick="' + avatarAction + '" aria-label="Mi perfil">' +
            '<span class="chub-dock-avatar">' + renderDockAvatar() + '</span>' +
          '</button>' +
        '</div>' +
      '</nav>';

    root.innerHTML =
      '<div class="cd-shell">' +
        hudHtml +
        '<div class="cd-feed-vertical" id="cd-feed-vertical">' +
          (rowsHtml || '<div class="cd-empty-feed"><p>Sin restaurantes para este antojo.</p><button type="button" onclick="CrowedDiscover.setMood(\'all\')">Ver todos</button></div>') +
        '</div>' +
        dockHtml +
      '</div>';

    venues.forEach(function (v) {
      var idx = Number(discoverState.slideByVenue[v.slug]) || 0;
      if (idx > 0) {
        var el = document.getElementById('cd-horiz-' + v.slug);
        if (el) el.scrollLeft = idx * el.clientWidth;
      }
    });
  }

  function buildRouletteWheelSvg(candidates) {
    var total = candidates.length;
    if (!total) return '';
    if (total === 1) {
      return '<svg viewBox="0 0 240 240" class="cr-wheel-svg">' +
        '<circle cx="120" cy="120" r="114" fill="' + esc(candidates[0].wheelColor) + '" stroke="rgba(255,255,255,0.2)" stroke-width="2" />' +
        '<text x="120" y="75" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">' + esc(candidates[0].name) + '</text>' +
      '</svg>';
    }

    var cx = 120;
    var cy = 120;
    var r = 114;
    var sliceDeg = 360 / total;
    var parts = [];

    for (var i = 0; i < total; i++) {
      var startDeg = -90 + (i * sliceDeg);
      var endDeg = startDeg + sliceDeg;
      var rad1 = (startDeg * Math.PI) / 180;
      var rad2 = (endDeg * Math.PI) / 180;
      var x1 = cx + r * Math.cos(rad1);
      var y1 = cy + r * Math.sin(rad1);
      var x2 = cx + r * Math.cos(rad2);
      var y2 = cy + r * Math.sin(rad2);
      var largeArc = sliceDeg > 180 ? 1 : 0;
      var d = 'M ' + cx + ' ' + cy + ' L ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' Z';
      parts.push('<path d="' + d + '" fill="' + esc(candidates[i].wheelColor) + '" stroke="rgba(9,9,11,0.7)" stroke-width="2"></path>');

      var midDeg = startDeg + (sliceDeg / 2);
      var midRad = (midDeg * Math.PI) / 180;
      var tx = cx + 70 * Math.cos(midRad);
      var ty = cy + 70 * Math.sin(midRad);
      parts.push(
        '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (midDeg + 90).toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ')">' +
          esc(candidates[i].name) +
        '</text>'
      );
    }

    parts.push('<circle cx="120" cy="120" r="22" fill="#09090b" stroke="rgba(255,255,255,0.28)" stroke-width="2"></circle>');
    return '<svg viewBox="0 0 240 240" class="cr-wheel-svg">' + parts.join('') + '</svg>';
  }

  function renderRouletteSheet() {
    var sheet = document.getElementById('crowed-roulette-sheet');
    if (!sheet) return;

    var candidates = getFilteredVenues(discoverState.rouletteMood);
    if (!candidates.length) candidates = DISCOVER_VENUES.slice();

    var winner = discoverState.rouletteWinner;
    var winnerHtml = '';
    if (winner) {
      var revInfo = getVenueRatingInfo(winner.slug);
      var featClip = winner.clips[0];
      winnerHtml =
        '<div class="cr-result-card">' +
          '<div class="cr-res-top">' +
            '<span class="cr-res-kicker">LA RULETA ELIGIÓ PARA TI</span>' +
            '<span class="cr-res-rating">' + CD_SVG.star + '<strong>' + esc(revInfo.avg) + '</strong></span>' +
          '</div>' +
          '<h3 class="cr-res-name">' + esc(winner.name) + '</h3>' +
          '<p class="cr-res-sub">' + esc(winner.cuisine) + ' · ' + esc(winner.statusLabel) + '</p>' +
          (featClip ? '<span class="cr-res-dish">Platillo sugerido: <strong>' + esc(featClip.dishName) + ' (' + esc(featClip.dishPrice) + ')</strong></span>' : '') +
          '<div class="cr-res-actions">' +
            (winner.live
              ? '<button type="button" class="cr-res-primary" onclick="CrowedDiscover.closeRoulette();openRestaurantFromHub(\'' + esc(winner.slug) + '\');"><span>Ir al menú</span>' + CD_SVG.arrowUpRight + '</button>'
              : '<button type="button" class="cr-res-primary" onclick="CrowedDiscover.jumpToVenueInDiscover(\'' + esc(winner.slug) + '\')"><span>Ver en Discover</span>' + CD_SVG.arrowUpRight + '</button>') +
            '<button type="button" class="cr-res-sec" onclick="CrowedDiscover.spinRoulette()">Girar otra vez</button>' +
          '</div>' +
        '</div>';
    }

    sheet.innerHTML =
      '<div class="cs-handle" aria-hidden="true"></div>' +
      '<div class="cr-head">' +
        '<div>' +
          '<span class="cr-kicker">¿NO SABES QUÉ COMER HOY?</span>' +
          '<h2 class="cr-title">Ruleta Crowed</h2>' +
          '<p class="cr-sub">Elige tu antojo o deja que la ruleta decida por ti</p>' +
        '</div>' +
        '<button type="button" class="cs-close" onclick="CrowedDiscover.closeRoulette()" aria-label="Cerrar">' + CD_SVG.close + '</button>' +
      '</div>' +

      '<div class="cr-moods" role="group" aria-label="Filtro de antojo para ruleta">' +
        MOOD_OPTIONS.map(function (m) {
          var lbl = m.id === 'all' ? 'Cualquiera' : m.label;
          var act = discoverState.rouletteMood === m.id;
          return '<button type="button" class="cr-mood-chip' + (act ? ' active' : '') + '" onclick="CrowedDiscover.setRouletteMood(\'' + m.id + '\')">' + esc(lbl) + '</button>';
        }).join('') +
      '</div>' +

      '<div class="cr-wheel-stage">' +
        '<div class="cr-pointer" aria-hidden="true"></div>' +
        '<div class="cr-wheel-rotor" id="cr-wheel-rotor" style="transform: rotate(' + discoverState.rouletteRotation + 'deg);">' +
          buildRouletteWheelSvg(candidates) +
        '</div>' +
      '</div>' +

      winnerHtml +

      (!winner
        ? '<button type="button" class="cr-spin-btn" id="cr-spin-btn" ' + (discoverState.rouletteSpinning ? 'disabled' : '') + ' onclick="CrowedDiscover.spinRoulette()">' +
            CD_SVG.wheel +
            '<span>' + (discoverState.rouletteSpinning ? 'Girando...' : 'Girar ruleta (' + candidates.length + ' opciones)') + '</span>' +
          '</button>'
        : '');
  }

  window.CrowedDiscover = {
    render: renderDiscoverView,

    getAllVenues: function () {
      return DISCOVER_VENUES.slice();
    },

    getSavedSlugs: function () {
      return discoverState.prefs.saved.slice();
    },

    getFollowedSlugs: function () {
      return discoverState.prefs.following.slice();
    },

    setMood: function (moodId) {
      discoverState.mood = moodId || 'all';
      renderDiscoverView();
    },

    toggleMute: function () {
      discoverState.prefs.muted = !discoverState.prefs.muted;
      savePrefs();
      renderDiscoverView();
      if (typeof showToast === 'function') {
        showToast(discoverState.prefs.muted ? 'Sonido silenciado' : 'Sonido activado');
      }
    },

    toggleFollow: function (slug) {
      var added = toggleInArray(discoverState.prefs.following, slug);
      savePrefs();
      notifySocialChanged();
      var v = DISCOVER_VENUES.find(function (x) { return x.slug === slug; });
      if (typeof showToast === 'function' && v) {
        showToast(added ? ('Siguiendo a ' + v.name) : ('Dejaste de seguir a ' + v.name));
      }
    },

    toggleLike: function (clipId) {
      toggleInArray(discoverState.prefs.liked, clipId);
      savePrefs();
      renderDiscoverView();
    },

    toggleSave: function (slug) {
      var added = toggleInArray(discoverState.prefs.saved, slug);
      savePrefs();
      notifySocialChanged();
      var v = DISCOVER_VENUES.find(function (x) { return x.slug === slug; });
      if (typeof showToast === 'function' && v) {
        showToast(added ? (v.name + ' guardado en Por probar') : (v.name + ' quitado de Por probar'));
      }
    },

    openVenue: function (slug) {
      var v = DISCOVER_VENUES.find(function (x) { return x.slug === slug; });
      openVenueMenuOrNotice(v, '');
    },

    orderTaggedDish: function (slug, dishId) {
      var v = DISCOVER_VENUES.find(function (x) { return x.slug === slug; });
      openVenueMenuOrNotice(v, dishId);
    },

    goToSlide: function (slug, index) {
      var horiz = document.getElementById('cd-horiz-' + slug);
      var v = DISCOVER_VENUES.find(function (x) { return x.slug === slug; });
      if (!v) return;
      var clamped = Math.max(0, Math.min(v.clips.length - 1, Number(index) || 0));
      discoverState.slideByVenue[slug] = clamped;
      if (horiz && typeof horiz.scrollTo === 'function') {
        horiz.scrollTo({ left: clamped * horiz.clientWidth, behavior: 'smooth' });
      }
      var bars = document.getElementById('cd-bars-' + slug);
      if (bars) {
        var segs = bars.querySelectorAll('.cd-story-seg');
        segs.forEach(function (s, i) { s.classList.toggle('active', i === clamped); });
      }
    },

    stepSlide: function (slug, delta) {
      var cur = Number(discoverState.slideByVenue[slug]) || 0;
      window.CrowedDiscover.goToSlide(slug, cur + delta);
    },

    onHorizScroll: function (slug, el) {
      if (!el || !el.clientWidth) return;
      var idx = Math.round(el.scrollLeft / el.clientWidth);
      if (discoverState.slideByVenue[slug] === idx) return;
      discoverState.slideByVenue[slug] = idx;
      var bars = document.getElementById('cd-bars-' + slug);
      if (bars) {
        var segs = bars.querySelectorAll('.cd-story-seg');
        segs.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      }
    },

    openRoulette: function (initialMood) {
      var ov = document.getElementById('crowed-roulette-overlay');
      var sheet = document.getElementById('crowed-roulette-sheet');
      if (!ov || !sheet) return;
      if (initialMood) discoverState.rouletteMood = initialMood;
      discoverState.rouletteWinner = null;
      discoverState.rouletteSpinning = false;
      renderRouletteSheet();
      ov.classList.remove('hidden');
      sheet.classList.remove('hidden');
      void sheet.offsetWidth;
      ov.classList.add('open');
      sheet.classList.add('open');
      discoverState.rouletteOpen = true;
    },

    closeRoulette: function () {
      var ov = document.getElementById('crowed-roulette-overlay');
      var sheet = document.getElementById('crowed-roulette-sheet');
      if (!ov || !sheet) return;
      ov.classList.remove('open');
      sheet.classList.remove('open');
      discoverState.rouletteOpen = false;
      discoverState.rouletteSpinning = false;
      setTimeout(function () {
        if (!discoverState.rouletteOpen) {
          ov.classList.add('hidden');
          sheet.classList.add('hidden');
        }
      }, 240);
    },

    setRouletteMood: function (moodId) {
      if (discoverState.rouletteSpinning) return;
      discoverState.rouletteMood = moodId || 'all';
      discoverState.rouletteWinner = null;
      renderRouletteSheet();
    },

    spinRoulette: function () {
      if (discoverState.rouletteSpinning) return;
      var candidates = getFilteredVenues(discoverState.rouletteMood);
      if (!candidates.length) candidates = DISCOVER_VENUES.slice();

      var winnerIdx = Math.floor(Math.random() * candidates.length);
      var winner = candidates[winnerIdx];
      var sliceDeg = 360 / candidates.length;
      // Para que el centro del segmento winnerIdx quede en el puntero superior (0 deg):
      var targetCenterMod = (360 - ((winnerIdx + 0.5) * sliceDeg)) % 360;
      if (targetCenterMod < 0) targetCenterMod += 360;

      var prevRotation = discoverState.rouletteRotation;
      var curMod = prevRotation % 360;
      var deltaMod = targetCenterMod - curMod;
      if (deltaMod < 0) deltaMod += 360;

      var nextRotation = prevRotation + (360 * 4) + deltaMod;
      discoverState.rouletteSpinning = true;
      discoverState.rouletteWinner = null;
      renderRouletteSheet();

      var rotor = document.getElementById('cr-wheel-rotor');
      if (rotor) {
        void rotor.offsetWidth;
        discoverState.rouletteRotation = nextRotation;
        rotor.style.transform = 'rotate(' + nextRotation + 'deg)';
      } else {
        discoverState.rouletteRotation = nextRotation;
      }

      setTimeout(function () {
        discoverState.rouletteSpinning = false;
        discoverState.rouletteWinner = winner;
        if (discoverState.rouletteOpen) {
          renderRouletteSheet();
        }
      }, 2450);
    },

    jumpToVenueInDiscover: function (slug) {
      window.CrowedDiscover.closeRoulette();
      discoverState.mood = 'all';
      if (typeof window.openCrowedDiscover === 'function') {
        window.openCrowedDiscover();
      }
      setTimeout(function () {
        var row = document.querySelector('[data-venue-row="' + slug + '"]');
        if (row && typeof row.scrollIntoView === 'function') {
          row.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && discoverState.rouletteOpen) {
        window.CrowedDiscover.closeRoulette();
      }
    });
  }
})();
