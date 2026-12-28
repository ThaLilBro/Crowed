(function () {
  'use strict';

  var ALLOWED_OWNER_EMAILS = ['yvglezz@gmail.com', 'yvglezzz@gmail.com'];

  var CA_SVG = {
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  var KNOWN_RESTAURANTS = [
    { slug: 'escandon', name: 'Escandón', cuisine: 'Tacos y Hot Dogs', zone: 'Col. Escandón', live: true },
    { slug: 'tacos-rey', name: 'Tacos Rey', cuisine: 'Taquería Tradicional', zone: 'Roma Norte', live: false },
    { slug: 'cafe-onda', name: 'Café Onda', cuisine: 'Café de Especialidad', zone: 'Col. Juárez', live: false },
    { slug: 'bistro-roma', name: 'Bistro Roma', cuisine: 'Fuego & Brasa', zone: 'Roma Sur', live: false },
    { slug: 'ramen-ko', name: 'Ramen Kō', cuisine: 'Izakaya Nocturno', zone: 'Cuauhtémoc', live: false },
    { slug: 'barra-pacifico', name: 'Barra Pacífico', cuisine: 'Aguachile & Tostadas', zone: 'Narvarte', live: false }
  ];

  var state = {
    open: false,
    tab: 'overview', // 'overview' | 'users' | 'groups' | 'restaurants'
    search: '',
    loading: false,
    lastSync: 0,
    users: [],
    groups: [],
    messageCount: 0,
    error: ''
  };

  function esc(v) {
    if (typeof window.escapeHTML === 'function') return window.escapeHTML(v);
    return String(v == null ? '' : v)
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

  function getCurrentProfile() {
    if (window.CrowedAuth && typeof window.CrowedAuth.getActiveProfile === 'function') {
      return window.CrowedAuth.getActiveProfile();
    }
    return null;
  }

  function isOwnerAuthorized(prof) {
    if (!prof || !prof.email) return false;
    return ALLOWED_OWNER_EMAILS.indexOf(String(prof.email).trim().toLowerCase()) !== -1;
  }

  function isOwnerRoute() {
    try {
      var params = new URLSearchParams(window.location.search);
      var v = (params.get('view') || params.get('vista') || '').toLowerCase();
      var h = String(window.location.hash || '').replace('#', '').toLowerCase();
      return v === 'owner' || v === 'crowed-admin' || h === 'owner';
    } catch (_) {
      return false;
    }
  }

  function formatDate(ts) {
    if (!ts) return '—';
    try {
      var d = new Date(ts);
      return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (_) {
      return '—';
    }
  }

  function rtdbGet(path) {
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(null);
    return fetch(base + path + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function fetchAllAdminData() {
    state.loading = true;
    state.error = '';
    render();

    return Promise.all([
      rtdbGet('/crowed_users'),
      rtdbGet('/crowed_groups'),
      rtdbGet('/crowed_group_messages')
    ]).then(function (results) {
      var usersObj = results[0];
      var groupsObj = results[1];
      var msgsObj = results[2];

      var users = [];
      if (usersObj && typeof usersObj === 'object') {
        Object.keys(usersObj).forEach(function (uid) {
          var u = usersObj[uid];
          if (u && typeof u === 'object') users.push(u);
        });
      }
      users.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });

      var groups = [];
      var msgCountsByGroup = {};
      var totalMsgs = 0;
      if (msgsObj && typeof msgsObj === 'object') {
        Object.keys(msgsObj).forEach(function (gid) {
          var gm = msgsObj[gid];
          var c = (gm && typeof gm === 'object') ? Object.keys(gm).length : 0;
          msgCountsByGroup[gid] = c;
          totalMsgs += c;
        });
      }
      if (groupsObj && typeof groupsObj === 'object') {
        Object.keys(groupsObj).forEach(function (gid) {
          var g = groupsObj[gid];
          if (g && typeof g === 'object') {
            g._msgCount = msgCountsByGroup[gid] || 0;
            groups.push(g);
          }
        });
      }
      groups.sort(function (a, b) { return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0); });

      state.users = users;
      state.groups = groups;
      state.messageCount = totalMsgs;
      state.lastSync = Date.now();
      state.loading = false;
      render();
    }).catch(function () {
      state.loading = false;
      state.error = 'No se pudieron leer los datos de Firebase.';
      render();
    });
  }

  function exportUsersCsv() {
    var rows = [['Nombre', 'Username', 'Correo', 'Pasaporte', 'Proveedor', 'Creado']];
    state.users.forEach(function (u) {
      rows.push([
        String(u.displayName || '').replace(/"/g, '""'),
        String(u.username || '').replace(/"/g, '""'),
        String(u.email || '').replace(/"/g, '""'),
        String(u.passportCode || '').replace(/"/g, '""'),
        String(u.authProvider || 'email').replace(/"/g, '""'),
        formatDate(u.createdAt)
      ]);
    });
    var csv = rows.map(function (r) {
      return r.map(function (cell) { return '"' + cell + '"'; }).join(',');
    }).join('\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'crowed-usuarios-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function ensureContainer() {
    var el = document.getElementById('view-crowed-admin');
    if (!el) {
      el = document.createElement('div');
      el.id = 'view-crowed-admin';
      el.className = 'cadm-root hidden';
      document.body.appendChild(el);
    }
    return el;
  }

  function render() {
    var root = ensureContainer();
    if (!state.open) {
      root.classList.add('hidden');
      return;
    }
    root.classList.remove('hidden');

    var prof = getCurrentProfile();
    if (!prof) {
      root.innerHTML =
        '<div class="cadm-lock">' +
          '<div class="cadm-lock-card">' +
            '<span class="cadm-lock-ico">' + CA_SVG.shield + '</span>' +
            '<h2>Panel Owner · Crowed</h2>' +
            '<p>Inicia sesión con tu cuenta de administrador de Crowed para ver usuarios, grupos y métricas en tiempo real.</p>' +
            '<button type="button" class="cadm-btn-primary" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\',{triggerGoogle:true});">Continuar con Google</button>' +
            '<button type="button" class="cadm-btn-ghost" onclick="if(window.CrowedAuth)CrowedAuth.openModal(\'login\');">Iniciar con correo</button>' +
            '<button type="button" class="cadm-btn-link" onclick="CrowedAdmin.close()">Volver a Crowed</button>' +
          '</div>' +
        '</div>';
      return;
    }

    if (!isOwnerAuthorized(prof)) {
      root.innerHTML =
        '<div class="cadm-lock">' +
          '<div class="cadm-lock-card">' +
            '<span class="cadm-lock-ico is-warn">' + CA_SVG.shield + '</span>' +
            '<h2>Acceso restringido</h2>' +
            '<p>La cuenta <strong>' + esc(prof.email || prof.username) + '</strong> no tiene permisos de administrador de Crowed.</p>' +
            '<button type="button" class="cadm-btn-primary" onclick="if(window.CrowedAuth){CrowedAuth.signOut();CrowedAuth.openModal(\'login\',{triggerGoogle:true});}">Cambiar de cuenta</button>' +
            '<button type="button" class="cadm-btn-link" onclick="CrowedAdmin.close()">Volver a Crowed</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var liveRestCount = KNOWN_RESTAURANTS.filter(function (r) { return r.live; }).length;
    var q = String(state.search || '').trim().toLowerCase();
    var filteredUsers = state.users.filter(function (u) {
      if (!q) return true;
      var hay = ((u.displayName || '') + ' ' + (u.username || '') + ' ' + (u.email || '') + ' ' + (u.passportCode || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var tabHtml = '';
    if (state.tab === 'users') {
      tabHtml =
        '<div class="cadm-toolbar">' +
          '<input type="search" class="cadm-search" placeholder="Buscar por nombre, @usuario, correo o CRW..." value="' + esc(state.search) + '" oninput="CrowedAdmin.setSearch(this.value)" />' +
          '<button type="button" class="cadm-btn-ghost is-sm" onclick="CrowedAdmin.exportUsersCsv()">' + CA_SVG.download + '<span>CSV</span></button>' +
        '</div>' +
        '<div class="cadm-table-wrap">' +
          (filteredUsers.length
            ? '<table class="cadm-table"><thead><tr><th>Usuario</th><th>Correo</th><th>Pasaporte</th><th>Método</th><th>Alta</th></tr></thead><tbody>' +
              filteredUsers.map(function (u) {
                return '<tr>' +
                  '<td><strong>' + esc(u.displayName || '—') + '</strong><small>' + esc(u.username || '') + '</small></td>' +
                  '<td>' + esc(u.email || '—') + '</td>' +
                  '<td><code>' + esc(u.passportCode || '—') + '</code></td>' +
                  '<td>' + esc(u.authProvider === 'google' ? 'Google' : 'Correo') + '</td>' +
                  '<td>' + esc(formatDate(u.createdAt)) + '</td>' +
                '</tr>';
              }).join('') +
              '</tbody></table>'
            : '<div class="cadm-empty">Sin usuarios que coincidan todavía.</div>') +
        '</div>';
    } else if (state.tab === 'groups') {
      tabHtml =
        '<div class="cadm-cards-grid">' +
          (state.groups.length
            ? state.groups.map(function (g) {
                var mCount = g.members ? Object.keys(g.members).length : 0;
                return '<div class="cadm-info-card">' +
                  '<div class="cadm-ic-top"><strong>' + esc(g.name || 'Grupo') + '</strong><span>' + mCount + ' miembros · ' + (g._msgCount || 0) + ' msgs</span></div>' +
                  '<p>' + esc(g.lastMessage && g.lastMessage.text ? g.lastMessage.text : 'Sin mensajes aún') + '</p>' +
                  '<small>Actualizado: ' + esc(formatDate(g.updatedAt || g.createdAt)) + '</small>' +
                '</div>';
              }).join('')
            : '<div class="cadm-empty">Aún no se han creado grupos en Crowed.</div>') +
        '</div>';
    } else if (state.tab === 'restaurants') {
      tabHtml =
        '<div class="cadm-cards-grid">' +
          KNOWN_RESTAURANTS.map(function (r) {
            return '<div class="cadm-info-card">' +
              '<div class="cadm-ic-top"><strong>' + esc(r.name) + '</strong><span class="cadm-pill ' + (r.live ? 'is-live' : '') + '">' + (r.live ? 'EN VIVO' : 'PRONTO') + '</span></div>' +
              '<p>' + esc(r.cuisine) + ' · ' + esc(r.zone) + '</p>' +
              (r.live
                ? '<div class="cadm-links-row">' +
                    '<a href="/?tenant=' + esc(r.slug) + '" target="_blank">Menú cliente ' + CA_SVG.ext + '</a>' +
                    '<a href="/?tenant=' + esc(r.slug) + '&view=kitchen" target="_blank">Crowed Dashboard ' + CA_SVG.ext + '</a>' +
                  '</div>'
                : '') +
            '</div>';
          }).join('') +
        '</div>';
    } else {
      tabHtml =
        '<div class="cadm-cards-grid">' +
          '<div class="cadm-info-card">' +
            '<div class="cadm-ic-top"><strong>Accesos rápidos de operación</strong></div>' +
            '<div class="cadm-quick-links">' +
              '<a href="/?tenant=escandon" target="_blank">Escandón · Menú cliente ' + CA_SVG.ext + '</a>' +
              '<a href="/?tenant=escandon&view=kitchen" target="_blank">Escandón · Crowed Dashboard ' + CA_SVG.ext + '</a>' +
              '<a href="https://console.firebase.google.com" target="_blank" rel="noopener">Firebase Console ' + CA_SVG.ext + '</a>' +
              '<a href="https://dashboard.stripe.com" target="_blank" rel="noopener">Stripe Dashboard ' + CA_SVG.ext + '</a>' +
              '<a href="https://dash.cloudflare.com" target="_blank" rel="noopener">Cloudflare Pages ' + CA_SVG.ext + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="cadm-info-card">' +
            '<div class="cadm-ic-top"><strong>Últimos registros</strong><span>' + state.users.length + ' total</span></div>' +
            (state.users.length
              ? state.users.slice(0, 5).map(function (u) {
                  return '<div class="cadm-mini-row"><span><strong>' + esc(u.displayName || '—') + '</strong> (' + esc(u.username || '') + ')</span><small>' + esc(formatDate(u.createdAt)) + '</small></div>';
                }).join('')
              : '<p>Sin usuarios registrados en Firebase todavía.</p>') +
          '</div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="cadm-shell">' +
        '<header class="cadm-head">' +
          '<div class="cadm-brand">' +
            '<img src="assets/crowed-logo.png?v=20261124v46" alt="Crowed" />' +
            '<div><strong>Crowed Owner Panel</strong><span>' + esc(prof.email) + '</span></div>' +
          '</div>' +
          '<div class="cadm-head-actions">' +
            '<button type="button" class="cadm-btn-ghost is-sm" onclick="CrowedAdmin.refresh()"' + (state.loading ? ' disabled' : '') + '>' + CA_SVG.refresh + '<span>' + (state.loading ? 'Cargando...' : 'Actualizar') + '</span></button>' +
            '<button type="button" class="cadm-btn-ghost is-sm" onclick="CrowedAdmin.close()">Volver a la app</button>' +
          '</div>' +
        '</header>' +
        (state.error ? '<div class="cadm-err">' + esc(state.error) + '</div>' : '') +
        '<section class="cadm-kpis">' +
          '<div class="cadm-kpi"><span class="cadm-kpi-ico">' + CA_SVG.users + '</span><div><small>Usuarios</small><strong>' + state.users.length + '</strong></div></div>' +
          '<div class="cadm-kpi"><span class="cadm-kpi-ico">' + CA_SVG.chat + '</span><div><small>Grupos</small><strong>' + state.groups.length + '</strong></div></div>' +
          '<div class="cadm-kpi"><span class="cadm-kpi-ico">' + CA_SVG.chat + '</span><div><small>Mensajes</small><strong>' + state.messageCount + '</strong></div></div>' +
          '<div class="cadm-kpi"><span class="cadm-kpi-ico">' + CA_SVG.store + '</span><div><small>Restaurantes en vivo</small><strong>' + liveRestCount + '</strong></div></div>' +
        '</section>' +
        '<nav class="cadm-tabs">' +
          '<button type="button" class="' + (state.tab === 'overview' ? 'active' : '') + '" onclick="CrowedAdmin.setTab(\'overview\')">Resumen</button>' +
          '<button type="button" class="' + (state.tab === 'users' ? 'active' : '') + '" onclick="CrowedAdmin.setTab(\'users\')">Usuarios (' + state.users.length + ')</button>' +
          '<button type="button" class="' + (state.tab === 'groups' ? 'active' : '') + '" onclick="CrowedAdmin.setTab(\'groups\')">Grupos (' + state.groups.length + ')</button>' +
          '<button type="button" class="' + (state.tab === 'restaurants' ? 'active' : '') + '" onclick="CrowedAdmin.setTab(\'restaurants\')">Restaurantes</button>' +
        '</nav>' +
        '<main class="cadm-body">' + tabHtml + '</main>' +
      '</div>';
  }

  function open() {
    state.open = true;
    document.body.classList.add('crowed-admin-open');
    render();
    var prof = getCurrentProfile();
    if (isOwnerAuthorized(prof)) {
      fetchAllAdminData();
    }
  }

  function close() {
    state.open = false;
    document.body.classList.remove('crowed-admin-open');
    render();
    if (isOwnerRoute()) {
      window.location.href = '/';
    }
  }

  function setTab(tab) {
    state.tab = ['overview', 'users', 'groups', 'restaurants'].indexOf(tab) !== -1 ? tab : 'overview';
    render();
  }

  function setSearch(val) {
    state.search = val || '';
    render();
    var inp = document.querySelector('.cadm-search');
    if (inp) {
      inp.focus();
      try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (_) {}
    }
  }

  function boot() {
    if (isOwnerRoute()) {
      open();
    }
    window.addEventListener('crowed:auth-changed', function () {
      if (state.open) {
        var prof = getCurrentProfile();
        if (isOwnerAuthorized(prof)) {
          fetchAllAdminData();
        } else {
          render();
        }
      }
    });
  }

  window.CrowedAdmin = {
    open: open,
    close: close,
    refresh: fetchAllAdminData,
    setTab: setTab,
    setSearch: setSearch,
    exportUsersCsv: exportUsersCsv
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
