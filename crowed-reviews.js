(function () {
  'use strict';

  var STORAGE_VISITS_KEY = 'crowed_verified_visits_v1';
  var STORAGE_REVIEWS_PREFIX = 'crowed_reviews_local_v1_';
  var STORAGE_REVIEWED_ORDERS_KEY = 'crowed_reviewed_orders_v1';
  var FETCH_TIMEOUT_MS = 4500;

  var CR_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2.5 15.09 8.62 21.85 9.6 16.92 14.4 18.08 21.13 12 17.95 5.92 21.13 7.08 14.4 2.15 9.6 8.91 8.62 12 2.5"/></svg>',
    starLine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 15.09 8.62 21.85 9.6 16.92 14.4 18.08 21.13 12 17.95 5.92 21.13 7.08 14.4 2.15 9.6 8.91 8.62 12 2.5"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 2.4 3.4-.5.9 3.3 3 1.7-1.1 3.2 1.1 3.2-3 1.7-.9 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.9-3.3-3-1.7 1.1-3.2-1.1-3.2 3-1.7.9-3.3 3.4.5L12 2z"/><polyline points="9 12 11 14 15 10"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>'
  };

  var VENUE_REVIEW_SEEDS = {
    escandon: {
      name: 'Escandón',
      cuisine: 'Tacos y Hot Dogs',
      baseRating: 4.9,
      baseCount: 124,
      dishTags: ['Taco de bistec', 'Hot dog con tocino', 'Gringa de bistec', 'Alambre de bistec'],
      reviews: [
        {
          id: 'seed_esc_1',
          author: '@santi_eats',
          stars: 5,
          dishTag: 'Taco de bistec',
          date: 'Hace 2 h · Pedido #031',
          text: 'Bistec bien sellado y la cebolla morada con salsa roja le da todo el carácter. Llegó directo en 12 min.',
          verified: true,
          ts: 1796581000000
        },
        {
          id: 'seed_esc_2',
          author: '@ana_mesa4',
          stars: 5,
          dishTag: 'Hot dog con tocino',
          date: 'Ayer · Mesa 4',
          text: 'El tocino crujiente con chiles curados está brutal. Súper práctico pedir desde la mesa sin esperar mesero.',
          verified: true,
          ts: 1796502000000
        },
        {
          id: 'seed_esc_3',
          author: '@carlos.cdmx',
          stars: 5,
          dishTag: 'Gringa de bistec',
          date: 'Hace 3 días · Pickup',
          text: 'Queso bien fundido y porción generosa. Recogí en barra justo cuando marcó Listo.',
          verified: true,
          ts: 1796340000000
        },
        {
          id: 'seed_esc_4',
          author: '@sofia.food',
          stars: 4,
          dishTag: 'Alambre de bistec',
          date: 'Hace 5 días · Mesa 2',
          text: 'Ideal para compartir entre dos, tortillas calientitas y excelente ritmo en cocina.',
          verified: true,
          ts: 1796160000000
        }
      ]
    },
    'tacos-rey': {
      name: 'Tacos Rey',
      cuisine: 'Taquería Tradicional',
      baseRating: 4.8,
      baseCount: 98,
      dishTags: ['Orden al pastor', 'Volcán con queso'],
      reviews: [
        {
          id: 'seed_tr_1',
          author: '@luis_mx',
          stars: 5,
          dishTag: 'Orden al pastor',
          date: 'Ayer · Pedido verificado',
          text: 'Trompo bien dorado en las orillas y piña asada en su punto.',
          verified: true,
          ts: 1796510000000
        },
        {
          id: 'seed_tr_2',
          author: '@fer.roma',
          stars: 5,
          dishTag: 'Volcán con queso',
          date: 'Hace 4 días · Mesa 7',
          text: 'Tortilla crujiente y salsa de cacahuate imperdible.',
          verified: true,
          ts: 1796250000000
        }
      ]
    },
    'cafe-onda': {
      name: 'Café Onda',
      cuisine: 'Café de Especialidad',
      baseRating: 4.9,
      baseCount: 142,
      dishTags: ['Cold Brew Tónica', 'Croissant de pistache'],
      reviews: [
        {
          id: 'seed_co_1',
          author: '@valeria_cafe',
          stars: 5,
          dishTag: 'Cold Brew Tónica',
          date: 'Hoy · Pickup',
          text: 'Súper refrescante para media tarde y notas cítricas limpias.',
          verified: true,
          ts: 1796570000000
        },
        {
          id: 'seed_co_2',
          author: '@mateo.juarez',
          stars: 5,
          dishTag: 'Croissant de pistache',
          date: 'Hace 2 días · Mesa 1',
          text: 'Hojaldre crujiente recién salido y crema de pistache sin empalagar.',
          verified: true,
          ts: 1796420000000
        }
      ]
    },
    'bistro-roma': {
      name: 'Bistro Roma',
      cuisine: 'Fuego & Brasa',
      baseRating: 4.7,
      baseCount: 67,
      dishTags: ['Smash Burger de autor', 'Papas trufadas'],
      reviews: [
        {
          id: 'seed_br_1',
          author: '@diego_cdmx',
          stars: 5,
          dishTag: 'Smash Burger de autor',
          date: 'Hace 2 días · Mesa 5',
          text: 'Costra perfecta en la carne y pan brioche muy suave.',
          verified: true,
          ts: 1796400000000
        }
      ]
    },
    'ramen-ko': {
      name: 'Ramen Kō',
      cuisine: 'Izakaya Nocturno',
      baseRating: 4.9,
      baseCount: 54,
      dishTags: ['Ramen Tonkotsu', 'Gyozas al carbón'],
      reviews: [
        {
          id: 'seed_rk_1',
          author: '@kenji.mx',
          stars: 5,
          dishTag: 'Ramen Tonkotsu',
          date: 'Hace 3 días · Barra 3',
          text: 'Caldo profundo de 14 horas y chashu que se deshace.',
          verified: true,
          ts: 1796320000000
        }
      ]
    },
    'barra-pacifico': {
      name: 'Barra Pacífico',
      cuisine: 'Aguachile & Tostadas',
      baseRating: 4.8,
      baseCount: 41,
      dishTags: ['Aguachile verde', 'Tostada de atún'],
      reviews: [
        {
          id: 'seed_bp_1',
          author: '@marina_narvarte',
          stars: 5,
          dishTag: 'Aguachile verde',
          date: 'Ayer · Mesa 6',
          text: 'Camarón fresquísimo, limón balanceado y picante sabroso.',
          verified: true,
          ts: 1796490000000
        }
      ]
    }
  };

  var state = {
    isOpen: false,
    activeSlug: 'escandon',
    dishFilter: 'all',
    sortBy: 'recent', // 'recent' | 'top'
    draftStars: 5,
    draftDish: '',
    draftText: '',
    trackerStars: 5,
    cloudBySlug: {}, // slug -> array
    syncingSlug: ''
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cleanSlug(slug) {
    return String(slug || 'escandon').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'escandon';
  }

  function getRtdbBaseUrl() {
    if (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG.firebaseDatabaseURL) {
      return String(CLOUD_CONFIG.firebaseDatabaseURL).replace(/\/+$/, '');
    }
    return '';
  }

  function fetchWithTimeout(url, options) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options || {});
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        try { controller.abort(); } catch (e) {}
      }, FETCH_TIMEOUT_MS);
    }
    return fetch(url, opts)
      .then(function (r) {
        if (timer) clearTimeout(timer);
        return r;
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function readJsonStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJsonStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function markVenueVisited(slug, orderNum) {
    var s = cleanSlug(slug);
    var visits = readJsonStorage(STORAGE_VISITS_KEY, {});
    var prev = visits[s] || { count: 0 };
    visits[s] = {
      count: Number(prev.count || 0) + 1,
      lastOrderNum: orderNum || prev.lastOrderNum || null,
      visitedAt: Date.now()
    };
    writeJsonStorage(STORAGE_VISITS_KEY, visits);
  }

  function hasVerifiedVisit(slug) {
    var s = cleanSlug(slug);
    var visits = readJsonStorage(STORAGE_VISITS_KEY, {});
    if (visits[s] && visits[s].visitedAt) {
      return true;
    }
    var curTenant = (typeof tenantId !== 'undefined' && tenantId) ? cleanSlug(tenantId) : 'escandon';
    if (s === curTenant) {
      if (typeof myOrderIds !== 'undefined' && Array.isArray(myOrderIds) && myOrderIds.length > 0) {
        return true;
      }
      var devId = typeof DEVICE_ID !== 'undefined' ? DEVICE_ID : '';
      if (devId) {
        var activeList = (typeof orders !== 'undefined' && Array.isArray(orders)) ? orders : [];
        var doneList = (typeof completedOrders !== 'undefined' && Array.isArray(completedOrders)) ? completedOrders : [];
        if (activeList.some(function (o) { return o && o.deviceId === devId; }) ||
            doneList.some(function (o) { return o && o.deviceId === devId; })) {
          return true;
        }
      }
    }
    return false;
  }

  function hasReviewedOrder(orderId) {
    if (!orderId) return false;
    var map = readJsonStorage(STORAGE_REVIEWED_ORDERS_KEY, {});
    return Boolean(map[String(orderId)]);
  }

  function markOrderReviewed(orderId) {
    if (!orderId) return;
    var map = readJsonStorage(STORAGE_REVIEWED_ORDERS_KEY, {});
    map[String(orderId)] = Date.now();
    writeJsonStorage(STORAGE_REVIEWED_ORDERS_KEY, map);
  }

  function getVenueMeta(slug) {
    var s = cleanSlug(slug);
    if (VENUE_REVIEW_SEEDS[s]) return VENUE_REVIEW_SEEDS[s];
    return {
      name: s.charAt(0).toUpperCase() + s.slice(1),
      cuisine: 'Restaurante Crowed',
      baseRating: 4.8,
      baseCount: 24,
      dishTags: [],
      reviews: []
    };
  }

  function getExtraReviews(slug) {
    var s = cleanSlug(slug);
    var localList = readJsonStorage(STORAGE_REVIEWS_PREFIX + s, []);
    var cloudList = state.cloudBySlug[s] || [];
    var byId = {};
    var merged = [];

    cloudList.concat(localList).forEach(function (item) {
      if (!item || !item.id || byId[item.id]) return;
      byId[item.id] = true;
      merged.push(item);
    });
    return merged;
  }

  function getReviewsForVenue(slug) {
    var meta = getVenueMeta(slug);
    var extra = getExtraReviews(slug);
    var byId = {};
    var combined = [];

    extra.concat(meta.reviews || []).forEach(function (r) {
      if (!r || !r.id || byId[r.id]) return;
      byId[r.id] = true;
      combined.push(Object.assign({ verified: true }, r));
    });

    combined.sort(function (a, b) {
      return Number(b.ts || 0) - Number(a.ts || 0);
    });
    return combined;
  }

  function getVenueSummary(slug) {
    var meta = getVenueMeta(slug);
    var extra = getExtraReviews(slug);
    var totalCount = Number(meta.baseCount || 0) + extra.length;
    var sum = Number(meta.baseRating || 4.8) * Number(meta.baseCount || 0);
    extra.forEach(function (r) {
      sum += Math.max(1, Math.min(5, Number(r.stars) || 5));
    });
    var avg = totalCount > 0 ? (sum / totalCount).toFixed(1) : '4.9';
    return {
      avg: avg,
      count: totalCount
    };
  }

  function syncVenueReviews(slug) {
    var s = cleanSlug(slug);
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve([]);
    state.syncingSlug = s;

    return fetchWithTimeout(base + '/crowed_reviews/' + encodeURIComponent(s) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (obj) {
        state.syncingSlug = '';
        if (obj && typeof obj === 'object') {
          var arr = Object.keys(obj).map(function (k) {
            var item = obj[k];
            if (!item || typeof item !== 'object') return null;
            return Object.assign({ id: item.id || k, verified: true }, item);
          }).filter(Boolean);
          state.cloudBySlug[s] = arr;
          if (state.isOpen && state.activeSlug === s) {
            renderReviewsSheet();
          }
          if (typeof window.refreshAfterReviewUpdate === 'function') {
            window.refreshAfterReviewUpdate();
          }
        }
        return state.cloudBySlug[s] || [];
      })
      .catch(function () {
        state.syncingSlug = '';
        return [];
      });
  }

  function getAuthorLabel() {
    var authProf = (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function')
      ? window.CrowedAuth.getActiveProfile()
      : null;
    if (authProf && authProf.username) return authProf.username;
    if (typeof currentGuestName !== 'undefined' && currentGuestName) {
      var g = String(currentGuestName).trim();
      return g.charAt(0) === '@' ? g : ('@' + g.toLowerCase().replace(/\s+/g, '_'));
    }
    return '@comensal_verificado';
  }

  function submitReview(slug, opts) {
    var s = cleanSlug(slug);
    var o = opts || {};
    var stars = Math.max(1, Math.min(5, Number(o.stars) || 5));
    var text = String(o.text || '').trim();
    var dishTag = String(o.dishTag || '').trim();

    if (!text) {
      return { ok: false, reason: 'empty' };
    }
    if (!hasVerifiedVisit(s) && !o.orderRef) {
      return { ok: false, reason: 'unverified' };
    }

    var visits = readJsonStorage(STORAGE_VISITS_KEY, {});
    var refNum = o.orderRef || (visits[s] && visits[s].lastOrderNum) || null;
    var refTag = refNum ? (' · Pedido #' + String(refNum).padStart(3, '0')) : ' · Pedido verificado';

    var entry = {
      id: 'rev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      author: getAuthorLabel(),
      stars: stars,
      dishTag: dishTag,
      date: 'Justo ahora' + refTag,
      text: text,
      verified: true,
      ts: Date.now()
    };

    var localList = readJsonStorage(STORAGE_REVIEWS_PREFIX + s, []);
    localList.unshift(entry);
    writeJsonStorage(STORAGE_REVIEWS_PREFIX + s, localList);

    var base = getRtdbBaseUrl();
    if (base) {
      fetchWithTimeout(base + '/crowed_reviews/' + encodeURIComponent(s) + '/' + encodeURIComponent(entry.id) + '.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      }).catch(function () {});
    }

    if (typeof window.refreshAfterReviewUpdate === 'function') {
      window.refreshAfterReviewUpdate();
    }
    if (typeof window.renderStorefront === 'function') {
      window.renderStorefront();
    }
    if (window.CrowedDiscover && typeof window.CrowedDiscover.render === 'function') {
      window.CrowedDiscover.render();
    }
    return { ok: true, entry: entry };
  }

  function renderStarsRow(count) {
    var n = Math.max(1, Math.min(5, Math.round(Number(count) || 5)));
    var html = '';
    for (var i = 1; i <= 5; i++) {
      html += '<span class="crev-star' + (i <= n ? ' is-on' : '') + '">' + (i <= n ? CR_SVG.star : CR_SVG.starLine) + '</span>';
    }
    return html;
  }

  function renderReviewsSheet() {
    var sheet = document.getElementById('crowed-reviews-sheet');
    if (!sheet) return;

    var slug = state.activeSlug;
    var meta = getVenueMeta(slug);
    var summary = getVenueSummary(slug);
    var allReviews = getReviewsForVenue(slug);
    var verifiedOk = hasVerifiedVisit(slug);

    var list = allReviews.filter(function (r) {
      if (state.dishFilter !== 'all' && String(r.dishTag || '').toLowerCase() !== state.dishFilter.toLowerCase()) {
        return false;
      }
      return true;
    });

    if (state.sortBy === 'top') {
      list.sort(function (a, b) {
        return (Number(b.stars || 0) - Number(a.stars || 0)) || (Number(b.ts || 0) - Number(a.ts || 0));
      });
    }

    var fivePct = 88;
    var fourPct = 10;
    var threePct = 2;
    if (allReviews.length) {
      var c5 = allReviews.filter(function (r) { return Number(r.stars) === 5; }).length;
      var c4 = allReviews.filter(function (r) { return Number(r.stars) === 4; }).length;
      var c3 = allReviews.filter(function (r) { return Number(r.stars) <= 3; }).length;
      fivePct = Math.max(12, Math.round((c5 / allReviews.length) * 100));
      fourPct = Math.round((c4 / allReviews.length) * 100);
      threePct = Math.round((c3 / allReviews.length) * 100);
    }

    var dishTags = meta.dishTags || [];
    var chipsHtml =
      '<div class="crev-filters" role="group" aria-label="Filtrar reseñas por platillo">' +
        '<button type="button" class="crev-chip' + (state.dishFilter === 'all' ? ' active' : '') + '" onclick="CrowedReviews.setDishFilter(\'all\')">Todos</button>' +
        dishTags.map(function (d) {
          var isAct = state.dishFilter === d;
          return '<button type="button" class="crev-chip' + (isAct ? ' active' : '') + '" onclick="CrowedReviews.setDishFilter(\'' + esc(d) + '\')">' + esc(d) + '</button>';
        }).join('') +
      '</div>';

    var composerHtml;
    if (verifiedOk) {
      composerHtml =
        '<div class="crev-composer">' +
          '<div class="crev-comp-head">' +
            '<span class="crev-verified-pill">' + CR_SVG.verified + '<span>Visita verificada</span></span>' +
            '<span class="crev-comp-lbl">Deja tu calificación</span>' +
          '</div>' +
          '<div class="crev-star-picker">' +
            [1, 2, 3, 4, 5].map(function (n) {
              return '<button type="button" class="crev-pick-star' + (n <= state.draftStars ? ' active' : '') + '" onclick="CrowedReviews.setDraftStars(' + n + ')" aria-label="' + n + ' estrellas">' + CR_SVG.star + '</button>';
            }).join('') +
          '</div>' +
          (dishTags.length
            ? '<div class="crev-dish-select-row">' +
                dishTags.map(function (d) {
                  var on = state.draftDish === d;
                  return '<button type="button" class="crev-dish-opt' + (on ? ' active' : '') + '" onclick="CrowedReviews.setDraftDish(\'' + esc(d) + '\')">' + esc(d) + '</button>';
                }).join('') +
              '</div>'
            : '') +
          '<textarea id="crev-draft-input" class="crev-textarea" rows="2" maxlength="200" placeholder="¿Qué tal estuvo tu pedido?" oninput="CrowedReviews.setDraftText(this.value)">' + esc(state.draftText) + '</textarea>' +
          '<button type="button" class="crev-submit-btn" onclick="CrowedReviews.submitFromSheet()">Publicar reseña verificada</button>' +
        '</div>';
    } else {
      var isLiveVenue = (slug === 'escandon');
      composerHtml =
        '<div class="crev-gate-box">' +
          '<div class="crev-gate-ico">' + CR_SVG.lock + '</div>' +
          '<div class="crev-gate-copy">' +
            '<strong>Solo reseñas de comensales reales</strong>' +
            '<span>Para evitar opiniones falsas, solo quienes pidieron o visitaron ' + esc(meta.name) + ' pueden publicar una reseña.</span>' +
          '</div>' +
          (isLiveVenue
            ? '<button type="button" class="crev-gate-btn" onclick="CrowedReviews.closeSheet();if(typeof openRestaurantFromHub===\'function\'){openRestaurantFromHub(\'escandon\');}"><span>Ordenar</span>' + CR_SVG.arrowUpRight + '</button>'
            : '') +
        '</div>';
    }

    sheet.innerHTML =
      '<div class="cs-handle" aria-hidden="true"></div>' +
      '<div class="crev-head">' +
        '<div>' +
          '<span class="crev-kicker">RESEÑAS VERIFICADAS · CROWED</span>' +
          '<h2 class="crev-title">' + esc(meta.name) + '</h2>' +
          '<p class="crev-sub">' + esc(meta.cuisine) + '</p>' +
        '</div>' +
        '<button type="button" class="cs-close" onclick="CrowedReviews.closeSheet()" aria-label="Cerrar">' + CR_SVG.close + '</button>' +
      '</div>' +

      '<div class="crev-hero">' +
        '<div class="crev-score-col">' +
          '<strong class="crev-score-num">' + esc(summary.avg) + '</strong>' +
          '<div class="crev-score-stars">' + renderStarsRow(Math.round(Number(summary.avg))) + '</div>' +
          '<span class="crev-score-count">' + esc(summary.count) + ' reseñas verificadas</span>' +
        '</div>' +
        '<div class="crev-bars-col">' +
          '<div class="crev-bar-row"><span>5</span><div><i style="width:' + fivePct + '%"></i></div></div>' +
          '<div class="crev-bar-row"><span>4</span><div><i style="width:' + fourPct + '%"></i></div></div>' +
          '<div class="crev-bar-row"><span>3</span><div><i style="width:' + threePct + '%"></i></div></div>' +
        '</div>' +
      '</div>' +

      chipsHtml +

      '<div class="crev-sort-row">' +
        '<span class="crev-list-count">' + list.length + ' opiniones mostradas</span>' +
        '<div class="crev-sort-btns">' +
          '<button type="button" class="crev-sort-btn' + (state.sortBy === 'recent' ? ' active' : '') + '" onclick="CrowedReviews.setSort(\'recent\')">Recientes</button>' +
          '<button type="button" class="crev-sort-btn' + (state.sortBy === 'top' ? ' active' : '') + '" onclick="CrowedReviews.setSort(\'top\')">Mejor nota</button>' +
        '</div>' +
      '</div>' +

      '<div class="crev-list">' +
        (list.length
          ? list.map(function (r) {
              return '<article class="crev-card">' +
                '<div class="crev-card-top">' +
                  '<div class="crev-card-author">' +
                    '<strong>' + esc(r.author) + '</strong>' +
                    '<span class="crev-verified-pill is-mini">' + CR_SVG.verified + '<span>Pedido verificado</span></span>' +
                  '</div>' +
                  '<span class="crev-card-date">' + esc(r.date) + '</span>' +
                '</div>' +
                '<div class="crev-card-mid">' +
                  '<div class="crev-card-stars">' + renderStarsRow(r.stars) + '</div>' +
                  (r.dishTag ? '<span class="crev-dish-tag">' + esc(r.dishTag) + '</span>' : '') +
                '</div>' +
                '<p class="crev-card-text">' + esc(r.text) + '</p>' +
              '</article>';
            }).join('')
          : '<div class="crev-empty">Aún no hay reseñas para ese platillo.</div>') +
      '</div>' +

      composerHtml;
  }

  function renderTrackerReviewCard(order, isDelivered) {
    var box = document.getElementById('tracker-review-card');
    if (!box) return;

    var curSlug = (typeof tenantId !== 'undefined' && tenantId) ? cleanSlug(tenantId) : 'escandon';
    var eligible = Boolean(order && (isDelivered || order.status === 'ready') && !hasReviewedOrder(order.id));

    if (!eligible) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    var firstDish = (Array.isArray(order.items) && order.items[0] && order.items[0].name) ? order.items[0].name : '';
    box.classList.remove('hidden');
    box.innerHTML =
      '<div class="trv-head">' +
        '<div>' +
          '<span class="trv-kicker">RESEÑA VERIFICADA DE TU PEDIDO #' + esc(String(order.num || '').padStart(3, '0')) + '</span>' +
          '<h4 class="trv-title">¿Qué tal estuvo tu comida?</h4>' +
        '</div>' +
        '<span class="trv-badge">' + CR_SVG.verified + '<span>Verificada</span></span>' +
      '</div>' +
      '<div class="trv-stars">' +
        [1, 2, 3, 4, 5].map(function (n) {
          return '<button type="button" class="trv-star-btn' + (n <= state.trackerStars ? ' active' : '') + '" onclick="CrowedReviews.setTrackerStars(' + n + ')" aria-label="' + n + ' estrellas">' + CR_SVG.star + '</button>';
        }).join('') +
      '</div>' +
      '<div class="trv-form">' +
        '<input id="trv-comment-input" type="text" class="trv-input" maxlength="160" placeholder="Cuéntanos brevemente' + (firstDish ? ' sobre ' + esc(firstDish) : '') + '..." />' +
        '<button type="button" class="trv-submit" onclick="CrowedReviews.submitTrackerReview(\'' + esc(order.id) + '\', ' + Number(order.num || 0) + ', \'' + esc(firstDish) + '\', \'' + esc(curSlug) + '\')">Publicar</button>' +
      '</div>';
  }

  window.CrowedReviews = {
    openSheet: function (slug) {
      var ov = document.getElementById('crowed-reviews-overlay');
      var sheet = document.getElementById('crowed-reviews-sheet');
      if (!ov || !sheet) return;
      state.activeSlug = cleanSlug(slug);
      state.dishFilter = 'all';
      state.draftText = '';
      state.draftDish = '';
      state.draftStars = 5;
      renderReviewsSheet();
      ov.classList.remove('hidden');
      sheet.classList.remove('hidden');
      void sheet.offsetWidth;
      ov.classList.add('open');
      sheet.classList.add('open');
      state.isOpen = true;
      syncVenueReviews(state.activeSlug);
    },

    closeSheet: function () {
      var ov = document.getElementById('crowed-reviews-overlay');
      var sheet = document.getElementById('crowed-reviews-sheet');
      if (!ov || !sheet) return;
      ov.classList.remove('open');
      sheet.classList.remove('open');
      state.isOpen = false;
      setTimeout(function () {
        if (!state.isOpen) {
          ov.classList.add('hidden');
          sheet.classList.add('hidden');
        }
      }, 240);
    },

    setDishFilter: function (dish) {
      state.dishFilter = dish || 'all';
      renderReviewsSheet();
    },

    setSort: function (sortKey) {
      state.sortBy = sortKey === 'top' ? 'top' : 'recent';
      renderReviewsSheet();
    },

    setDraftStars: function (n) {
      state.draftStars = Math.max(1, Math.min(5, Number(n) || 5));
      renderReviewsSheet();
    },

    setDraftDish: function (dish) {
      state.draftDish = state.draftDish === dish ? '' : dish;
      renderReviewsSheet();
    },

    setDraftText: function (txt) {
      state.draftText = String(txt || '');
    },

    submitFromSheet: function () {
      var inp = document.getElementById('crev-draft-input');
      var txt = inp ? inp.value.trim() : state.draftText.trim();
      var res = submitReview(state.activeSlug, {
        stars: state.draftStars,
        dishTag: state.draftDish,
        text: txt
      });
      if (!res.ok) {
        if (typeof showToast === 'function') {
          showToast(res.reason === 'unverified' ? 'Solo comensales con pedido verificado pueden reseñar.' : 'Escribe un comentario breve antes de publicar.');
        }
        if (res.reason === 'empty' && inp) inp.focus();
        return;
      }
      state.draftText = '';
      state.draftDish = '';
      renderReviewsSheet();
      if (typeof showToast === 'function') {
        showToast('Reseña verificada publicada');
      }
    },

    setTrackerStars: function (n) {
      state.trackerStars = Math.max(1, Math.min(5, Number(n) || 5));
      var box = document.getElementById('tracker-review-card');
      if (!box) return;
      var btns = box.querySelectorAll('.trv-star-btn');
      btns.forEach(function (b, idx) {
        b.classList.toggle('active', (idx + 1) <= state.trackerStars);
      });
    },

    submitTrackerReview: function (orderId, orderNum, firstDish, slug) {
      var inp = document.getElementById('trv-comment-input');
      var rawText = inp ? inp.value.trim() : '';
      var fallbackText = state.trackerStars >= 4 ? 'Excelente servicio y sabor.' : 'Opinión registrada desde mi pedido.';
      markVenueVisited(slug, orderNum);
      var res = submitReview(slug, {
        stars: state.trackerStars,
        dishTag: firstDish || '',
        text: rawText || fallbackText,
        orderRef: orderNum
      });
      if (res.ok) {
        markOrderReviewed(orderId);
        var box = document.getElementById('tracker-review-card');
        if (box) {
          box.classList.add('hidden');
          box.innerHTML = '';
        }
        if (typeof showToast === 'function') {
          showToast('Gracias · Reseña verificada guardada');
        }
      }
    },

    hasVerifiedVisit: hasVerifiedVisit,
    markVenueVisited: markVenueVisited,
    submitReview: submitReview,
    getReviewsForVenue: getReviewsForVenue,
    getVenueSummary: getVenueSummary,
    renderTrackerReviewCard: renderTrackerReviewCard
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.isOpen) {
        window.CrowedReviews.closeSheet();
      }
    });
  }
})();
