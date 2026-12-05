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

  var DEMO_PROFILE = {
    displayName: 'Bowl & Crow',
    username: '@bowlandcrow',
    memberSince: 'Ene 2026',
    verified: true,
    title: 'Experto en Hamburguesas',
    bio: 'Siempre en busca de la mejor burger de autor, buen café y terrazas tranquilas.',
    passportCode: 'CRW-000123',
    streakWeeks: 6,
    visitsTotal: 18,
    cuisinesCount: 9,
    loyaltyRingPct: 68,
    loyaltyPoints: 340,
    loyaltyGoal: 500,
    loyaltyTier: 'Nivel Oro',
    loyaltyStamps: 4,
    loyaltyStampsMax: 5,
    usualOrder: {
      name: 'Pinch Burger + Agua de Jamaica',
      note: 'Término medio · sin cebolla cruda',
      img: 'assets/pinch-burger-hero.jpg'
    },
    favoriteTable: 'Terraza · Mesa tranquila con sombra',
    birthday: '14 de octubre',
    tastes: ['Burgers de autor', 'Cocina Mexicana', 'Ramen', 'Café de especialidad', 'Postres artesanales'],
    allergies: ['Sin nueces', 'Poco picante', 'Leche deslactosada'],
    favorites: [
      { name: 'Escandon', cuisine: 'Cocina de Autor & Burgers', visits: 6 },
      { name: 'Tacos Rey', cuisine: 'Taquería Tradicional', visits: 5 },
      { name: 'Café Onda', cuisine: 'Café de Especialidad', visits: 4 }
    ],
    companions: [
      { handle: '@ana', shared: 7 },
      { handle: '@carlos', shared: 5 },
      { handle: '@sofia', shared: 4 }
    ],
    socials: [
      { network: 'Instagram', handle: '@bowlandcrow', icon: 'instagram' },
      { network: 'TikTok', handle: '@bowlandcrow', icon: 'tiktok' }
    ],
    pinnedBadges: [
      { id: 'lvl_gourmet', label: 'Nivel Gourmet', icon: 'crown', tone: 'gold' },
      { id: 'exp_burger', label: 'Experto en Burgers', icon: 'burger', tone: 'dark' },
      { id: 'hab_host', label: 'Anfitrión', icon: 'users', tone: 'slate' }
    ],
    allBadges: [
      { label: 'Explorador', sub: '1 visita', icon: 'compass', unlocked: true },
      { label: 'Comensal', sub: '5 visitas', icon: 'star', unlocked: true },
      { label: 'Gourmet', sub: '15 visitas', icon: 'crown', unlocked: true },
      { label: 'Leyenda', sub: '18 / 30', icon: 'spark', unlocked: false },
      { label: 'Burgers', sub: 'Experto', icon: 'burger', unlocked: true },
      { label: 'Tacos', sub: 'Experto', icon: 'taco', unlocked: true },
      { label: 'Café', sub: 'Aficionado', icon: 'coffee', unlocked: true },
      { label: 'Postres', sub: '2 / 5', icon: 'cake', unlocked: false },
      { label: 'Fiel', sub: '5 en un lugar', icon: 'heart', unlocked: true },
      { label: 'Noctámbulo', sub: 'Cenas +21h', icon: 'moon', unlocked: true },
      { label: 'Generoso', sub: 'Pagó grupo', icon: 'gift', unlocked: true },
      { label: 'Guía Local', sub: 'Reseñador', icon: 'mapPin', unlocked: true }
    ],
    seasonalBadges: [
      { label: 'Invierno 2026', detail: 'Vigente Dic – Feb' },
      { label: 'Ruta Burger', detail: 'Reto activo · 3/4 lugares' }
    ]
  };

  var previewState = {
    theme: 'obsidian',
    frame: 'gold',
    banner: 'escandon',
    avatarMode: 'crow',
    isPublic: true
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

  function renderAvatarFaceHTML(sizeClass) {
    if (previewState.avatarMode === 'photo') {
      return '<img src="assets/pinch-burger-hero.jpg" alt="Avatar demo" class="cp-av-photo ' + (sizeClass || '') + '" />';
    }
    if (previewState.avatarMode === 'letter') {
      return '<span class="cp-av-letter ' + (sizeClass || '') + '">B</span>';
    }
    return '<img src="assets/crowed-logo.png?v=20261124v46" alt="Bowl & Crow" class="cp-av-crow ' + (sizeClass || '') + '" />';
  }

  function syncTopbarAvatar() {
    var inner = document.getElementById('client-avatar-inner');
    var ring = document.getElementById('client-avatar-ring-prog');
    if (inner) {
      inner.innerHTML = renderAvatarFaceHTML('is-sm');
    }
    if (ring) {
      var circ = 2 * Math.PI * 19;
      var offset = circ * (1 - DEMO_PROFILE.loyaltyRingPct / 100);
      ring.style.strokeDasharray = circ.toFixed(2);
      ring.style.strokeDashoffset = offset.toFixed(2);
    }
  }

  function renderProfileSheetContent() {
    var sheet = document.getElementById('profile-demo-sheet');
    if (!sheet) return;
    var restName = getRestaurantName();

    sheet.classList.remove('theme-obsidian', 'theme-terracotta', 'theme-sage', 'theme-sapphire');
    sheet.classList.add('theme-' + previewState.theme);

    var frameLabels = {
      classic: 'Marco Clásico Crowed',
      gold: 'Marco Oro · 5 visitas completadas',
      burger_challenge: 'Marco Reto · Visita Escandon y pide Pinch Burger',
      winter: 'Marco Temporada · Edición Invierno'
    };

    var stampsHtml = '';
    for (var s = 1; s <= DEMO_PROFILE.loyaltyStampsMax; s++) {
      var filled = s <= DEMO_PROFILE.loyaltyStamps;
      stampsHtml += '<span class="cp-loy-stamp' + (filled ? ' is-filled' : '') + '">' + (filled ? CP_SVG.check : s) + '</span>';
    }

    var loyPct = Math.round((DEMO_PROFILE.loyaltyPoints / DEMO_PROFILE.loyaltyGoal) * 100);

    sheet.innerHTML =
      '<div class="cp-scroll">' +
        '<div class="cp-banner is-ban-' + esc(previewState.banner) + '">' +
          '<div class="cp-banner-pattern" aria-hidden="true"></div>' +
          '<div class="cp-banner-top">' +
            '<span class="cp-demo-chip">PERFIL DEMO</span>' +
            '<div class="cp-banner-btns">' +
              '<button type="button" class="cp-circle-btn" onclick="triggerDemoProfileAction(\'share\')" aria-label="Compartir tarjeta de perfil" title="Compartir tarjeta">' + CP_SVG.share + '</button>' +
              '<button type="button" class="cp-circle-btn" onclick="triggerDemoProfileAction(\'edit\')" aria-label="Editar perfil" title="Editar perfil">' + CP_SVG.edit + '</button>' +
              '<button type="button" class="cp-circle-btn" onclick="closeClientProfileDemo()" aria-label="Cerrar perfil">' + CP_SVG.close + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="cp-identity-wrap">' +
          '<div class="cp-avatar-hero-row">' +
            '<div class="cp-avatar-frame is-frame-' + esc(previewState.frame) + '">' +
              '<div class="cp-avatar-hero-inner">' + renderAvatarFaceHTML('is-lg') + '</div>' +
            '</div>' +
            '<button type="button" class="cp-privacy-pill" onclick="toggleDemoProfilePrivacy()">' +
              (previewState.isPublic ? CP_SVG.globe : CP_SVG.lock) +
              '<span>' + (previewState.isPublic ? 'Perfil público' : 'Perfil privado') + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="cp-name-row">' +
            '<h2 class="cp-display-name">' + esc(DEMO_PROFILE.displayName) + '</h2>' +
            '<span class="cp-verified-ico" title="Cuenta verificada">' + CP_SVG.verified + '</span>' +
          '</div>' +
          '<div class="cp-handle-row">' +
            '<strong>' + esc(DEMO_PROFILE.username) + '</strong>' +
            '<span class="cp-dot">·</span>' +
            '<span>Miembro desde ' + esc(DEMO_PROFILE.memberSince) + '</span>' +
          '</div>' +

          '<div class="cp-title-badge">' + CP_SVG.burger + '<span>' + esc(DEMO_PROFILE.title) + '</span></div>' +
          '<p class="cp-bio">' + esc(DEMO_PROFILE.bio) + '</p>' +

          '<div class="cp-pinned-row">' +
            DEMO_PROFILE.pinnedBadges.map(function (b) {
              return '<span class="cp-pin-badge is-' + esc(b.tone) + '">' + CP_SVG[b.icon] + '<span>' + esc(b.label) + '</span></span>';
            }).join('') +
          '</div>' +

          '<div class="cp-metrics-bar">' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val">' + CP_SVG.flame + '<strong>' + DEMO_PROFILE.streakWeeks + ' sem.</strong></div>' +
              '<span>Racha activa</span>' +
            '</div>' +
            '<div class="cp-metric-sep"></div>' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val"><strong>' + DEMO_PROFILE.visitsTotal + '</strong></div>' +
              '<span>Visitas</span>' +
            '</div>' +
            '<div class="cp-metric-sep"></div>' +
            '<div class="cp-metric">' +
              '<div class="cp-metric-val"><strong>' + DEMO_PROFILE.cuisinesCount + '</strong></div>' +
              '<span>Cocinas</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="cp-body">' +
          '<section class="cp-card cp-loyalty-card">' +
            '<div class="cp-loy-head">' +
              '<div>' +
                '<span class="cp-loy-kicker">TARJETA DE LEALTAD · RESTAURANTE ACTUAL</span>' +
                '<h3 class="cp-loy-rest">' + esc(restName) + '</h3>' +
              '</div>' +
              '<span class="cp-loy-tier">' + esc(DEMO_PROFILE.loyaltyTier) + '</span>' +
            '</div>' +
            '<div class="cp-loy-pts-row">' +
              '<strong>' + DEMO_PROFILE.loyaltyPoints + ' <span>/ ' + DEMO_PROFILE.loyaltyGoal + ' pts</span></strong>' +
              '<span class="cp-loy-pct">' + loyPct + '%</span>' +
            '</div>' +
            '<div class="cp-loy-bar"><div class="cp-loy-fill" style="width:' + loyPct + '%"></div></div>' +
            '<div class="cp-loy-stamps">' + stampsHtml + '</div>' +
            '<p class="cp-loy-foot">Próxima recompensa: <strong>Pinch Burger o postre gratis</strong> · Tus demás restaurantes se mostrarán en el menú.</p>' +
          '</section>' +

          '<section class="cp-card cp-passport-teaser" onclick="if(typeof openCrowedPassportModal===\'function\'){openCrowedPassportModal(\'cover\');}else{triggerDemoProfileAction(\'passport\');}">' +
            '<div class="cp-pp-left">' +
              '<span class="cp-pp-ico">' + CP_SVG.passport + '</span>' +
              '<div>' +
                '<span class="cp-pp-code">' + esc(DEMO_PROFILE.passportCode) + '</span>' +
                '<strong>Crowed Passport</strong>' +
                '<p>18 sellos · 9 cocinas · Rutas y retos de temporada</p>' +
              '</div>' +
            '</div>' +
            '<span class="cp-pp-arrow" aria-hidden="true">→</span>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head">' +
              '<h4>Personalización del perfil</h4>' +
              '<span class="cp-mini-tag">Vista previa</span>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Tema de color</span>' +
              '<div class="cp-swatch-row">' +
                '<button type="button" class="cp-swatch is-obsidian' + (previewState.theme === 'obsidian' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'obsidian\')">Obsidiana</button>' +
                '<button type="button" class="cp-swatch is-terracotta' + (previewState.theme === 'terracotta' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'terracotta\')">Terracota</button>' +
                '<button type="button" class="cp-swatch is-sage' + (previewState.theme === 'sage' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'sage\')">Salvia</button>' +
                '<button type="button" class="cp-swatch is-sapphire' + (previewState.theme === 'sapphire' ? ' active' : '') + '" onclick="setDemoProfileTheme(\'sapphire\')">Zafiro</button>' +
              '</div>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Marco exclusivo (por reto o temporada)</span>' +
              '<div class="cp-pill-row">' +
                '<button type="button" class="cp-opt-pill' + (previewState.frame === 'classic' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'classic\')">Clásico</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.frame === 'gold' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'gold\')">Oro · 5 visitas</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.frame === 'burger_challenge' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'burger_challenge\')">Reto Burger</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.frame === 'winter' ? ' active' : '') + '" onclick="setDemoProfileFrame(\'winter\')">Invierno</button>' +
              '</div>' +
              '<p class="cp-frame-hint">' + esc(frameLabels[previewState.frame] || '') + '</p>' +
            '</div>' +
            '<div class="cp-custom-group">' +
              '<span class="cp-custom-lbl">Banner y estilo de avatar</span>' +
              '<div class="cp-pill-row">' +
                '<button type="button" class="cp-opt-pill' + (previewState.banner === 'escandon' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'escandon\')">Banner Escandón</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.banner === 'midnight' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'midnight\')">Medianoche</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.banner === 'botanical' ? ' active' : '') + '" onclick="setDemoProfileBanner(\'botanical\')">Botánico</button>' +
              '</div>' +
              '<div class="cp-pill-row" style="margin-top:6px;">' +
                '<button type="button" class="cp-opt-pill' + (previewState.avatarMode === 'crow' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'crow\')">Avatar Cuervo</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.avatarMode === 'letter' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'letter\')">Inicial B</button>' +
                '<button type="button" class="cp-opt-pill' + (previewState.avatarMode === 'photo' ? ' active' : '') + '" onclick="setDemoProfileAvatarStyle(\'photo\')">Foto</button>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Mi estilo en mesa</h4></div>' +
            '<div class="cp-usual-box">' +
              '<img src="' + esc(DEMO_PROFILE.usualOrder.img) + '" alt="Orden habitual" />' +
              '<div>' +
                '<span class="cp-mini-kicker">MI ORDEN DE SIEMPRE</span>' +
                '<strong>' + esc(DEMO_PROFILE.usualOrder.name) + '</strong>' +
                '<span>' + esc(DEMO_PROFILE.usualOrder.note) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="cp-detail-grid">' +
              '<div class="cp-detail-item">' + CP_SVG.table + '<div><span>Mesa y zona favorita</span><strong>' + esc(DEMO_PROFILE.favoriteTable) + '</strong></div></div>' +
              '<div class="cp-detail-item">' + CP_SVG.gift + '<div><span>Cumpleaños</span><strong>' + esc(DEMO_PROFILE.birthday) + '</strong></div></div>' +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Gustos, alergias y especificaciones</h4></div>' +
            '<span class="cp-custom-lbl">Cocinas y favoritos</span>' +
            '<div class="cp-tag-cloud">' +
              DEMO_PROFILE.tastes.map(function (t) { return '<span class="cp-tag">' + esc(t) + '</span>'; }).join('') +
            '</div>' +
            '<span class="cp-custom-lbl" style="margin-top:10px;">Alergias y restricciones</span>' +
            '<div class="cp-tag-cloud">' +
              DEMO_PROFILE.allergies.map(function (a) { return '<span class="cp-tag is-alert">' + CP_SVG.shield + '<span>' + esc(a) + '</span></span>'; }).join('') +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head">' +
              '<h4>Insignias y logros</h4>' +
              '<span class="cp-mini-tag">10 / 12</span>' +
            '</div>' +
            '<div class="cp-badge-grid">' +
              DEMO_PROFILE.allBadges.map(function (b) {
                return '<div class="cp-badge-tile' + (b.unlocked ? '' : ' is-locked') + '">' +
                  '<span class="cp-bt-ico">' + CP_SVG[b.icon] + '</span>' +
                  '<strong>' + esc(b.label) + '</strong>' +
                  '<span>' + esc(b.sub) + '</span>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="cp-season-row">' +
              DEMO_PROFILE.seasonalBadges.map(function (sb) {
                return '<div class="cp-season-pill">' + CP_SVG.spark + '<div><strong>' + esc(sb.label) + '</strong><span>' + esc(sb.detail) + '</span></div></div>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="cp-card">' +
            '<div class="cp-sec-head"><h4>Favoritos, acompañantes y redes</h4></div>' +
            '<span class="cp-custom-lbl">Restaurantes favoritos</span>' +
            '<div class="cp-fav-list">' +
              DEMO_PROFILE.favorites.map(function (f) {
                return '<div class="cp-fav-row">' +
                  '<div><strong>' + esc(f.name) + '</strong><span>' + esc(f.cuisine) + '</span></div>' +
                  '<span class="cp-fav-visits">' + f.visits + ' visitas</span>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<span class="cp-custom-lbl" style="margin-top:10px;">Acompañantes frecuentes</span>' +
            '<div class="cp-tag-cloud">' +
              DEMO_PROFILE.companions.map(function (c) {
                return '<span class="cp-tag"><strong>' + esc(c.handle) + '</strong> · ' + c.shared + ' mesas</span>';
              }).join('') +
            '</div>' +
            '<span class="cp-custom-lbl" style="margin-top:10px;">Redes</span>' +
            '<div class="cp-social-row">' +
              DEMO_PROFILE.socials.map(function (soc) {
                return '<button type="button" class="cp-social-chip" onclick="triggerDemoProfileAction(\'social\')">' + CP_SVG[soc.icon] + '<span>' + esc(soc.network) + ' · ' + esc(soc.handle) + '</span></button>';
              }).join('') +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +

      '<div class="cp-demo-footer">' +
        '<div class="cp-demo-footer-copy">' +
          '<strong>Próximamente: perfiles</strong>' +
          '<span>Muy pronto podrás crear tu cuenta con Google o Apple y guardar tu Crowed Passport.</span>' +
        '</div>' +
        '<div class="cp-demo-auth-btns">' +
          '<button type="button" class="cp-auth-btn is-apple" onclick="triggerDemoProfileAction(\'auth\')">' + CP_SVG.apple + '<span>Apple</span></button>' +
          '<button type="button" class="cp-auth-btn is-google" onclick="triggerDemoProfileAction(\'auth\')">' + CP_SVG.google + '<span>Google</span></button>' +
        '</div>' +
      '</div>';
  }

  function computeMorphVars(sheet) {
    var btn = document.getElementById('btn-client-avatar');
    if (!btn || !sheet) return;
    var btnRect = btn.getBoundingClientRect();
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
    previewState.theme = ['obsidian', 'terracotta', 'sage', 'sapphire'].indexOf(theme) !== -1 ? theme : 'obsidian';
    renderProfileSheetContent();
  };

  window.setDemoProfileFrame = function (frame) {
    previewState.frame = ['classic', 'gold', 'burger_challenge', 'winter'].indexOf(frame) !== -1 ? frame : 'gold';
    renderProfileSheetContent();
  };

  window.setDemoProfileBanner = function (banner) {
    previewState.banner = ['escandon', 'midnight', 'botanical'].indexOf(banner) !== -1 ? banner : 'escandon';
    renderProfileSheetContent();
  };

  window.setDemoProfileAvatarStyle = function (mode) {
    previewState.avatarMode = ['crow', 'letter', 'photo'].indexOf(mode) !== -1 ? mode : 'crow';
    syncTopbarAvatar();
    renderProfileSheetContent();
  };

  window.toggleDemoProfilePrivacy = function () {
    previewState.isPublic = !previewState.isPublic;
    renderProfileSheetContent();
    if (typeof showToast === 'function') {
      showToast(previewState.isPublic ? 'Vista previa: Perfil público' : 'Vista previa: Perfil privado');
    }
  };

  window.triggerDemoProfileAction = function (kind) {
    var msgs = {
      edit: 'Modo demo · Próximamente podrás editar y guardar tu perfil',
      share: 'Vista previa · Tarjeta compartible de @bowlandcrow lista pronto',
      passport: 'Crowed Passport completo se desbloqueará en la siguiente fase',
      social: 'Modo demo · Podrás vincular tus redes al crear tu perfil',
      auth: 'Próximamente: registro e inicio de sesión con Apple y Google'
    };
    if (typeof showToast === 'function') {
      showToast(msgs[kind] || 'Modo demo · Próximamente perfiles');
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
