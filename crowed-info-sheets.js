(function () {
  'use strict';

  var IES_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    passport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><line x1="8.5" y1="10.5" x2="15.5" y2="10.5"/><line x1="8" y1="17.5" x2="16" y2="17.5"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
    starFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.5l2.9 5.88 6.5.94-4.7 4.58 1.11 6.47L12 17.3l-5.81 3.07 1.11-6.47-4.7-4.58 6.5-.94z"/></svg>',
    starLine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2.5 14.9 8.38 21.4 9.32 16.7 13.9 17.81 20.37 12 17.3 6.19 20.37 7.3 13.9 2.6 9.32 9.1 8.38 12 2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2H4z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="13" y2="15"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="12" height="9" rx="1.5"/><path d="M14 10h4l3 3v3h-7v-6Z"/><circle cx="6.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  var HINT_KEY = 'crowed-header-hint-seen-v1';

  var eggState = {
    currentKind: null,
    isFavorite: false,
    visitedMark: false,
    wantToGo: false,
    cuisineLiked: false,
    cuisineTried: false,
    reviewSort: 'recent',
    reviewDraftStars: 5,
    reviewComposerOpen: false,
    reviews: [
      { id: 'rev_1', author: '@ana', stars: 5, date: 'Hace 2 días', text: 'Los tacos de bistec con queso y la carne enchilada llegan bien servidos y en su punto.' },
      { id: 'rev_2', author: '@carlos', stars: 5, date: 'Hace 5 días', text: 'El alambre de bistec con pimiento y queso está buenísimo para compartir.' },
      { id: 'rev_3', author: '@mariana', stars: 4, date: 'Hace 1 sem.', text: 'El hot dog con tocino con todo es el favorito del grupo, atención súper rápida.' },
      { id: 'rev_4', author: '@diego', stars: 5, date: 'Hace 2 sem.', text: 'La gringa de longaniza está increíble y dividimos la cuenta fácil entre cuatro.' }
    ]
  };

  var PRICE_TIERS = [
    { tier: 1, sym: '$', range: '$100 – $150 MXN', example: 'Fonda o comida corrida' },
    { tier: 2, sym: '$$', range: '$200 – $300 MXN', example: 'Restaurante de comida rápida o franquicia' },
    { tier: 3, sym: '$$$', range: '$300 – $500 MXN', example: 'Restaurante de especialidad' },
    { tier: 4, sym: '$$$$', range: '$500 – $1,000+ MXN', example: 'Restaurante de lujo, gourmet (nivel estrella Michelin)' }
  ];

  var isSheetOpen = false;
  var closeTimer = null;
  var hintTimers = { start: null, hide: null };

  function esc(v) {
    if (typeof window.escapeHTML === 'function') return window.escapeHTML(v);
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProfile() {
    if (typeof getActiveTenantProfile === 'function') {
      var p = getActiveTenantProfile();
      if (p) return p;
    }
    return {
      name: 'Escandon',
      cuisine: 'Tacos y Hot Dogs',
      priceTier: 2,
      address: 'Av. José Martí 142, Col. Escandón',
      prepTime: '15–20 min',
      deliveryEta: '30–40 min',
      pickupEta: '15–20 min',
      deliveryFee: 25,
      rating: '4.9',
      reviewsCount: '420+'
    };
  }

  function getResolvedTable() {
    if (typeof window.getUnifiedSelectedTable === 'function') {
      var unified = window.getUnifiedSelectedTable();
      if (unified) return unified;
    }
    if (typeof presetTableFromURL !== 'undefined' && presetTableFromURL) return presetTableFromURL;
    if (typeof activeTrackedOrderId !== 'undefined' && activeTrackedOrderId && typeof findTrackedOrderRecord === 'function') {
      var rec = findTrackedOrderRecord(activeTrackedOrderId);
      if (rec && rec.order && rec.order.fulfillmentMode === 'dine_in' && rec.order.table) {
        return rec.order.table;
      }
    }
    if (typeof readTenantStorage === 'function') {
      var saved = readTenantStorage('last-table');
      if (saved) return saved;
    }
    return 'Mesa 4';
  }

  function dismissDiscoveryHintImmediately() {
    var hint = document.getElementById('sf-egg-hint');
    if (hintTimers.start) { clearTimeout(hintTimers.start); hintTimers.start = null; }
    if (hintTimers.hide) { clearTimeout(hintTimers.hide); hintTimers.hide = null; }
    try { localStorage.setItem(HINT_KEY, '1'); } catch (e) {}
    if (hint) {
      hint.classList.remove('is-visible');
      hint.classList.add('hidden');
    }
  }

  window.triggerHeaderDiscoveryCheck = function () {
    var viewClient = document.getElementById('view-client');
    if (!viewClient || viewClient.classList.contains('hidden')) return;
    if (typeof clientMode !== 'undefined' && clientMode === 'tracker') return;

    var seen = false;
    try { seen = localStorage.getItem(HINT_KEY) === '1'; } catch (e) {}
    if (seen) return;

    var titleEl = document.getElementById('sf-rest-title');
    var hintEl = document.getElementById('sf-egg-hint');
    if (!titleEl || !hintEl || hintTimers.start) return;

    hintTimers.start = setTimeout(function () {
      hintTimers.start = null;
      var vc = document.getElementById('view-client');
      if (!vc || vc.classList.contains('hidden')) return;
      if (typeof clientMode !== 'undefined' && clientMode === 'tracker') return;
      try { localStorage.setItem(HINT_KEY, '1'); } catch (e) {}

      titleEl.classList.remove('is-egg-breathe');
      void titleEl.offsetWidth;
      titleEl.classList.add('is-egg-breathe');

      hintEl.classList.remove('hidden');
      void hintEl.offsetWidth;
      hintEl.classList.add('is-visible');

      hintTimers.hide = setTimeout(function () {
        hintEl.classList.remove('is-visible');
        setTimeout(function () { hintEl.classList.add('hidden'); }, 350);
        hintTimers.hide = null;
      }, 3800);
    }, 650);
  };

  function renderStarsRow(count) {
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += '<span class="ies-star' + (i <= count ? ' is-on' : '') + '">' + (i <= count ? IES_SVG.starFill : IES_SVG.starLine) + '</span>';
    }
    return out;
  }

  function renderSheetHTML(kind) {
    var prof = getProfile();
    var restName = prof.name || 'Escandon';
    var kicker = 'DETALLE DEL LUGAR';
    var title = restName;
    var body = '';

    if (kind === 'restaurant') {
      kicker = 'RESTAURANTE · MODO DEMO';
      title = restName;
      body =
        '<div class="ies-meta-card">' +
          '<strong>6 visitas previas registradas</strong>' +
          '<span>Tu primera visita: 18 de enero 2026 · Folio CRW-000123</span>' +
        '</div>' +
        '<div class="ies-action-list">' +
          '<button type="button" class="ies-action-btn' + (eggState.isFavorite ? ' active' : '') + '" onclick="toggleHeaderEggFlag(\'isFavorite\')">' +
            '<span class="ies-ab-ico">' + IES_SVG.heart + '</span>' +
            '<span class="ies-ab-copy"><strong>' + (eggState.isFavorite ? 'En tus Favoritos' : 'Agregar a lugares favoritos') + '</strong><span>Guarda ' + esc(restName) + ' en tu perfil</span></span>' +
            '<span class="ies-ab-state">' + (eggState.isFavorite ? IES_SVG.check : '+') + '</span>' +
          '</button>' +
          '<button type="button" class="ies-action-btn' + (eggState.visitedMark ? ' active' : '') + '" onclick="toggleHeaderEggFlag(\'visitedMark\')">' +
            '<span class="ies-ab-ico">' + IES_SVG.passport + '</span>' +
            '<span class="ies-ab-copy"><strong>' + (eggState.visitedMark ? 'Marcado: Ya estuve aquí' : 'Marcar: Ya estuve aquí') + '</strong><span>Los sellos oficiales se estampan al completar una orden o reserva</span></span>' +
            '<span class="ies-ab-state">' + (eggState.visitedMark ? IES_SVG.check : '+') + '</span>' +
          '</button>' +
          '<button type="button" class="ies-action-btn' + (eggState.wantToGo ? ' active' : '') + '" onclick="toggleHeaderEggFlag(\'wantToGo\')">' +
            '<span class="ies-ab-ico">' + IES_SVG.bookmark + '</span>' +
            '<span class="ies-ab-copy"><strong>' + (eggState.wantToGo ? 'Guardado en Quiero ir' : 'Guardar en Quiero ir') + '</strong><span>Se añade como sello pendiente (en gris) en tu Crowed Passport</span></span>' +
            '<span class="ies-ab-state">' + (eggState.wantToGo ? IES_SVG.check : '+') + '</span>' +
          '</button>' +
        '</div>' +
        '<button type="button" class="ies-btn-solid" style="width:100%;" onclick="closeHeaderInfoSheet();if(typeof openCrowedPassportModal===\'function\')openCrowedPassportModal(\'stamps\');">' +
          IES_SVG.passport + '<span>Abrir Crowed Passport (Sellos) →</span>' +
        '</button>';
    } else if (kind === 'cuisine') {
      kicker = 'TIPO DE COCINA';
      title = prof.cuisine || 'Cocina de Autor & Burgers';
      body =
        '<div class="ies-meta-card">' +
          '<strong>6 veces probada con @bowlandcrow</strong>' +
          '<span>Es tu categoría #1 más visitada en Crowed</span>' +
        '</div>' +
        '<div class="ies-action-list">' +
          '<button type="button" class="ies-action-btn' + (eggState.cuisineLiked ? ' active' : '') + '" onclick="toggleHeaderEggFlag(\'cuisineLiked\')">' +
            '<span class="ies-ab-ico">' + IES_SVG.heart + '</span>' +
            '<span class="ies-ab-copy"><strong>' + (eggState.cuisineLiked ? 'Agregada a Mis Gustos' : 'Agregar a Mis Gustos') + '</strong><span>Usaremos este gusto para recomendarte restaurantes y platillos</span></span>' +
            '<span class="ies-ab-state">' + (eggState.cuisineLiked ? IES_SVG.check : '+') + '</span>' +
          '</button>' +
          '<button type="button" class="ies-action-btn' + (eggState.cuisineTried ? ' active' : '') + '" onclick="toggleHeaderEggFlag(\'cuisineTried\')">' +
            '<span class="ies-ab-ico">' + IES_SVG.utensils + '</span>' +
            '<span class="ies-ab-copy"><strong>' + (eggState.cuisineTried ? 'Agregada a tu Passport' : 'Marcar cocina como ya probada') + '</strong><span>Suma esta cocina a tus Sabores del Mundo en Crowed Passport</span></span>' +
            '<span class="ies-ab-state">' + (eggState.cuisineTried ? IES_SVG.check : '+') + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="ies-sub-block">' +
          '<span class="ies-sub-lbl">OTROS LUGARES CON ESTA COCINA EN CROWED</span>' +
          '<div class="ies-related-list">' +
            '<div class="ies-related-row"><strong>Pinch Burger Bar</strong><span>Col. Roma Norte · $$</span></div>' +
            '<div class="ies-related-row"><strong>Bistro Condesa Grill</strong><span>Col. Condesa · $$$</span></div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="ies-btn-solid" style="width:100%;" onclick="closeHeaderInfoSheet();if(typeof openCrowedPassportModal===\'function\')openCrowedPassportModal(\'cuisines\');">' +
          IES_SVG.passport + '<span>Ver Sabores del Mundo en Passport →</span>' +
        '</button>';
    } else if (kind === 'price') {
      var activeTier = Math.max(1, Math.min(4, Number(prof.priceTier) || 2));
      kicker = 'GUÍA DE PRECIOS';
      title = 'Rango de precios por persona';
      body =
        '<p class="ies-lead">' + esc(restName) + ' pertenece al nivel <strong>' + esc(PRICE_TIERS[activeTier - 1].sym) + ' (' + esc(PRICE_TIERS[activeTier - 1].range) + ')</strong>.</p>' +
        '<div class="ies-price-list">' +
          PRICE_TIERS.map(function (t) {
            var isCur = t.tier === activeTier;
            return '<div class="ies-price-row' + (isCur ? ' is-current' : '') + '">' +
              '<span class="ies-pr-sym">' + esc(t.sym) + '</span>' +
              '<div class="ies-pr-copy"><strong>' + esc(t.range) + '</strong><span>' + esc(t.example) + '</span></div>' +
              (isCur ? '<span class="ies-pr-badge">Actual</span>' : '') +
            '</div>';
          }).join('') +
        '</div>' +
        '<p class="ies-footnote">Valores aproximados por persona en MXN; pueden variar según la región y el consumo.</p>';
    } else if (kind === 'address') {
      var addr = prof.address || 'Av. José Martí 142, Col. Escandón';
      var qEnc = encodeURIComponent(restName + ', ' + addr);
      kicker = 'UBICACIÓN Y CÓMO LLEGAR';
      title = addr;
      body =
        '<div class="ies-meta-card">' +
          '<strong>Col. Escandón · Ciudad de México</strong>' +
          '<span>Valet parking disponible · A 2 cuadras de Metro Patriotismo</span>' +
        '</div>' +
        '<div class="ies-map-btns">' +
          '<a class="ies-map-btn is-dark" href="https://maps.apple.com/?q=' + qEnc + '" target="_blank" rel="noopener noreferrer">' + IES_SVG.nav + '<span>Abrir en Apple Maps</span></a>' +
          '<a class="ies-map-btn" href="https://www.google.com/maps/search/?api=1&query=' + qEnc + '" target="_blank" rel="noopener noreferrer">' + IES_SVG.mapPin + '<span>Abrir en Google Maps</span></a>' +
        '</div>' +
        '<button type="button" class="ies-copy-btn" onclick="copyHeaderRestaurantAddress()">' + IES_SVG.copy + '<span>Copiar dirección completa</span></button>';
    } else if (kind === 'reviews') {
      var list = eggState.reviews.slice();
      if (eggState.reviewSort === 'top') {
        list.sort(function (a, b) { return b.stars - a.stars; });
      }
      var composerHtml = eggState.reviewComposerOpen
        ? '<div class="ies-composer">' +
            '<span class="ies-sub-lbl">TU CALIFICACIÓN</span>' +
            '<div class="ies-star-picker">' +
              [1, 2, 3, 4, 5].map(function (n) {
                return '<button type="button" class="ies-pick-star' + (n <= eggState.reviewDraftStars ? ' active' : '') + '" onclick="setHeaderReviewStars(' + n + ')" aria-label="' + n + ' estrellas">' + IES_SVG.starFill + '</button>';
              }).join('') +
            '</div>' +
            '<textarea class="ies-review-input" id="ies-review-text" rows="2" maxlength="160" placeholder="Cuéntanos brevemente tu experiencia..."></textarea>' +
            '<div class="ies-composer-actions">' +
              '<button type="button" class="ies-btn-ghost" onclick="toggleHeaderReviewComposer(false)">Cancelar</button>' +
              '<button type="button" class="ies-btn-solid" onclick="submitHeaderQuickReview()">Publicar opinión</button>' +
            '</div>' +
          '</div>'
        : '<button type="button" class="ies-btn-solid" style="width:100%;" onclick="toggleHeaderReviewComposer(true)">Dejar tu reseña</button>';

      kicker = 'OPINIONES VERIFICADAS';
      title = 'Calificación en ' + restName;
      body =
        '<div class="ies-review-hero">' +
          '<div class="ies-rh-score">' +
            '<strong>' + esc(prof.rating || '4.9') + '</strong>' +
            '<div class="ies-rh-stars">' + renderStarsRow(5) + '</div>' +
            '<span>' + esc(prof.reviewsCount || '420+') + ' reseñas verificadas</span>' +
          '</div>' +
          '<div class="ies-rh-bars">' +
            '<div class="ies-bar-row"><span>5</span><div><i style="width:90%"></i></div></div>' +
            '<div class="ies-bar-row"><span>4</span><div><i style="width:14%"></i></div></div>' +
            '<div class="ies-bar-row"><span>3</span><div><i style="width:4%"></i></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="ies-filter-row">' +
          '<button type="button" class="ies-filter-pill' + (eggState.reviewSort === 'recent' ? ' active' : '') + '" onclick="setHeaderReviewSort(\'recent\')">Más recientes</button>' +
          '<button type="button" class="ies-filter-pill' + (eggState.reviewSort === 'top' ? ' active' : '') + '" onclick="setHeaderReviewSort(\'top\')">Mejor calificadas</button>' +
        '</div>' +
        '<div class="ies-reviews-list">' +
          list.map(function (r) {
            return '<article class="ies-review-card">' +
              '<div class="ies-rc-head"><strong>' + esc(r.author) + '</strong><span>' + esc(r.date) + '</span></div>' +
              '<div class="ies-rc-stars">' + renderStarsRow(r.stars) + '</div>' +
              '<p>' + esc(r.text) + '</p>' +
            '</article>';
          }).join('') +
        '</div>' +
        composerHtml;
    } else if (kind === 'prep') {
      var activeOrdersCount = 0;
      if (typeof orders !== 'undefined' && Array.isArray(orders)) {
        activeOrdersCount = orders.filter(function (o) {
          return o && (o.status === 'pending' || o.status === 'prep');
        }).length;
      }
      var loadClass = activeOrdersCount >= 6 ? 'is-busy' : (activeOrdersCount >= 3 ? 'is-normal' : 'is-calm');
      var loadLabel = activeOrdersCount >= 6 ? 'Cocina ocupada' : (activeOrdersCount >= 3 ? 'Ritmo normal' : 'Cocina tranquila');
      var loadDesc = activeOrdersCount >= 6
        ? 'Hay varios pedidos en curso; puede sumar +5 min.'
        : (activeOrdersCount >= 3
          ? 'Flujo estable en cocina y barra en este momento.'
          : 'Tiempos ágiles: tu orden entra directo a preparación.');

      var modeNow = typeof currentFulfillmentMode !== 'undefined' ? currentFulfillmentMode : 'delivery';
      kicker = 'TIEMPOS EN TIEMPO REAL';
      title = modeNow === 'delivery' ? 'Preparación y entrega' : 'Tiempos de preparación';
      body =
        '<div class="ies-load-pill ' + loadClass + '">' +
          '<span class="ies-lp-dot"></span>' +
          '<div><strong>' + loadLabel + '</strong><span>' + loadDesc + '</span></div>' +
        '</div>' +
        '<div class="ies-cat-times">' +
          '<div class="ies-ct-row"><span>Bebidas y aguas frescas</span><strong>3–5 min</strong></div>' +
          '<div class="ies-ct-row"><span>Entradas y para compartir</span><strong>8–12 min</strong></div>' +
          '<div class="ies-ct-row"><span>Burgers y platos fuertes</span><strong>15–20 min</strong></div>' +
          '<div class="ies-ct-row"><span>Postres</span><strong>5–8 min</strong></div>' +
        '</div>' +
        (modeNow === 'delivery'
          ? '<p class="ies-footnote">Incluye preparación en cocina (' + esc(prof.prepTime || '15–20 min') + ') más trayecto estimado a tu domicilio (' + esc(prof.deliveryEta || '30–40 min') + ' total).</p>'
          : '<p class="ies-footnote">Los tiempos se calculan en vivo según la carga actual en cocina.</p>');
    } else if (kind === 'table_picker') {
      var curTbl = (typeof window.getUnifiedSelectedTable === 'function' ? window.getUnifiedSelectedTable() : '') || '';
      var currentNumVal = curTbl.replace(/^Mesa\s+/i, '');
      var chipNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      kicker = 'ATENCIÓN EN SALÓN';
      title = '¿En qué mesa estás?';
      body =
        '<form class="ies-table-input-row" onsubmit="event.preventDefault();confirmHeaderTableInput();">' +
          '<span class="ies-tir-prefix">Mesa</span>' +
          '<input id="ies-table-num-input" class="ies-tir-input" type="text" inputmode="numeric" maxlength="14" placeholder="Ej. 4" value="' + esc(currentNumVal) + '" autocomplete="off" />' +
          '<button type="submit" class="ies-tir-btn">Confirmar</button>' +
        '</form>' +
        '<span class="ies-table-chips-label">O elige tu mesa con un toque</span>' +
        '<div class="ies-table-chips-grid">' +
          chipNumbers.map(function (n) {
            var lbl = 'Mesa ' + n;
            var active = curTbl.toLowerCase() === lbl.toLowerCase();
            return '<button type="button" class="ies-table-chip' + (active ? ' is-active' : '') + '" onclick="pickHeaderTableChip(\'' + lbl + '\')">' + n + '</button>';
          }).join('') +
        '</div>' +
        '<div class="ies-table-zone-chips">' +
          '<button type="button" class="ies-table-chip' + (curTbl.toLowerCase() === 'barra' ? ' is-active' : '') + '" onclick="pickHeaderTableChip(\'Barra\')">Barra</button>' +
          '<button type="button" class="ies-table-chip' + (curTbl.toLowerCase() === 'terraza' ? ' is-active' : '') + '" onclick="pickHeaderTableChip(\'Terraza\')">Terraza</button>' +
        '</div>' +
        '<p class="ies-footnote">¿Pides desde fuera? Cambia arriba a Pickup o Delivery en esta misma página.</p>';
    } else if (kind === 'table') {
      var tbl = getResolvedTable();
      var latePolTxt = 'Recalentado sin costo si llegas después de tu reservación.';
      if (typeof getRestaurantReservationLatePolicy === 'function' && typeof RESERVATION_LATE_POLICIES !== 'undefined') {
        var polKey = getRestaurantReservationLatePolicy();
        if (RESERVATION_LATE_POLICIES[polKey]) {
          latePolTxt = RESERVATION_LATE_POLICIES[polKey].clientNotice;
        }
      }
      kicker = 'ATENCIÓN DIRECTA EN SALÓN';
      title = tbl;
      body =
        '<div class="ies-meta-card">' +
          '<div class="ies-meta-head-row">' +
            '<strong>Servicio activo en ' + esc(tbl) + '</strong>' +
            '<button type="button" class="ies-change-table-btn" onclick="openHeaderInfoSheet(\'table_picker\')">Cambiar mesa</button>' +
          '</div>' +
          '<span>Cada comanda entra directo a cocina y barra con tu @username.</span>' +
        '</div>' +
        '<div class="ies-table-actions">' +
          '<button type="button" class="ies-table-btn is-primary" onclick="triggerHeaderTableService(\'waiter\')">' + IES_SVG.bell + '<span>Llamar al mesero</span></button>' +
          '<button type="button" class="ies-table-btn" onclick="triggerHeaderTableService(\'bill\')">' + IES_SVG.receipt + '<span>Pedir la cuenta</span></button>' +
        '</div>' +
        '<div class="ies-policy-box">' +
          '<strong>Políticas del restaurante</strong>' +
          '<ul>' +
            '<li>La propina es opcional (sugerida 10% o 15% al pagar).</li>' +
            '<li>Puedes dividir la cuenta al final en Individual, Familiar o Subgrupos.</li>' +
            '<li>Pre-órdenes: ' + esc(latePolTxt) + '</li>' +
          '</ul>' +
        '</div>';
    } else {
      var isPick = typeof currentFulfillmentMode !== 'undefined' && currentFulfillmentMode === 'pickup';
      kicker = 'MODALIDAD DE ENTREGA';
      title = isPick ? 'Pickup sin costo de envío' : 'Tarifa de envío a domicilio';
      body =
        '<div class="ies-meta-card">' +
          '<strong>' + (isPick ? '$0.00 MXN · Recoges en barra' : (typeof formatMenuPrice === 'function' ? formatMenuPrice(prof.deliveryFee || 25) : '$25.00') + ' MXN tarifa local') + '</strong>' +
          '<span>' + (isPick ? 'Pasa directo por tu pedido cuando la barra marque Listo.' : 'Cobertura en Col. Escandón y colonias cercanas (' + esc(prof.deliveryEta || '30–40 min') + ').') + '</span>' +
        '</div>' +
        '<button type="button" class="ies-btn-solid" style="width:100%;" onclick="switchStorefrontRemoteMode(\'' + (isPick ? 'delivery' : 'pickup') + '\');closeHeaderInfoSheet();">' +
          IES_SVG.truck + '<span>Cambiar a ' + (isPick ? 'Delivery' : 'Pickup') + '</span>' +
        '</button>' +
        '<button type="button" class="ies-btn-ghost" style="width:100%;margin-top:8px;" onclick="closeHeaderInfoSheet();if(typeof selectUnifiedStorefrontMode===\'function\')selectUnifiedStorefrontMode(\'dine_in\');">' +
          '¿Ya estás en el restaurante? Cambiar a En Mesa' +
        '</button>';
    }

    return (
      '<div class="ies-grabber" aria-hidden="true"></div>' +
      '<div class="ies-head">' +
        '<div>' +
          '<span class="ies-kicker">' + esc(kicker) + '</span>' +
          '<h3 class="ies-title">' + esc(title) + '</h3>' +
        '</div>' +
        '<button type="button" class="ies-close" onclick="closeHeaderInfoSheet()" aria-label="Cerrar">' + IES_SVG.close + '</button>' +
      '</div>' +
      '<div class="ies-body">' + body + '</div>'
    );
  }

  window.openHeaderInfoSheet = function (kind) {
    dismissDiscoveryHintImmediately();
    if (typeof closeAppMenuDrawer === 'function') closeAppMenuDrawer();
    if (kind === 'reviews' && window.CrowedReviews && typeof window.CrowedReviews.openSheet === 'function') {
      var curSlug = typeof tenantId !== 'undefined' && tenantId ? tenantId : 'escandon';
      window.CrowedReviews.openSheet(curSlug);
      return;
    }
    var ov = document.getElementById('info-egg-overlay');
    var sheet = document.getElementById('info-egg-sheet');
    if (!ov || !sheet) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }

    eggState.currentKind = kind || 'restaurant';
    if (eggState.currentKind !== 'reviews') eggState.reviewComposerOpen = false;
    sheet.innerHTML = renderSheetHTML(eggState.currentKind);

    ov.classList.remove('hidden');
    sheet.classList.remove('hidden');
    void sheet.offsetWidth;
    ov.classList.add('open');
    sheet.classList.add('open');
    isSheetOpen = true;
    if (eggState.currentKind === 'table_picker') {
      setTimeout(function () {
        var inp = document.getElementById('ies-table-num-input');
        if (inp) {
          try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
        }
      }, 260);
    }
  };

  window.closeHeaderInfoSheet = function () {
    var ov = document.getElementById('info-egg-overlay');
    var sheet = document.getElementById('info-egg-sheet');
    if (!ov || !sheet || !isSheetOpen) return;
    ov.classList.remove('open');
    sheet.classList.remove('open');
    isSheetOpen = false;
    closeTimer = setTimeout(function () {
      ov.classList.add('hidden');
      sheet.classList.add('hidden');
      closeTimer = null;
    }, 280);
  };

  window.toggleHeaderEggFlag = function (flagKey) {
    eggState[flagKey] = !eggState[flagKey];
    var sheet = document.getElementById('info-egg-sheet');
    if (sheet && eggState.currentKind) sheet.innerHTML = renderSheetHTML(eggState.currentKind);
    if (typeof showToast === 'function') {
      var labels = {
        isFavorite: eggState.isFavorite ? 'Agregado a Favoritos (demo)' : 'Quitado de Favoritos',
        visitedMark: eggState.visitedMark ? 'Marcado: Ya estuve aquí (demo)' : 'Marca retirada',
        wantToGo: eggState.wantToGo ? 'Guardado en Quiero ir (sello en gris)' : 'Quitado de Quiero ir',
        cuisineLiked: eggState.cuisineLiked ? 'Cocina agregada a Mis Gustos (demo)' : 'Quitado de Mis Gustos',
        cuisineTried: eggState.cuisineTried ? 'Cocina sumada al Passport (demo)' : 'Marca retirada'
      };
      showToast(labels[flagKey] || 'Actualizado');
    }
  };

  window.copyHeaderRestaurantAddress = function () {
    var addr = getProfile().address || 'Av. José Martí 142, Col. Escandón';
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(addr).catch(function () {});
    }
    if (typeof showToast === 'function') showToast('Dirección copiada: ' + addr);
  };

  window.setHeaderReviewSort = function (sortKey) {
    eggState.reviewSort = sortKey === 'top' ? 'top' : 'recent';
    var sheet = document.getElementById('info-egg-sheet');
    if (sheet) sheet.innerHTML = renderSheetHTML('reviews');
  };

  window.toggleHeaderReviewComposer = function (open) {
    eggState.reviewComposerOpen = Boolean(open);
    var sheet = document.getElementById('info-egg-sheet');
    if (sheet) sheet.innerHTML = renderSheetHTML('reviews');
  };

  window.setHeaderReviewStars = function (stars) {
    eggState.reviewDraftStars = Math.max(1, Math.min(5, Number(stars) || 5));
    var sheet = document.getElementById('info-egg-sheet');
    if (sheet) sheet.innerHTML = renderSheetHTML('reviews');
  };

  window.submitHeaderQuickReview = function () {
    var txtEl = document.getElementById('ies-review-text');
    var txt = txtEl ? txtEl.value.trim() : '';
    if (!txt) {
      if (typeof showToast === 'function') showToast('Escribe un breve comentario antes de publicar');
      if (txtEl) txtEl.focus();
      return;
    }
    var author = (typeof currentGuestName !== 'undefined' && currentGuestName) ? currentGuestName : '@bowlandcrow';
    eggState.reviews.unshift({
      id: 'rev_' + Date.now(),
      author: author.charAt(0) === '@' ? author : ('@' + author),
      stars: eggState.reviewDraftStars,
      date: 'Justo ahora',
      text: txt
    });
    eggState.reviewComposerOpen = false;
    var sheet = document.getElementById('info-egg-sheet');
    if (sheet) sheet.innerHTML = renderSheetHTML('reviews');
    if (typeof showToast === 'function') showToast('Opinión publicada (vista previa)');
  };

  window.confirmHeaderTableInput = function () {
    var inp = document.getElementById('ies-table-num-input');
    var raw = inp ? inp.value.trim() : '';
    if (!raw) {
      if (typeof showToast === 'function') showToast('Escribe el número o zona de tu mesa');
      if (inp) inp.focus();
      return;
    }
    if (typeof window.setUnifiedSeatedTable === 'function') {
      window.setUnifiedSeatedTable(raw);
    }
    window.closeHeaderInfoSheet();
  };

  window.pickHeaderTableChip = function (label) {
    if (typeof window.setUnifiedSeatedTable === 'function') {
      window.setUnifiedSeatedTable(label);
    }
    window.closeHeaderInfoSheet();
  };

  window.triggerHeaderTableService = function (callType) {
    var tbl = getResolvedTable();
    var handled = false;
    try {
      if (typeof dispatchServiceCall === 'function') {
        dispatchServiceCall(callType === 'bill' ? 'bill' : 'waiter', tbl);
        handled = true;
      }
    } catch (e) {}
    window.closeHeaderInfoSheet();
    if (!handled && typeof showToast === 'function') {
      showToast(callType === 'bill' ? ('Cuenta solicitada (' + tbl + ')') : ('Mesero avisado (' + tbl + ')'));
    }
  };

  function bootInfoSheets() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isSheetOpen) {
        window.closeHeaderInfoSheet();
      }
    });
    window.triggerHeaderDiscoveryCheck();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootInfoSheets);
  } else {
    bootInfoSheets();
  }
})();
