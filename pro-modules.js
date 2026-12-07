/* ═══════════════════════════════════════════════════════════════════════
   CROWED / PINCH PRO MODULES JS ($0 OPERACIÓN COMPLETA · FASES 1-4)
   - Modo Invitado limpio, Tiempos de servicio, SPEI, Grupos flexibles
   - Reservas con Pre-orden, Croquis con parpadeo, Mesero Móvil, Estaciones KDS
   - Escandallos, XML CFDI, Mermas & Físico, PIN Supervisor 9999 & Arqueo/P&L
   ═══════════════════════════════════════════════════════════════════════ */

const SUPERVISOR_PIN_CODE = '9999';
const DELIVERY_DRIVERS_LIST = ['Sin asignar', 'Repartidor 1 (Carlos)', 'Repartidor 2 (Luis)', 'App / Externo'];

const DEFAULT_INGREDIENT_COSTS = {
  esc_bistec: 0.24,
  esc_longaniza: 0.19,
  esc_carne_enchilada: 0.22,
  esc_salchicha: 7.5,
  esc_tocino: 0.28,
  esc_tortilla_maiz: 1.1,
  esc_tortilla_harina: 2.8,
  esc_pan_hotdog: 5.2,
  esc_queso: 0.21,
  esc_pimiento_cebolla: 0.08,
  esc_verdura_tacos: 0.1,
  esc_condimentos_hd: 0.12,
};

const RESERVATION_PREORDER_ITEMS = [
  { id: 'taco_bistec',      name: 'Taco de bistec',         price: 28 },
  { id: 'taco_bistec_queso',name: 'Taco de bistec con queso',price: 36 },
  { id: 'gringa_bistec',    name: 'Gringa de bistec',       price: 60 },
  { id: 'alambre_bistec',   name: 'Alambre de bistec',      price: 165 },
  { id: 'hotdog_tocino',    name: 'Hot dog con tocino',     price: 45 },
];

const DISH_DEFAULT_RECIPE_MAP = {
  tacos:    ['esc_bistec', 'esc_tortilla_maiz', 'esc_verdura_tacos'],
  gringas:  ['esc_bistec', 'esc_tortilla_harina', 'esc_queso'],
  alambres: ['esc_bistec', 'esc_pimiento_cebolla', 'esc_queso', 'esc_tortilla_maiz'],
  hot_dogs: ['esc_pan_hotdog', 'esc_salchicha', 'esc_condimentos_hd'],
};

let proDetailCourse        = 'all';
let proOrderTableGroupMode = 'separate';
let proSplitHostAmount     = 0;
let proSplitRestPeople     = 2;
let kdsStationFilter       = 'all';

let proFloorTables         = [];
let proReservations        = [];
let proSecurityAuditLog    = [];
let proWasteLog            = [];
let proPettyCashMoves      = [];
let proShiftOpeningCash    = 1500;
let proSelectedFloorTableId = null;
let proFloorEditMode       = false;
let proReservationDraft    = {
  step: 1,
  maxVisitedStep: 1,
  stepDir: 1,
  date: '',
  time: '19:30',
  zone: 'Terraza',
  seats: 4,
  preorderMode: 'none',
  preorderSearch: '',
  preorder: {},
  lastConfirmed: null
};

let waiterCourse           = 'all';
let waiterDraftItems       = [];
let activeMultiPayTable    = '';
let activeMultiPayOrderIds = [];
let activeMultiPaySubtotal = 0;
let activeMultiPayDiscount = 0;
let pendingSupervisorCb    = null;
let parsedXmlRowsCache     = [];

function proLoadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(storageKey(key));
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function proSaveJSON(key, val) {
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(val));
  } catch (e) {}
}

function initProState() {
  const savedTables = proLoadJSON('pro-floor-tables-v1', null);
  if (Array.isArray(savedTables) && savedTables.length > 0) {
    proFloorTables = savedTables;
  } else {
    proFloorTables = [
      { id: 't1', name: 'Mesa 1',    zone: 'Salón Principal', seats: 4, x: 24,  y: 26,  shape: 'square' },
      { id: 't2', name: 'Mesa 2',    zone: 'Salón Principal', seats: 4, x: 162, y: 26,  shape: 'square' },
      { id: 't3', name: 'Mesa 3',    zone: 'Salón Principal', seats: 6, x: 24,  y: 136, shape: 'square' },
      { id: 't4', name: 'Mesa 4',    zone: 'Salón Principal', seats: 4, x: 162, y: 136, shape: 'square' },
      { id: 't5', name: 'Mesa 5',    zone: 'Ventana',         seats: 2, x: 300, y: 26,  shape: 'round' },
      { id: 't6', name: 'Mesa 6',    zone: 'Ventana',         seats: 2, x: 300, y: 136, shape: 'round' },
      { id: 't7', name: 'Terraza 1', zone: 'Terraza',         seats: 4, x: 438, y: 26,  shape: 'round' },
      { id: 't8', name: 'Terraza 2', zone: 'Terraza',         seats: 6, x: 438, y: 136, shape: 'round' },
      { id: 'tb', name: 'Mostrador', zone: 'Barra',           seats: 4, x: 24,  y: 262, shape: 'square' },
      { id: 't9', name: 'Barra 1',   zone: 'Barra',           seats: 2, x: 162, y: 262, shape: 'round' },
    ];
    proSaveJSON('pro-floor-tables-v1', proFloorTables);
  }

  proReservations     = proLoadJSON('pro-reservations-v1', []);
  proSecurityAuditLog = proLoadJSON('pro-audit-log-v1', []);
  proWasteLog         = proLoadJSON('pro-waste-log-v1', []);
  proPettyCashMoves   = proLoadJSON('pro-petty-cash-v1', []);
  proShiftOpeningCash = Number(proLoadJSON('pro-opening-cash-v1', 1500)) || 1500;
}

function logSecurityAudit(action, detail, actor = 'Supervisor (PIN)') {
  proSecurityAuditLog.unshift({
    id: 'aud_' + Date.now() + Math.floor(Math.random() * 99),
    ts: Date.now(),
    action,
    detail,
    actor,
  });
  if (proSecurityAuditLog.length > 60) proSecurityAuditLog.length = 60;
  proSaveJSON('pro-audit-log-v1', proSecurityAuditLog);
}

// ═══════════════════════════════════════════════════════════════════════
// FASE 1: TIEMPOS DE SERVICIO + MODOS DE GRUPO + SPEI + RESERVACIONES
// ═══════════════════════════════════════════════════════════════════════
function selectDishDetailCourse(course) {
  proDetailCourse = ['all', 'course_1', 'course_2'].includes(course) ? course : 'all';
  document.querySelectorAll('#dd-course-chips .dd-course-chip').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.course === proDetailCourse);
  });
}

function getCourseBadgeLabel(course) {
  if (course === 'course_1') return '1er Tiempo';
  if (course === 'course_2') return '2do Tiempo';
  return '';
}

function selectOrderTableGroupMode(mode) {
  proOrderTableGroupMode = ['separate', 'family', 'flexible'].includes(mode) ? mode : 'separate';
  document.querySelectorAll('#order-group-mode-chips .table-chip').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.gmode === proOrderTableGroupMode);
  });
}

function toggleSpeiPaymentBox() {
  const box = document.getElementById('spei-details-box');
  if (!box) return;
  box.classList.toggle('hidden');
  const refEl = document.getElementById('spei-ref-code');
  if (refEl && activePaymentSession) {
    const numCode = String(Date.now()).slice(-4);
    refEl.textContent = `CRW-${numCode}`;
  }
}

function copySpeiClabe() {
  const clabe = '646180157042891042';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(clabe).catch(() => {});
  }
  showToast('CLABE SPEI copiada');
}

function copySpeiReference() {
  const ref = (document.getElementById('spei-ref-code')?.textContent || 'CRW-100').trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ref).catch(() => {});
  }
  showToast(`Referencia ${ref} copiada`);
}

function submitSpeiTransferPayment() {
  if (!activePaymentSession) return;
  const sender = (document.getElementById('spei-sender-input')?.value || '').trim();
  const refCode = (document.getElementById('spei-ref-code')?.textContent || 'CRW-SPEI').trim();
  if (!sender) {
    showToast('Escribe tu nombre o clave de rastreo SPEI');
    const inp = document.getElementById('spei-sender-input');
    if (inp) inp.focus();
    return;
  }

  const session = activePaymentSession;
  activePaymentSession = null;
  closePaymentModal();

  if (session.mode === 'prepay_reservation' && session.reservationDraft) {
    saveConfirmedReservation({
      ...session.reservationDraft,
      preorderPaid: false,
      paymentStatus: 'spei_pending',
      speiRef: refCode,
      speiSender: sender,
    });
    showToast('Reservación enviada · SPEI en verificación');
    return;
  }

  if (session.mode === 'prepay_order' && session.draftOrder) {
    const speiOrder = {
      ...session.draftOrder,
      paid: false,
      paymentStatus: 'spei_pending',
      paymentMethod: 'spei',
      paymentLabel: `SPEI (${refCode})`,
      speiRef: refCode,
      speiSender: sender,
      tipAmount: session.tipAmount,
      paidTotal: session.grandTotal,
      total: session.grandTotal,
    };
    dispatchConfirmedOrderToKitchen(speiOrder);
    showCustomPushBanner({
      ledClass: 'led-pending',
      kicker: `SPEI EN VERIFICACIÓN · ${refCode}`,
      message: 'Tu orden será procesada en cocina en cuanto validemos el depósito.',
    });
    return;
  }

  const targetIds = Array.isArray(session.orderIds) ? session.orderIds : [];
  const payerHandle = session.paidByGuest || session.guestName || currentGuestName || '';
  const coveredList = Array.isArray(session.coveredGuests) ? session.coveredGuests : null;
  orders.forEach(o => {
    if (targetIds.includes(o.id)) {
      o.paid = false;
      o.paymentStatus = 'spei_pending';
      o.paymentMethod = 'spei';
      o.paymentLabel = `SPEI (${refCode})`;
      o.speiRef = refCode;
      o.speiSender = sender;
      o.tipAmount = session.tipAmount;
      o.paidTotal = session.grandTotal;
      if (payerHandle) o.paidByGuest = payerHandle;
      if (coveredList) o.coveredGuests = coveredList;
    }
  });
  persistOrders();
  renderClientTracker();
  renderKDS();
  if (kdsSubView === 'floor') renderFloorPlanSection();
  showToast(`Transferencia ${refCode} enviada a validación de caja`);
}

function verifySpeiOrderPayment(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  order.paid = true;
  order.paidAt = Date.now();
  order.paymentStatus = 'verified';
  logSecurityAudit('Validación SPEI', `Depósito confirmado ${order.speiRef || ''} en Orden #${String(order.num).padStart(3, '0')} ($${order.total})`);
  persistOrders();
  if (typeof publishCloudSync === 'function') {
    publishCloudSync('ORDER_PAYMENT', {
      orderIds: [order.id],
      paymentMethod: 'spei',
      paymentLabel: order.paymentLabel || `SPEI Verificado (${order.speiRef || ''})`,
      paymentRef: order.speiRef || '',
      paidAt: order.paidAt,
      tipAmount: order.tipAmount || 0,
      amountPaid: order.total || 0,
      table: order.table,
      guestName: order.guestName || '',
      scope: 'spei_verify',
    });
  }
  renderKDS();
  renderClientTracker();
  renderDailySales();
  if (kdsSubView === 'floor') renderFloorPlanSection();
  showKDSToast(`✓ Depósito SPEI confirmado · Orden #${String(order.num).padStart(3, '0')}`);
}

// ─── Grupos flexibles y familiar en Split Calculator ───
function setSplitHostSharePct(pct) {
  const data = computeTrackerSplitCalcData();
  if (!data) return;
  proSplitHostAmount = Math.round((data.tableGrandTotal * (pct / 100)) * 100) / 100;
  const inp = document.getElementById('tsc-host-amount');
  if (inp) inp.value = String(proSplitHostAmount);
  renderTrackerSplitCalculator();
}

function onSplitHostAmountInput(val) {
  proSplitHostAmount = Math.max(0, parseFloat(val) || 0);
  renderTrackerSplitCalculator();
}

function adjustSplitRestPeople(delta) {
  proSplitRestPeople = Math.max(1, Math.min(20, proSplitRestPeople + delta));
  renderTrackerSplitCalculator();
}

// ─── Reservaciones de Mesa con Pre-orden y Puntualidad ───
const RESERVATION_LATE_POLICIES = {
  reheat: {
    key: 'reheat',
    label: 'Recalentado sin costo',
    clientNotice: 'Si llegas después de la hora acordada, cocina recalienta tus platillos sin costo adicional.'
  },
  strict: {
    key: 'strict',
    label: 'Puntual bajo responsabilidad del cliente',
    clientNotice: 'Cocina prepara puntual para la hora elegida; si llegas tarde y la comida se enfría, queda bajo tu responsabilidad.'
  },
  remake_fee: {
    key: 'remake_fee',
    label: 'Recalentado gratis o re-preparación (50%)',
    clientNotice: 'Si llegas tarde puedes elegir recalentar sin costo o volver a preparar tu orden con 50% de cargo.'
  }
};

function getRestaurantReservationLatePolicy() {
  try {
    if (typeof tableSessions !== 'undefined' && tableSessions && tableSessions.__restaurant_config && tableSessions.__restaurant_config.reservationLatePolicy) {
      const k = tableSessions.__restaurant_config.reservationLatePolicy;
      if (RESERVATION_LATE_POLICIES[k]) return k;
    }
    const saved = localStorage.getItem(typeof storageKey === 'function' ? storageKey('res-late-policy') : 'escandon-res-late-policy');
    if (saved && RESERVATION_LATE_POLICIES[saved]) return saved;
  } catch (e) {}
  return 'reheat';
}

function setRestaurantReservationLatePolicy(policyKey) {
  const validKey = RESERVATION_LATE_POLICIES[policyKey] ? policyKey : 'reheat';
  try {
    localStorage.setItem(typeof storageKey === 'function' ? storageKey('res-late-policy') : 'escandon-res-late-policy', validKey);
  } catch (e) {}
  if (typeof tableSessions === 'undefined' || !tableSessions || typeof tableSessions !== 'object') {
    window.tableSessions = {};
  }
  const prevCfg = (tableSessions.__restaurant_config && typeof tableSessions.__restaurant_config === 'object')
    ? tableSessions.__restaurant_config
    : {};
  tableSessions.__restaurant_config = {
    ...prevCfg,
    reservationLatePolicy: validKey,
    updatedAt: Date.now()
  };
  if (typeof persistOrders === 'function') persistOrders();
  if (typeof publishCloudSync === 'function') {
    publishCloudSync('TABLE_SESSION_UPDATE', { tableKey: '__restaurant_config', session: tableSessions.__restaurant_config });
  }
  const sel = document.getElementById('kds-res-policy-select');
  if (sel && sel.value !== validKey) sel.value = validKey;
  updateReservationPunctualityBox();
  if (typeof showToast === 'function') {
    showToast(`Política de reservación: ${RESERVATION_LATE_POLICIES[validKey].label}`);
  }
}

function getAllReservationCatalogItems() {
  const menuList = (typeof PINCH_MENU_ITEMS !== 'undefined' && Array.isArray(PINCH_MENU_ITEMS) && PINCH_MENU_ITEMS.length > 0)
    ? PINCH_MENU_ITEMS
    : [];
  const fallbackList = (typeof RESERVATION_PREORDER_ITEMS !== 'undefined' && Array.isArray(RESERVATION_PREORDER_ITEMS))
    ? RESERVATION_PREORDER_ITEMS
    : [];
  const seen = new Set();
  const combined = [];
  menuList.concat(fallbackList).forEach(it => {
    if (!it || !it.id || seen.has(it.id)) return;
    seen.add(it.id);
    combined.push(it);
  });
  return combined;
}

function getPreorderCatalogForMode(mode) {
  const all = getAllReservationCatalogItems();
  if (mode === 'drinks_center') {
    const shareableIds = new Set(['alambre_bistec', 'alambre_longaniza', 'alambre_carne_enchilada', 'gringa_bistec', 'gringa_longaniza', 'hotdog_tocino', 'taco_bistec_queso']);
    const subset = all.filter(it => it.category === 'alambres' || it.category === 'gringas' || shareableIds.has(it.id));
    return subset.length > 0 ? subset : all;
  }
  return all;
}

function formatEarlyTimeExample(timeStr) {
  const parts = String(timeStr || '19:30').split(':');
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (isNaN(h) || isNaN(m)) return 'antes de la hora';
  let totalMin = (h * 60 + m - 30);
  if (totalMin < 0) totalMin += 1440;
  const eh = String(Math.floor(totalMin / 60)).padStart(2, '0');
  const em = String(totalMin % 60).padStart(2, '0');
  return `${eh}:${em}`;
}

function updateReservationPunctualityBox() {
  const timeEl = document.getElementById('res-punc-time');
  const descEl = document.getElementById('res-punc-desc');
  const polEl  = document.getElementById('res-punc-policy');
  const t = proReservationDraft.time || '19:30';
  const earlyT = formatEarlyTimeExample(t);
  const pol = RESERVATION_LATE_POLICIES[getRestaurantReservationLatePolicy()] || RESERVATION_LATE_POLICIES.reheat;

  if (timeEl) timeEl.textContent = t;
  if (descEl) {
    descEl.textContent = proReservationDraft.preorderMode === 'drinks_center'
      ? `Tus bebidas y centro de mesa estarán servidos puntualmente a las ${t}. Si llegas antes (ej. ${earlyT}), podrás esperar tu mesa lista a la hora reservada.`
      : `Tu comida estará lista puntualmente a las ${t}. Si llegas antes (ej. ${earlyT}), tendrás que esperar hasta las ${t} para recibir tus platillos recién hechos.`;
  }
  if (polEl) {
    polEl.textContent = `Política del restaurante: ${pol.clientNotice}`;
  }
}

const RW_MONTHS_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const RW_WEEKDAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const RW_HOURS = ['12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'];
const RW_MINS  = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
const RW_WHEEL_ITEM_H = 44;

let rwRouletteInitialized = false;
let rwRouletteProgrammatic = false;
const rwWheelTimers = { hour: null, min: null };

function updateRouletteDrum3D(drumEl) {
  if (!drumEl) return;
  const centerIdx = drumEl.scrollTop / RW_WHEEL_ITEM_H;
  const items = drumEl.querySelectorAll('.rw-wheel-item');
  items.forEach((item, i) => {
    const dist = i - centerIdx;
    const absD = Math.min(3, Math.abs(dist));
    const rotX = (-dist * 24).toFixed(1);
    const sc   = (1 - absD * 0.13).toFixed(3);
    const op   = Math.max(0.2, 1 - absD * 0.33).toFixed(2);
    item.style.transform = `perspective(340px) rotateX(${rotX}deg) scale(${sc})`;
    item.style.opacity = op;
    item.classList.toggle('is-center', absD < 0.45);
  });
}

function triggerRouletteSettlePop(drumEl, idx) {
  if (drumEl) {
    const targetItem = drumEl.querySelector(`.rw-wheel-item[data-idx="${idx}"] .rw-wi-label`);
    if (targetItem) {
      targetItem.classList.remove('is-pop-settled');
      void targetItem.offsetWidth;
      targetItem.classList.add('is-pop-settled');
    }
  }
  const lens = document.getElementById('rw-roulette-lens');
  if (lens) {
    lens.classList.remove('is-lens-pop');
    void lens.offsetWidth;
    lens.classList.add('is-lens-pop');
  }
  const bigTime = document.getElementById('rw-time-big-display');
  if (bigTime) {
    bigTime.classList.remove('is-popping');
    void bigTime.offsetWidth;
    bigTime.classList.add('is-popping');
  }
}

function applySettledRouletteTime(settledKind, snappedIdx) {
  const hourEl = document.getElementById('rw-wheel-hour');
  const minEl  = document.getElementById('rw-wheel-min');
  if (!hourEl || !minEl) return;

  const hIdx = Math.max(0, Math.min(RW_HOURS.length - 1, Math.round(hourEl.scrollTop / RW_WHEEL_ITEM_H)));
  const mIdx = Math.max(0, Math.min(RW_MINS.length - 1, Math.round(minEl.scrollTop / RW_WHEEL_ITEM_H)));
  const nextTime = `${RW_HOURS[hIdx]}:${RW_MINS[mIdx]}`;

  proReservationDraft.time = nextTime;
  const hiddenInp = document.getElementById('res-custom-time-input');
  const bigTime = document.getElementById('rw-time-big-display');
  if (hiddenInp) hiddenInp.value = nextTime;
  if (bigTime) bigTime.textContent = nextTime;

  document.querySelectorAll('#res-time-chips .rw-slot-pill, #res-time-chips .table-chip').forEach(b => {
    const val = b.getAttribute('data-time') || (b.textContent || '').trim();
    b.classList.toggle('selected', val === nextTime);
  });

  triggerRouletteSettlePop(settledKind === 'hour' ? hourEl : minEl, snappedIdx);
  updateReservationPunctualityBox();
  renderReservationSummaryStrip();
}

function scrollRouletteWheelTo(kind, idx, animate) {
  const drumEl = document.getElementById(kind === 'hour' ? 'rw-wheel-hour' : 'rw-wheel-min');
  const list = kind === 'hour' ? RW_HOURS : RW_MINS;
  if (!drumEl) return;
  const clamped = Math.max(0, Math.min(list.length - 1, Number(idx) || 0));
  const targetTop = clamped * RW_WHEEL_ITEM_H;

  if (!animate) {
    rwRouletteProgrammatic = true;
    drumEl.scrollTop = targetTop;
    updateRouletteDrum3D(drumEl);
    setTimeout(() => { rwRouletteProgrammatic = false; }, 60);
    return;
  }

  drumEl.scrollTo({ top: targetTop, behavior: 'smooth' });
}

function bindRouletteDrumEvents(drumEl, kind, list) {
  if (!drumEl || drumEl.dataset.bound === '1') return;
  drumEl.dataset.bound = '1';

  drumEl.addEventListener('scroll', () => {
    requestAnimationFrame(() => updateRouletteDrum3D(drumEl));
    if (rwRouletteProgrammatic) return;
    if (rwWheelTimers[kind]) clearTimeout(rwWheelTimers[kind]);
    rwWheelTimers[kind] = setTimeout(() => {
      if (drumEl.classList.contains('is-dragging')) return;
      const nearest = Math.max(0, Math.min(list.length - 1, Math.round(drumEl.scrollTop / RW_WHEEL_ITEM_H)));
      const alignedTop = nearest * RW_WHEEL_ITEM_H;
      if (Math.abs(drumEl.scrollTop - alignedTop) > 1.5) {
        drumEl.scrollTo({ top: alignedTop, behavior: 'smooth' });
      }
      applySettledRouletteTime(kind, nearest);
    }, 115);
  }, { passive: true });

  // Desktop mouse click-and-drag support alongside native touch swipe & wheel
  let dragging = false;
  let moved = false;
  let startY = 0;
  let startScroll = 0;

  drumEl.addEventListener('mousedown', e => {
    dragging = true;
    moved = false;
    startY = e.clientY;
    startScroll = drumEl.scrollTop;
  });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (Math.abs(dy) > 3) {
      moved = true;
      drumEl.classList.add('is-dragging');
    }
    if (moved) {
      e.preventDefault();
      drumEl.scrollTop = startScroll - dy;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    drumEl.classList.remove('is-dragging');
    if (moved) {
      const nearest = Math.max(0, Math.min(list.length - 1, Math.round(drumEl.scrollTop / RW_WHEEL_ITEM_H)));
      drumEl.scrollTo({ top: nearest * RW_WHEEL_ITEM_H, behavior: 'smooth' });
      if (rwWheelTimers[kind]) clearTimeout(rwWheelTimers[kind]);
      rwWheelTimers[kind] = setTimeout(() => {
        applySettledRouletteTime(kind, nearest);
      }, 130);
    }
  });
}

function initReservationTimeRoulette() {
  const hourEl = document.getElementById('rw-wheel-hour');
  const minEl  = document.getElementById('rw-wheel-min');
  if (!hourEl || !minEl) return;

  if (!rwRouletteInitialized || hourEl.children.length === 0) {
    hourEl.innerHTML = '<div class="rw-wheel-pad"></div>' + RW_HOURS.map((h, i) => (
      `<button type="button" class="rw-wheel-item" data-idx="${i}" data-val="${h}" onclick="scrollRouletteWheelTo('hour', ${i}, true)"><span class="rw-wi-label">${h}</span></button>`
    )).join('') + '<div class="rw-wheel-pad"></div>';

    minEl.innerHTML = '<div class="rw-wheel-pad"></div>' + RW_MINS.map((m, i) => (
      `<button type="button" class="rw-wheel-item" data-idx="${i}" data-val="${m}" onclick="scrollRouletteWheelTo('min', ${i}, true)"><span class="rw-wi-label">${m}</span></button>`
    )).join('') + '<div class="rw-wheel-pad"></div>';

    bindRouletteDrumEvents(hourEl, 'hour', RW_HOURS);
    bindRouletteDrumEvents(minEl, 'min', RW_MINS);
    rwRouletteInitialized = true;
  }
}

function syncRouletteToTime(timeStr, animate) {
  initReservationTimeRoulette();
  const parts = String(timeStr || '19:30').split(':');
  const rawH = String(parts[0] || '19').padStart(2, '0');
  const rawMNum = parseInt(parts[1] || '30', 10);
  const roundedM = String(Math.min(55, Math.max(0, Math.round((isNaN(rawMNum) ? 30 : rawMNum) / 5) * 5))).padStart(2, '0');

  let hIdx = RW_HOURS.indexOf(rawH);
  if (hIdx === -1) hIdx = RW_HOURS.indexOf('19');
  let mIdx = RW_MINS.indexOf(roundedM);
  if (mIdx === -1) mIdx = RW_MINS.indexOf('30');

  scrollRouletteWheelTo('hour', hIdx, animate);
  scrollRouletteWheelTo('min', mIdx, animate);

  if (animate) {
    if (rwWheelTimers.hour) clearTimeout(rwWheelTimers.hour);
    rwWheelTimers.hour = setTimeout(() => {
      const mEl = document.getElementById('rw-wheel-min');
      triggerRouletteSettlePop(mEl, mIdx);
    }, 240);
  }
}

function formatReservationDateShort(isoStr) {
  const raw = String(isoStr || '').trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) return raw || 'Hoy';
  const y = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const d = parseInt(m[3], 10);
  const dt = new Date(y, mo - 1, d);
  const todayIso = typeof offsetDaysISO === 'function' ? offsetDaysISO(0) : '';
  const tomorrowIso = typeof offsetDaysISO === 'function' ? offsetDaysISO(1) : '';
  const monthLabel = RW_MONTHS_ES[mo - 1] || '';
  if (raw === todayIso) return `Hoy, ${d} ${monthLabel}`;
  if (raw === tomorrowIso) return `Mañana, ${d} ${monthLabel}`;
  return `${RW_WEEKDAYS_ES[dt.getDay()]} ${d} ${monthLabel}`;
}

function renderReservationQuickDates() {
  const container = document.getElementById('rw-quick-dates');
  if (!container || typeof offsetDaysISO !== 'function') return;
  const activeIso = proReservationDraft.date || offsetDaysISO(0);
  const cards = [];
  for (let i = 0; i < 5; i++) {
    const iso = offsetDaysISO(i);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    const y = m ? parseInt(m[1], 10) : 2026;
    const mo = m ? parseInt(m[2], 10) : 1;
    const d = m ? parseInt(m[3], 10) : 1;
    const dt = new Date(y, mo - 1, d);
    const dayTag = i === 0 ? 'Hoy' : (i === 1 ? 'Mañana' : RW_WEEKDAYS_ES[dt.getDay()]);
    const monTag = RW_MONTHS_ES[mo - 1] || '';
    cards.push(`
      <button type="button" class="rw-date-card${iso === activeIso ? ' active' : ''}" data-date="${iso}" onclick="selectReservationQuickDate('${iso}')">
        <span class="rw-dc-day">${dayTag}</span>
        <strong class="rw-dc-num">${d}</strong>
        <span class="rw-dc-mon">${monTag}</span>
      </button>
    `);
  }
  container.innerHTML = cards.join('');
}

function selectReservationQuickDate(iso) {
  if (!iso) return;
  proReservationDraft.date = iso;
  const dInp = document.getElementById('res-date-input');
  if (dInp) dInp.value = iso;
  renderReservationQuickDates();
  renderReservationSummaryStrip();
}

function onReservationDateChange(iso) {
  const clean = String(iso || '').trim();
  if (!clean) return;
  proReservationDraft.date = clean;
  renderReservationQuickDates();
  renderReservationSummaryStrip();
}

const RW_STAGE_CX = 130;
const RW_STAGE_CY = 68;
const RW_MAX_SEATS = 16;

function computeReservationTableLayout(n) {
  const count = Math.max(1, Math.min(RW_MAX_SEATS, Number(n) || 4));
  let tableW = 58;
  let tableH = 58;
  let tableRadius = 29;
  let caption = 'Mesa estándar';
  let dotScale = 1;

  if (count <= 2) {
    tableW = 54;
    tableH = 54;
    tableRadius = 27;
    caption = 'Mesa íntima';
  } else if (count <= 4) {
    tableW = 58;
    tableH = 58;
    tableRadius = 29;
    caption = 'Mesa estándar';
  } else if (count === 5) {
    tableW = 94;
    tableH = 46;
    tableRadius = 23;
    caption = 'Mesa estándar';
  } else if (count <= 9) {
    tableW = 92 + (count - 5) * 16;
    tableH = 46;
    tableRadius = 17;
    caption = 'Mesa grupal';
    dotScale = 0.96;
  } else {
    tableW = Math.min(194, 156 + (count - 9) * 6);
    tableH = 46;
    tableRadius = 14;
    caption = 'Mesa imperial';
    dotScale = 0.88;
  }

  const rawPts = [];
  if (count === 1) {
    rawPts.push({ x: RW_STAGE_CX, y: 23, outDeg: -90 });
  } else if (count === 2) {
    rawPts.push({ x: 85, y: RW_STAGE_CY, outDeg: 180 });
    rawPts.push({ x: 175, y: RW_STAGE_CY, outDeg: 0 });
  } else if (count === 3) {
    [-90, 30, 150].forEach(deg => {
      const rad = deg * Math.PI / 180;
      rawPts.push({
        x: RW_STAGE_CX + Math.cos(rad) * 45,
        y: RW_STAGE_CY + Math.sin(rad) * 45,
        outDeg: deg
      });
    });
  } else if (count === 4) {
    [-90, 0, 90, 180].forEach(deg => {
      const rad = deg * Math.PI / 180;
      rawPts.push({
        x: RW_STAGE_CX + Math.cos(rad) * 46,
        y: RW_STAGE_CY + Math.sin(rad) * 46,
        outDeg: deg
      });
    });
  } else if (count === 5) {
    rawPts.push({ x: RW_STAGE_CX - 22, y: 29, outDeg: -90 });
    rawPts.push({ x: RW_STAGE_CX + 22, y: 29, outDeg: -90 });
    rawPts.push({ x: RW_STAGE_CX + tableW / 2 + 16, y: RW_STAGE_CY, outDeg: 0 });
    rawPts.push({ x: RW_STAGE_CX + 22, y: 107, outDeg: 90 });
    rawPts.push({ x: RW_STAGE_CX - 22, y: 107, outDeg: 90 });
  } else {
    const topCount = Math.ceil((count - 2) / 2);
    const botCount = Math.floor((count - 2) / 2);
    const leftX = RW_STAGE_CX - tableW / 2 + 14;
    const rightX = RW_STAGE_CX + tableW / 2 - 14;

    for (let i = 0; i < topCount; i++) {
      const x = topCount === 1 ? RW_STAGE_CX : leftX + (i / (topCount - 1)) * (rightX - leftX);
      rawPts.push({ x, y: 29, outDeg: -90 });
    }
    rawPts.push({ x: RW_STAGE_CX + tableW / 2 + 16, y: RW_STAGE_CY, outDeg: 0 });
    for (let i = 0; i < botCount; i++) {
      const x = botCount === 1 ? RW_STAGE_CX : leftX + (i / (botCount - 1)) * (rightX - leftX);
      rawPts.push({ x, y: 107, outDeg: 90 });
    }
    rawPts.push({ x: RW_STAGE_CX - tableW / 2 - 16, y: RW_STAGE_CY, outDeg: 180 });
  }

  rawPts.sort((a, b) => {
    const angA = ((Math.atan2(a.y - RW_STAGE_CY, a.x - RW_STAGE_CX) * 180 / Math.PI) + 450) % 360;
    const angB = ((Math.atan2(b.y - RW_STAGE_CY, b.x - RW_STAGE_CX) * 180 / Math.PI) + 450) % 360;
    return angA - angB;
  });

  return { tableW, tableH, tableRadius, caption, dotScale, seats: rawPts };
}

function ensureSeatDiagramDOM(host) {
  if (!host) return null;
  let canvas = document.getElementById('rw-table-canvas');
  if (canvas && host.contains(canvas)) return canvas;

  const nodesHtml = [];
  for (let i = 0; i < RW_MAX_SEATS; i++) {
    nodesHtml.push(
      `<div class="rw-seat-node" data-seat-idx="${i}"><span class="rw-seat-halo"></span><span class="rw-seat-dot"><span class="rw-seat-arc"></span></span></div>`
    );
  }

  host.innerHTML = `
    <div class="rw-table-stage" id="rw-table-canvas" data-prev-seats="0" data-prev-caption="">
      <div class="rw-table-ripple" id="rw-table-ripple"></div>
      <div class="rw-morph-table" id="rw-morph-table">
        <div class="rw-table-inner-ring"></div>
        <svg class="rw-table-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5"/>
          <circle cx="12" cy="12" r="8" stroke-dasharray="2 3"/>
        </svg>
      </div>
      ${nodesHtml.join('')}
    </div>
    <div class="rw-seat-caption-wrap">
      <span class="rw-seat-caption" id="rw-seat-caption-text">Mesa estándar · 4 lugares</span>
    </div>
  `;
  return document.getElementById('rw-table-canvas');
}

function renderReservationSeatDiagram(opts) {
  const host = document.getElementById('rw-seat-diagram');
  if (!host) return;
  const canvas = ensureSeatDiagramDOM(host);
  if (!canvas) return;

  const n = Math.max(1, Math.min(RW_MAX_SEATS, Number(proReservationDraft.seats) || 4));
  const prevN = Number(canvas.dataset.prevSeats || 0);
  const prevCaption = canvas.dataset.prevCaption || '';
  const isEntrance = Boolean(opts && opts.entrance) || prevN === 0;
  const layout = computeReservationTableLayout(n);

  const tableEl = document.getElementById('rw-morph-table');
  const rippleEl = document.getElementById('rw-table-ripple');
  if (tableEl) {
    tableEl.style.width = `${layout.tableW}px`;
    tableEl.style.height = `${layout.tableH}px`;
    tableEl.style.borderRadius = `${layout.tableRadius}px`;
    tableEl.classList.remove('is-table-bump', 'is-table-entrance');
    void tableEl.offsetWidth;
    if (isEntrance) {
      tableEl.classList.add('is-table-entrance');
    } else if (prevN !== n) {
      tableEl.classList.add('is-table-bump');
    }
  }

  if (rippleEl && !isEntrance && prevN !== n) {
    rippleEl.style.width = `${layout.tableW + 18}px`;
    rippleEl.style.height = `${layout.tableH + 18}px`;
    rippleEl.classList.remove('is-rippling');
    void rippleEl.offsetWidth;
    rippleEl.classList.add('is-rippling');
  }

  const nodes = canvas.querySelectorAll('.rw-seat-node');
  nodes.forEach((node, i) => {
    const dot = node.querySelector('.rw-seat-dot');
    const halo = node.querySelector('.rw-seat-halo');

    if (i < n) {
      const pt = layout.seats[i];
      node.style.setProperty('--seat-rot', `${pt.outDeg.toFixed(1)}deg`);
      const targetTf = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px) scale(${layout.dotScale})`;
      const isNewSeat = isEntrance || i >= prevN;

      if (dot) {
        dot.classList.remove('is-arriving');
        dot.style.animationDelay = '0ms';
      }
      if (halo) {
        halo.classList.remove('is-bursting');
        halo.style.animationDelay = '0ms';
      }

      if (isNewSeat) {
        const staggerMs = isEntrance ? (i * 38) : ((i - prevN) * 55);
        node.classList.add('no-trans');
        node.style.transitionDelay = '0ms';
        node.style.transform = `translate(${RW_STAGE_CX}px, ${RW_STAGE_CY}px) scale(0.2)`;
        node.style.opacity = '0';
        void node.offsetWidth;
        node.classList.remove('no-trans');
        node.style.transitionDelay = `${staggerMs}ms`;
        node.style.transform = targetTf;
        node.style.opacity = '1';
        node.classList.add('is-active');

        if (dot) {
          void dot.offsetWidth;
          dot.style.animationDelay = `${staggerMs}ms`;
          dot.classList.add('is-arriving');
        }
        if (halo && !isEntrance) {
          void halo.offsetWidth;
          halo.style.animationDelay = `${staggerMs + 60}ms`;
          halo.classList.add('is-bursting');
        }
      } else {
        node.classList.remove('no-trans');
        node.style.transitionDelay = '0ms';
        node.style.transform = targetTf;
        node.style.opacity = '1';
        node.classList.add('is-active');
      }
    } else {
      node.classList.remove('no-trans', 'is-active');
      if (dot) dot.classList.remove('is-arriving');
      if (halo) halo.classList.remove('is-bursting');
      node.style.transitionDelay = '0ms';
      node.style.transform = `translate(${RW_STAGE_CX}px, ${RW_STAGE_CY}px) scale(0)`;
      node.style.opacity = '0';
    }
  });

  canvas.dataset.prevSeats = String(n);
  canvas.dataset.prevCaption = layout.caption;

  const capText = document.getElementById('rw-seat-caption-text');
  if (capText) {
    capText.textContent = `${layout.caption} · ${n} ${n === 1 ? 'lugar' : 'lugares'}`;
    if (prevCaption && prevCaption !== layout.caption) {
      capText.classList.remove('is-cap-pop');
      void capText.offsetWidth;
      capText.classList.add('is-cap-pop');
    }
  }
}

function setReservationPartyPreset(n) {
  const clamped = Math.max(1, Math.min(16, Number(n) || 4));
  proReservationDraft.seats = clamped;
  syncReservationSeatsUI(true);
}

function syncReservationSeatsUI(popAnim) {
  const n = Math.max(1, Math.min(16, Number(proReservationDraft.seats) || 4));
  const el = document.getElementById('res-seats-val');
  const capEl = document.getElementById('rw-seats-caption');
  if (el) {
    el.textContent = String(n);
    if (popAnim) {
      el.classList.remove('is-popping');
      void el.offsetWidth;
      el.classList.add('is-popping');
    }
  }
  if (capEl) capEl.textContent = n === 1 ? 'persona' : 'personas';
  document.querySelectorAll('#rw-party-presets .rw-preset-pill').forEach(btn => {
    btn.classList.toggle('active', Number(btn.getAttribute('data-seats')) === n);
  });
  renderReservationSeatDiagram({ entrance: false });
  renderReservationSummaryStrip();
}

function syncReservationOccasionChips() {
  const inp = document.getElementById('res-notes-input');
  const parts = (inp ? inp.value : '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  let drawerSelectedCount = 0;
  document.querySelectorAll('#rw-step-5 .rw-occ-chip[data-tag]').forEach(btn => {
    const t = btn.getAttribute('data-tag') || '';
    const active = parts.some(p => p.toLowerCase() === t.toLowerCase());
    btn.classList.toggle('active', active);
    if (active && btn.closest('#rw-occasion-more-drawer')) {
      drawerSelectedCount += 1;
    }
  });

  const moreBtn = document.getElementById('rw-occ-more-btn');
  const moreLabel = document.getElementById('rw-occ-more-label');
  const drawer = document.getElementById('rw-occasion-more-drawer');
  const isOpen = Boolean(drawer && drawer.classList.contains('is-open'));
  if (moreLabel) {
    moreLabel.textContent = isOpen
      ? (drawerSelectedCount > 0 ? `Menos opciones (${drawerSelectedCount})` : 'Menos opciones')
      : (drawerSelectedCount > 0 ? `Más opciones (${drawerSelectedCount})` : 'Más opciones');
  }
  if (moreBtn) {
    moreBtn.classList.toggle('has-extra', drawerSelectedCount > 0);
  }
}

function toggleReservationMoreOccasions(forceOpen) {
  const drawer = document.getElementById('rw-occasion-more-drawer');
  const btn = document.getElementById('rw-occ-more-btn');
  if (!drawer) return;
  const nextOpen = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('is-open');
  drawer.classList.toggle('is-open', nextOpen);
  drawer.setAttribute('aria-hidden', nextOpen ? 'false' : 'true');
  if (btn) {
    btn.classList.toggle('is-open', nextOpen);
    btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
  }
  syncReservationOccasionChips();
}

function toggleReservationOccasionTag(tag) {
  const inp = document.getElementById('res-notes-input');
  if (!inp) return;
  const parts = inp.value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const idx = parts.findIndex(p => p.toLowerCase() === tag.toLowerCase());
  if (idx >= 0) parts.splice(idx, 1);
  else parts.push(tag);
  inp.value = parts.join(', ');
  syncReservationOccasionChips();
}

function renderReservationSummaryStrip() {
  const strip = document.getElementById('rw-summary-strip');
  if (!strip) return;
  if (proReservationDraft.step === 6) {
    strip.classList.add('hidden');
    return;
  }
  strip.classList.remove('hidden');
  const dateTxt = formatReservationDateShort(proReservationDraft.date || (typeof offsetDaysISO === 'function' ? offsetDaysISO(0) : ''));
  const timeTxt = proReservationDraft.time || '19:30';
  const seats = proReservationDraft.seats || 4;
  const zone = proReservationDraft.zone || 'Terraza';
  const pre = getReservationPreorderSummary();
  const mode = proReservationDraft.preorderMode || 'none';
  let preTxt = 'Solo mesa';
  if (pre.total > 0) {
    const cnt = pre.items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
    preTxt = `${cnt} ítems · ${formatMenuPrice(pre.total)}`;
  } else if (mode === 'drinks_center') {
    preTxt = 'Bebidas / Centro';
  } else if (mode === 'full_meal') {
    preTxt = 'Comida lista';
  }

  const s = proReservationDraft.step || 1;
  strip.innerHTML = `
    <button type="button" class="rw-sum-pill${s === 1 ? ' is-current' : ''}" onclick="goReservationStep(1)">${escapeHTML(dateTxt)} · ${escapeHTML(timeTxt)}</button>
    <button type="button" class="rw-sum-pill${s === 2 ? ' is-current' : ''}" onclick="goReservationStep(2)">${seats} ${seats === 1 ? 'persona' : 'personas'}</button>
    <button type="button" class="rw-sum-pill${s === 3 ? ' is-current' : ''}" onclick="goReservationStep(3)">${escapeHTML(zone)}</button>
    <button type="button" class="rw-sum-pill${s === 4 ? ' is-current' : ''}" onclick="goReservationStep(4)">${escapeHTML(preTxt)}</button>
  `;
}

function renderReservationFinalSummary() {
  const card = document.getElementById('rw-final-summary-card');
  if (!card) return;
  const dateTxt = formatReservationDateShort(proReservationDraft.date || (typeof offsetDaysISO === 'function' ? offsetDaysISO(0) : ''));
  const timeTxt = proReservationDraft.time || '19:30';
  const seats = proReservationDraft.seats || 4;
  const zone = proReservationDraft.zone || 'Terraza';
  const preferredTable = (proFloorTables.find(t => t.zone === zone && t.seats >= seats) || proFloorTables.find(t => t.zone === zone) || proFloorTables[0])?.name || 'Mesa 4';
  const pre = getReservationPreorderSummary();
  const modeLabels = {
    none: 'Solo mesa (ordenar al llegar)',
    drinks_center: 'Bebidas / Centro al llegar',
    full_meal: 'Comida puntual a tu hora'
  };
  const modeText = modeLabels[proReservationDraft.preorderMode || 'none'] || modeLabels.none;

  card.innerHTML = `
    <div class="rw-ticket-grid">
      <div class="rw-ticket-cell">
        <span>FECHA Y HORA</span>
        <strong>${escapeHTML(dateTxt)} · ${escapeHTML(timeTxt)}</strong>
      </div>
      <div class="rw-ticket-cell">
        <span>COMENSALES</span>
        <strong>${seats} ${seats === 1 ? 'persona' : 'personas'}</strong>
      </div>
      <div class="rw-ticket-cell">
        <span>AMBIENTE</span>
        <strong>${escapeHTML(zone)} (${escapeHTML(preferredTable)})</strong>
      </div>
      <div class="rw-ticket-cell">
        <span>AL LLEGAR</span>
        <strong>${pre.total > 0 ? `${escapeHTML(formatMenuPrice(pre.total))} pre-orden` : escapeHTML(modeText)}</strong>
      </div>
    </div>
  `;
}

function goReservationStep(targetStep) {
  const target = Math.max(1, Math.min(6, Number(targetStep) || 1));
  const cur = proReservationDraft.step || 1;

  if (cur === 4 && target === 5) {
    const mode = proReservationDraft.preorderMode || 'none';
    const pre = getReservationPreorderSummary();
    if (mode !== 'none' && pre.total <= 0) {
      if (typeof showToast === 'function') {
        showToast('Elige al menos un platillo/bebida o selecciona "Solo mesa"');
      }
      return false;
    }
    if (pre.total > 0) {
      const chk = document.getElementById('res-accept-policy-chk');
      if (chk && !chk.checked) {
        if (typeof showToast === 'function') {
          showToast('Acepta el aviso de puntualidad para continuar');
        }
        chk.focus();
        return false;
      }
    }
  }

  const dir = target >= cur ? 1 : -1;
  proReservationDraft.step = target;
  proReservationDraft.stepDir = dir;
  proReservationDraft.maxVisitedStep = Math.max(proReservationDraft.maxVisitedStep || 1, Math.min(target, 5));

  for (let i = 1; i <= 6; i++) {
    const el = document.getElementById(`rw-step-${i}`);
    if (!el) continue;
    el.classList.remove('anim-next', 'anim-prev');
    if (i === target) {
      el.classList.remove('hidden');
      void el.offsetWidth;
      el.classList.add(dir >= 0 ? 'anim-next' : 'anim-prev');
    } else {
      el.classList.add('hidden');
    }
  }

  const stage = document.getElementById('rw-stage');
  if (stage) stage.scrollTop = 0;

  const kicker = document.getElementById('rw-step-kicker');
  if (kicker) {
    kicker.textContent = target === 6 ? 'RESERVACIÓN CONFIRMADA' : `PASO ${target} DE 5`;
  }

  const fill = document.getElementById('rw-progress-fill');
  if (fill) {
    fill.style.width = `${Math.min(target, 5) * 20}%`;
  }

  document.querySelectorAll('#rw-step-dots .rw-dot').forEach(dot => {
    const idx = Number(dot.getAttribute('data-dot'));
    dot.classList.toggle('is-active', idx === target);
    dot.classList.toggle('is-done', idx < target);
  });

  const backTop = document.getElementById('rw-btn-back');
  if (backTop) backTop.classList.toggle('hidden', target <= 1 || target === 6);

  const btnSec = document.getElementById('rw-btn-secondary');
  const btnNext = document.getElementById('rw-btn-next');
  const btnSub = document.getElementById('btn-submit-reservation');
  const btnDone = document.getElementById('rw-btn-done');

  if (btnSec) {
    btnSec.classList.toggle('hidden', target === 6);
    btnSec.textContent = target === 1 ? 'Cancelar' : '← Anterior';
  }
  if (btnNext) btnNext.classList.toggle('hidden', target >= 5);
  if (btnSub) btnSub.classList.toggle('hidden', target !== 5);
  if (btnDone) btnDone.classList.toggle('hidden', target !== 6);

  renderReservationSummaryStrip();
  if (target === 1) {
    requestAnimationFrame(() => syncRouletteToTime(proReservationDraft.time || '19:30', false));
  }
  if (target === 2) renderReservationSeatDiagram({ entrance: true });
  if (target === 5) {
    renderReservationFinalSummary();
    updateReservationSubmitLabel();
  }
  return true;
}

function nextReservationStep() {
  goReservationStep((proReservationDraft.step || 1) + 1);
}

function prevReservationStep() {
  const cur = proReservationDraft.step || 1;
  if (cur <= 1) {
    closeReservationModal();
    return;
  }
  goReservationStep(cur - 1);
}

function openReservationModal() {
  const ov = document.getElementById('reservation-modal-overlay');
  const md = document.getElementById('reservation-modal');
  const dInp = document.getElementById('res-date-input');
  const tInp = document.getElementById('res-custom-time-input');
  const bigTime = document.getElementById('rw-time-big-display');
  const chk = document.getElementById('res-accept-policy-chk');

  proReservationDraft.step = 1;
  proReservationDraft.maxVisitedStep = 1;
  proReservationDraft.lastConfirmed = null;

  const defaultDate = (dInp && dInp.value) ? dInp.value : offsetDaysISO(0);
  proReservationDraft.date = defaultDate;
  if (dInp) dInp.value = defaultDate;
  if (tInp) tInp.value = proReservationDraft.time || '19:30';
  if (bigTime) bigTime.textContent = proReservationDraft.time || '19:30';
  if (chk) chk.checked = false;

  document.querySelectorAll('#res-time-chips .rw-slot-pill, #res-time-chips .table-chip').forEach(b => {
    const val = b.getAttribute('data-time') || (b.textContent || '').trim();
    b.classList.toggle('selected', val === proReservationDraft.time);
  });
  document.querySelectorAll('#res-zone-chips .rw-zone-card, #res-zone-chips .table-chip').forEach(b => {
    const zVal = b.getAttribute('data-zone') || (b.textContent || '').trim();
    b.classList.toggle('selected', zVal === proReservationDraft.zone);
  });

  renderReservationQuickDates();
  syncReservationSeatsUI(false);
  setReservationPreorderMode(proReservationDraft.preorderMode || 'none');
  updateReservationPunctualityBox();
  updateReservationSubmitLabel();
  toggleReservationMoreOccasions(false);
  syncReservationOccasionChips();
  goReservationStep(1);

  if (ov) ov.classList.add('open');
  if (md) md.classList.add('open');

  requestAnimationFrame(() => {
    initReservationTimeRoulette();
    syncRouletteToTime(proReservationDraft.time || '19:30', false);
  });
}

function openKitchenReservationModal() {
  openReservationModal();
}

function closeReservationModal() {
  const ov = document.getElementById('reservation-modal-overlay');
  const md = document.getElementById('reservation-modal');
  if (ov) ov.classList.remove('open');
  if (md) md.classList.remove('open');
}

function selectReservationTime(t) {
  proReservationDraft.time = t;
  const tInp = document.getElementById('res-custom-time-input');
  const bigTime = document.getElementById('rw-time-big-display');
  if (tInp) tInp.value = t;
  if (bigTime) {
    bigTime.textContent = t;
    bigTime.classList.remove('is-popping');
    void bigTime.offsetWidth;
    bigTime.classList.add('is-popping');
  }
  document.querySelectorAll('#res-time-chips .rw-slot-pill, #res-time-chips .table-chip').forEach(b => {
    const val = b.getAttribute('data-time') || (b.textContent || '').trim();
    b.classList.toggle('selected', val === t);
  });
  syncRouletteToTime(t, true);
  updateReservationPunctualityBox();
  renderReservationSummaryStrip();
}

function selectReservationCustomTime(t) {
  const clean = String(t || '').trim();
  if (!clean) return;
  selectReservationTime(clean);
}

function selectReservationZone(z) {
  proReservationDraft.zone = z;
  document.querySelectorAll('#res-zone-chips .rw-zone-card, #res-zone-chips .table-chip').forEach(b => {
    const zVal = b.getAttribute('data-zone') || (b.textContent || '').trim();
    const isSel = zVal === z;
    b.classList.toggle('selected', isSel);
    b.classList.remove('is-zone-pop');
    if (isSel) {
      void b.offsetWidth;
      b.classList.add('is-zone-pop');
    }
  });
  renderReservationSummaryStrip();
}

function adjustReservationSeats(delta) {
  proReservationDraft.seats = Math.max(1, Math.min(16, (proReservationDraft.seats || 4) + delta));
  syncReservationSeatsUI(true);
}

function setReservationPreorderMode(mode) {
  const valid = (mode === 'drinks_center' || mode === 'full_meal') ? mode : 'none';
  proReservationDraft.preorderMode = valid;
  document.querySelectorAll('#res-preorder-mode-tabs .res-mode-tab').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-rmode') === valid);
  });
  const stage = document.getElementById('res-preorder-stage');
  if (stage) {
    stage.classList.toggle('hidden', valid === 'none');
  }
  renderReservationPreorderList();
  updateReservationPunctualityBox();
  updateReservationSubmitLabel();
  renderReservationSummaryStrip();
}

function onReservationPreorderSearch(q) {
  proReservationDraft.preorderSearch = String(q || '');
  renderReservationPreorderList();
}

function renderReservationPreorderList() {
  const listEl = document.getElementById('res-preorder-list');
  const countPill = document.getElementById('rw-preorder-count-pill');
  const summary = getReservationPreorderSummary();
  if (countPill) {
    const cnt = summary.items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
    countPill.textContent = cnt > 0 ? `${cnt} selecc. · ${formatMenuPrice(summary.total)}` : 'Sin selección';
    countPill.classList.toggle('has-items', cnt > 0);
  }
  if (!listEl) return;
  const mode = proReservationDraft.preorderMode || 'none';
  if (mode === 'none') {
    listEl.innerHTML = '';
    return;
  }
  const catalog = getPreorderCatalogForMode(mode);
  const q = (proReservationDraft.preorderSearch || '').trim().toLowerCase();
  const filtered = catalog.filter(it => !q || (it.name || '').toLowerCase().includes(q) || (it.desc || '').toLowerCase().includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = '<p class="recent-empty-msg" style="margin:8px 0;">Sin platillos que coincidan con tu búsqueda.</p>';
    return;
  }

  listEl.innerHTML = filtered.slice(0, 24).map(item => {
    const qty = Number(proReservationDraft.preorder[item.id]) || 0;
    return `
      <div class="res-preorder-row">
        <div class="res-pre-info">
          <strong>${escapeHTML(item.name)}</strong>
          <span>${formatMenuPrice(item.price)} c/u</span>
        </div>
        <div class="tsc-people-stepper">
          <button type="button" class="tsc-step-btn" onclick="adjustResPreorderItem('${escapeHTML(item.id)}', -1)">−</button>
          <strong>${qty}</strong>
          <button type="button" class="tsc-step-btn" onclick="adjustResPreorderItem('${escapeHTML(item.id)}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
}

function adjustResPreorderItem(itemId, delta) {
  const next = Math.max(0, Math.min(12, (Number(proReservationDraft.preorder[itemId]) || 0) + delta));
  proReservationDraft.preorder[itemId] = next;
  renderReservationPreorderList();
  updateReservationSubmitLabel();
  renderReservationSummaryStrip();
}

function getReservationPreorderSummary() {
  if ((proReservationDraft.preorderMode || 'none') === 'none') {
    return { items: [], total: 0 };
  }
  const items = [];
  let total = 0;
  getAllReservationCatalogItems().forEach(it => {
    const qty = Number(proReservationDraft.preorder[it.id]) || 0;
    if (qty > 0) {
      const cat = it.category || '';
      const station = it.station || cat || 'tacos';
      items.push({
        dishId: it.id,
        name: it.name,
        price: it.price,
        qty,
        station,
        category: cat,
        course: (cat === 'drinks' || proReservationDraft.preorderMode === 'drinks_center') ? 'course_1' : 'course_2'
      });
      total += it.price * qty;
    }
  });
  return { items, total };
}

function updateReservationSubmitLabel() {
  const btn = document.getElementById('btn-submit-reservation');
  if (!btn) return;
  const { total } = getReservationPreorderSummary();
  const isKitchen = typeof currentView !== 'undefined' && currentView === 'kitchen';
  if (total > 0) {
    btn.textContent = isKitchen
      ? `Guardar Reserva + Pre-orden (${formatMenuPrice(total)})`
      : `Reservar y Pagar Pre-orden (${formatMenuPrice(total)})`;
  } else {
    btn.textContent = 'Confirmar Reservación';
  }
}

function saveConfirmedReservation(resData) {
  proReservations.unshift(resData);
  proSaveJSON('pro-reservations-v1', proReservations);
  proReservationDraft.preorder = {};
  proReservationDraft.preorderMode = 'none';
  proReservationDraft.preorderSearch = '';
  if (typeof renderFloorPlanSection === 'function' && kdsSubView === 'floor') {
    renderFloorPlanSection();
  }
}

function renderReservationBoardingPass(draft) {
  const host = document.getElementById('rw-success-card');
  if (!host || !draft) return;
  host.innerHTML = `
    <div class="rw-pass-check" aria-hidden="true">
      <svg viewBox="0 0 52 52">
        <circle class="rw-check-circle" cx="26" cy="26" r="23" fill="none" stroke="currentColor" stroke-width="2.6" />
        <polyline class="rw-check-tick" points="16 27 23 34 37 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <span class="rw-pass-folio">${escapeHTML(draft.folio)}</span>
    <h3 class="rw-pass-title">¡Mesa confirmada para ${escapeHTML(draft.guestName)}!</h3>
    <p class="rw-pass-sub">Te esperamos puntualmente en Escandon.</p>
    <div class="rw-pass-divider"></div>
    <div class="rw-pass-grid">
      <div><span>FECHA</span><strong>${escapeHTML(formatReservationDateShort(draft.date))}</strong></div>
      <div><span>HORA</span><strong>${escapeHTML(draft.time)}</strong></div>
      <div><span>ASIENTOS</span><strong>${draft.seats} ${draft.seats === 1 ? 'persona' : 'personas'}</strong></div>
      <div><span>ZONA / MESA</span><strong>${escapeHTML(draft.zone)} · ${escapeHTML(draft.assignedTable)}</strong></div>
    </div>
    ${draft.notes ? `<p class="rw-pass-note">Nota: ${escapeHTML(draft.notes)}</p>` : ''}
  `;
}

function updateReservationDepositBtn() {
  const chk = document.getElementById('res-deposit-chk');
  const btn = document.getElementById('btn-submit-reservation');
  if (!btn) return;
  const pre = getReservationPreorderSummary();
  if (pre.total > 0) {
    btn.textContent = `Pagar pre-orden ($${pre.total.toFixed(0)} MXN)`;
  } else if (chk && chk.checked) {
    btn.textContent = 'Apartar mesa ($100 MXN con Stripe)';
  } else {
    btn.textContent = 'Confirmar Reservación';
  }
}

function submitTableReservation() {
  const name  = (document.getElementById('res-name-input')?.value || '').trim();
  const phone = (document.getElementById('res-phone-input')?.value || '').trim();
  const date  = (proReservationDraft.date || document.getElementById('res-date-input')?.value || offsetDaysISO(0)).trim();
  const notes = (document.getElementById('res-notes-input')?.value || '').trim();

  if (!name) {
    showToast('Ingresa un nombre para tu reservación');
    document.getElementById('res-name-input')?.focus();
    return;
  }

  const pre = getReservationPreorderSummary();
  if (pre.total > 0) {
    const chk = document.getElementById('res-accept-policy-chk');
    if (chk && !chk.checked) {
      showToast('Acepta el aviso de puntualidad para tu pre-orden');
      chk.focus();
      return;
    }
  }

  const preferredTable = (proFloorTables.find(t => t.zone === proReservationDraft.zone && t.seats >= proReservationDraft.seats) || proFloorTables.find(t => t.zone === proReservationDraft.zone) || proFloorTables[0])?.name || 'Mesa 4';
  const policyKey = getRestaurantReservationLatePolicy();

  const draft = {
    id: 'res_' + Date.now(),
    folio: 'RES-' + String(Date.now()).slice(-4),
    guestName: name,
    phone,
    date,
    time: proReservationDraft.time,
    scheduledTime: proReservationDraft.time,
    seats: proReservationDraft.seats,
    zone: proReservationDraft.zone,
    assignedTable: preferredTable,
    notes,
    preorderMode: proReservationDraft.preorderMode || 'none',
    latePolicyKey: policyKey,
    preorderItems: pre.items,
    preorderTotal: pre.total,
    preorderPaid: false,
    status: 'confirmed',
    createdAt: Date.now(),
  };

  const isKitchen = typeof currentView !== 'undefined' && currentView === 'kitchen';
  const wantsDeposit = Boolean(document.getElementById('res-deposit-chk')?.checked);
  const chargeAmount = pre.total > 0 ? pre.total : (wantsDeposit ? 100 : 0);

  if (chargeAmount > 0 && !isKitchen) {
    if (pre.total === 0 && wantsDeposit) {
      draft.depositAmount = 100;
      draft.preorderTotal = 100;
    }
    closeReservationModal();
    openPaymentCheckoutModal({
      mode: 'prepay_order',
      draftOrder: null,
      subtotal: chargeAmount,
      deliveryFee: 0,
      table: preferredTable,
      guestName: name,
      tipPct: pre.total > 0 ? 10 : 0,
    });
    if (activePaymentSession) {
      activePaymentSession.mode = 'prepay_reservation';
      activePaymentSession.reservationDraft = draft;
    }
    const titleEl = document.getElementById('pay-modal-title');
    if (titleEl) {
      titleEl.textContent = pre.total > 0
        ? `Pre-orden · ${preferredTable} (${draft.time})`
        : `Depósito para apartar ${preferredTable} (${draft.time})`;
    }
    const subEl = document.getElementById('pay-modal-subtitle');
    if (subEl && pre.total === 0) {
      subEl.textContent = 'Depósito de $100 MXN reembolsable / bonificable a tu cuenta al llegar';
    }
    return;
  }

  saveConfirmedReservation(draft);
  showToast(`Reservación ${draft.folio} confirmada (${draft.time} · ${proReservationDraft.zone})`);

  if (isKitchen) {
    closeReservationModal();
    return;
  }

  proReservationDraft.lastConfirmed = draft;
  renderReservationBoardingPass(draft);
  goReservationStep(6);
}

// ═══════════════════════════════════════════════════════════════════════
// FASE 2: CROQUIS DE MESAS CON PARPADEO, MESERO MÓVIL Y ESTACIONES KDS
// ═══════════════════════════════════════════════════════════════════════
function getOrderItemStation(it) {
  const cat = it.category || it.station || '';
  if (cat === 'drinks' || cat === 'drink') return 'bar';
  return 'hot';
}

function setKDSStationFilter(station, btnEl) {
  kdsStationFilter = ['all', 'hot', 'cold', 'bar'].includes(station) ? station : 'all';
  document.querySelectorAll('#kds-station-tabs .kds-station-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.station === kdsStationFilter);
  });
  renderKDS();
}

function assignDeliveryDriver(orderId, driverName) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  order.deliveryDriver = driverName;
  persistOrders();
  showKDSToast(`Repartidor asignado: ${driverName}`);
}

function getFloorTableStatus(tableName) {
  const norm = normalizeTableName(tableName).toLowerCase();
  const tblOrders = orders.filter(o => normalizeTableName(o.table).toLowerCase() === norm);
  const tblCalls  = (Array.isArray(serviceCalls) ? serviceCalls : []).filter(c => normalizeTableName(c.table).toLowerCase() === norm);
  const tblRes    = proReservations.find(r => r.status === 'confirmed' && normalizeTableName(r.assignedTable).toLowerCase() === norm);
  const speiPending = tblOrders.some(o => o.paymentStatus === 'spei_pending');
  const billCall    = tblCalls.some(c => c.type === 'bill');
  const waiterCall  = tblCalls.some(c => c.type !== 'bill');

  const isBlinking = tblCalls.length > 0 || speiPending;
  let state = 'free';
  let stateLabel = 'Libre';
  if (tblOrders.length > 0) {
    state = billCall ? 'billing' : 'occupied';
    stateLabel = billCall ? 'Pide cuenta' : `${tblOrders.length} comanda(s)`;
  } else if (tblRes) {
    state = 'reserved';
    stateLabel = `Res. ${tblRes.time}`;
  }

  const totalDue = tblOrders.reduce((s, o) => s + (o.paid ? 0 : (Number(o.total) || 0)), 0);
  const alertText = billCall ? 'PIDE CUENTA' : (waiterCall ? 'LLAMA MESERO' : (speiPending ? 'VALIDAR SPEI' : ''));

  return { tblOrders, tblCalls, tblRes, isBlinking, state, stateLabel, totalDue, alertText };
}

function updateFloorAlertIndicators() {
  const dot = document.getElementById('rail-floor-alert-dot');
  const anyAlert = proFloorTables.some(t => getFloorTableStatus(t.name).isBlinking);
  if (dot) dot.classList.toggle('hidden', !anyAlert);
}

function toggleFloorEditMode() {
  proFloorEditMode = !proFloorEditMode;
  const btn = document.getElementById('btn-toggle-floor-edit');
  const addBtn = document.getElementById('btn-add-floor-table');
  if (btn) btn.textContent = proFloorEditMode ? '✓ Guardar Croquis' : 'Editar Croquis';
  if (addBtn) addBtn.classList.toggle('hidden', !proFloorEditMode);
  renderFloorPlanSection();
}

function openAddFloorTablePrompt() {
  const num = proFloorTables.length + 1;
  const newTable = {
    id: 't_' + Date.now(),
    name: `Mesa ${num}`,
    zone: 'Salón Principal',
    seats: 4,
    x: 24 + ((num % 4) * 135),
    y: 26 + (Math.floor(num / 4) * 105),
    shape: 'square',
  };
  proFloorTables.push(newTable);
  proSaveJSON('pro-floor-tables-v1', proFloorTables);
  proSelectedFloorTableId = newTable.id;
  renderFloorPlanSection();
  showKDSToast(`${newTable.name} agregada al croquis (arrástrala para ubicarla)`);
}

function renderFloorPlanSection() {
  const canvas = document.getElementById('floor-map-canvas');
  if (!canvas) return;

  if (!proSelectedFloorTableId && proFloorTables[0]) {
    proSelectedFloorTableId = proFloorTables[0].id;
  }

  canvas.innerHTML = proFloorTables.map(tbl => {
    const info = getFloorTableStatus(tbl.name);
    const isSel = proSelectedFloorTableId === tbl.id;
    return `
      <div
        class="floor-table-node state-${info.state} shape-${tbl.shape || 'square'}${info.isBlinking ? ' is-blinking' : ''}${isSel ? ' selected' : ''}"
        data-table-id="${tbl.id}"
        style="left:${tbl.x}px; top:${tbl.y}px;"
        onclick="selectFloorTable('${tbl.id}')"
      >
        <div class="ftn-top">
          <strong>${escapeHTML(tbl.name)}</strong>
          <span class="ftn-seats">${tbl.seats}p</span>
        </div>
        <span class="ftn-status-lbl">${info.totalDue > 0 ? formatMoney(info.totalDue) : info.stateLabel}</span>
        ${info.alertText ? `<span class="ftn-alert-pill">${info.alertText}</span>` : ''}
      </div>
    `;
  }).join('');

  if (proFloorEditMode) {
    canvas.querySelectorAll('.floor-table-node').forEach(node => {
      node.onpointerdown = (e) => {
        const id = node.dataset.tableId;
        const tbl = proFloorTables.find(t => t.id === id);
        if (!tbl) return;
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = tbl.x;
        const origY = tbl.y;
        const onMove = (mv) => {
          tbl.x = Math.max(8, Math.min(canvas.clientWidth - 118, origX + (mv.clientX - startX)));
          tbl.y = Math.max(8, Math.min(canvas.clientHeight - 90, origY + (mv.clientY - startY)));
          node.style.left = tbl.x + 'px';
          node.style.top = tbl.y + 'px';
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          proSaveJSON('pro-floor-tables-v1', proFloorTables);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      };
    });
  }

  renderFloorInspectorPanel();
  renderFloorReservationsList();
  updateFloorAlertIndicators();
}

function selectFloorTable(tableId) {
  proSelectedFloorTableId = tableId;
  renderFloorPlanSection();
}

function renderFloorInspectorPanel() {
  const panel = document.getElementById('floor-inspector-panel');
  if (!panel) return;
  const tbl = proFloorTables.find(t => t.id === proSelectedFloorTableId) || proFloorTables[0];
  if (!tbl) return;
  const info = getFloorTableStatus(tbl.name);

  panel.innerHTML = `
    <div class="fi-head">
      <div>
        <span class="step-label">${escapeHTML(tbl.zone)} · ${tbl.seats} ASIENTOS</span>
        <h3>${escapeHTML(tbl.name)}${tbl.mergedWith ? ` + ${escapeHTML(tbl.mergedWith)}` : ''}</h3>
      </div>
      <span class="fi-badge">${escapeHTML(info.stateLabel)}</span>
    </div>
    <p class="apple-surface-sub">
      ${info.tblOrders.length > 0
        ? `Comandas activas: ${info.tblOrders.length} · Saldo por cobrar: <strong>${formatMoney(info.totalDue)}</strong>`
        : 'Mesa libre lista para recibir comensales o asignar reservación.'}
    </p>
    <div class="fi-actions-grid">
      ${info.tblCalls.length > 0 ? `
        <button type="button" class="fi-btn warn" onclick="dismissFloorTableAlerts('${escapeHTML(tbl.name)}')">✓ Atender Llamado en Mesa</button>
      ` : ''}
      <button type="button" class="fi-btn primary" onclick="openWaiterPOSModal('${escapeHTML(tbl.name)}')">+ Comandar Platillos</button>
      <button type="button" class="fi-btn" onclick="openCashierMultiPayForTable('${escapeHTML(tbl.name)}')">Cobrar / Multiforma</button>
      <button type="button" class="fi-btn" onclick="promptTransferTable('${escapeHTML(tbl.name)}')">Transferir Mesa</button>
      <button type="button" class="fi-btn" onclick="promptMergeTable('${tbl.id}')">Unir Mesas</button>
    </div>
  `;
}

function dismissFloorTableAlerts(tableName) {
  const norm = normalizeTableName(tableName).toLowerCase();
  serviceCalls = (Array.isArray(serviceCalls) ? serviceCalls : []).filter(c => normalizeTableName(c.table).toLowerCase() !== norm);
  renderKDSServiceAlerts();
  renderFloorPlanSection();
  showKDSToast(`Alerta atendida en ${tableName}`);
}

function promptTransferTable(fromTable) {
  const others = proFloorTables.filter(t => t.name !== fromTable).map(t => t.name);
  const dest = prompt(`¿A qué mesa quieres mover las comandas de ${fromTable}?\nDisponibles: ${others.join(', ')}`, others[0] || 'Mesa 2');
  if (!dest) return;
  const normFrom = normalizeTableName(fromTable).toLowerCase();
  let moved = 0;
  orders.forEach(o => {
    if (normalizeTableName(o.table).toLowerCase() === normFrom) {
      o.table = normalizeTableName(dest);
      moved++;
    }
  });
  persistOrders();
  renderKDS();
  renderFloorPlanSection();
  showKDSToast(moved > 0 ? `${moved} comanda(s) movidas de ${fromTable} a ${dest}` : `${fromTable} no tenía comandas activas`);
}

function promptMergeTable(tableId) {
  const tbl = proFloorTables.find(t => t.id === tableId);
  if (!tbl) return;
  if (tbl.mergedWith) {
    tbl.mergedWith = '';
    proSaveJSON('pro-floor-tables-v1', proFloorTables);
    renderFloorPlanSection();
    showKDSToast(`Mesas separadas en ${tbl.name}`);
    return;
  }
  const candidate = proFloorTables.find(t => t.id !== tableId);
  const partner = prompt(`Unir ${tbl.name} con:`, candidate ? candidate.name : 'Mesa 2');
  if (!partner) return;
  tbl.mergedWith = partner.trim();
  proSaveJSON('pro-floor-tables-v1', proFloorTables);
  renderFloorPlanSection();
  showKDSToast(`✓ ${tbl.name} unida con ${tbl.mergedWith}`);
}

function renderFloorReservationsList() {
  const listEl = document.getElementById('floor-reservations-list');
  const pillEl = document.getElementById('floor-res-count-pill');
  const polSel = document.getElementById('kds-res-policy-select');
  if (polSel) polSel.value = getRestaurantReservationLatePolicy();

  const activeRes = proReservations.filter(r => r.status === 'confirmed');
  if (pillEl) pillEl.textContent = `${activeRes.length} activas`;
  if (!listEl) return;

  if (activeRes.length === 0) {
    listEl.innerHTML = '<p class="recent-empty-msg">Sin reservaciones pendientes por ahora.</p>';
    return;
  }

  const modeLabels = {
    none: 'Solo mesa',
    drinks_center: 'Bebidas / Centro al llegar',
    full_meal: 'Comida puntual al llegar'
  };

  listEl.innerHTML = activeRes.map(r => {
    const modeTag = modeLabels[r.preorderMode] || (r.preorderTotal > 0 ? 'Pre-orden' : 'Solo mesa');
    return `
    <div class="res-admin-card">
      <div class="res-admin-top">
        <strong>${escapeHTML(r.guestName)} · ${r.seats} pers.</strong>
        <span class="pro-pill-tag star">${escapeHTML(r.time)} · ${escapeHTML(r.zone)}</span>
      </div>
      <div class="res-admin-meta">
        Mesa sugerida: <strong>${escapeHTML(r.assignedTable)}</strong> · ${escapeHTML(modeTag)}
        ${r.preorderTotal > 0 ? ` · Pre-orden: <strong>${formatMoney(r.preorderTotal)}</strong> (${r.preorderPaid ? 'Pagado' : 'Por confirmar'})` : ''}
      </div>
      <div class="res-admin-actions">
        <button type="button" class="fi-btn primary" onclick="seatReservationAndFirePreorder('${r.id}')">✓ Sentar${r.preorderTotal > 0 ? ' y Mandar Pre-orden' : ''}</button>
        <button type="button" class="fi-btn" onclick="cancelReservationById('${r.id}')">Cancelar</button>
      </div>
    </div>
  `;
  }).join('');
}

function seatReservationAndFirePreorder(resId) {
  const res = proReservations.find(r => r.id === resId);
  if (!res) return;
  res.status = 'seated';
  proSaveJSON('pro-reservations-v1', proReservations);

  if (Array.isArray(res.preorderItems) && res.preorderItems.length > 0) {
    dispatchConfirmedOrderToKitchen({
      tenantId,
      fulfillmentMode: 'dine_in',
      table: res.assignedTable || 'Mesa 4',
      guestName: res.guestName,
      deviceId: 'kds_reservation',
      total: res.preorderTotal,
      paid: Boolean(res.preorderPaid),
      paymentMethod: res.preorderPaid ? 'prepay_reservation' : null,
      paymentLabel: res.preorderPaid ? 'Pre-orden Reserva Pagada' : '',
      items: res.preorderItems,
    });
  }
  renderFloorPlanSection();
  showKDSToast(`✓ ${res.guestName} sentado en ${res.assignedTable}`);
}

function cancelReservationById(resId) {
  requestSupervisorAuth('Cancelar reservación', () => {
    proReservations = proReservations.filter(r => r.id !== resId);
    proSaveJSON('pro-reservations-v1', proReservations);
    renderFloorPlanSection();
    showKDSToast('Reservación cancelada y registrada en bitácora');
  });
}

// ─── Modo Mesero Móvil ───
function openWaiterPOSModal(presetTable = '') {
  const ov = document.getElementById('waiter-pos-overlay');
  const md = document.getElementById('waiter-pos-modal');
  const sel = document.getElementById('waiter-table-select');
  if (sel) {
    sel.innerHTML = proFloorTables.map(t => `<option value="${escapeHTML(t.name)}">${escapeHTML(t.name)} (${escapeHTML(t.zone)})</option>`).join('');
    if (presetTable) sel.value = presetTable;
  }
  waiterDraftItems = [];
  waiterCourse = 'all';
  selectWaiterCourse('all');
  renderWaiterCatalog();
  renderWaiterDraft();
  if (ov) ov.classList.add('open');
  if (md) md.classList.add('open');
}

function closeWaiterPOSModal() {
  document.getElementById('waiter-pos-overlay')?.classList.remove('open');
  document.getElementById('waiter-pos-modal')?.classList.remove('open');
}

function selectWaiterCourse(c) {
  waiterCourse = c;
  document.querySelectorAll('#waiter-course-chips .table-chip').forEach(b => {
    b.classList.toggle('selected', b.dataset.wcourse === waiterCourse);
  });
}

function renderWaiterCatalog() {
  const list = document.getElementById('waiter-catalog-list');
  if (!list) return;
  const q = (document.getElementById('waiter-search-input')?.value || '').trim().toLowerCase();
  const items = PINCH_MENU_ITEMS.filter(d => !q || d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q));
  list.innerHTML = items.slice(0, 24).map(d => `
    <button type="button" class="waiter-item-btn" onclick="addWaiterDraftItem('${d.id}')">
      <span>${escapeHTML(d.name)}</span>
      <strong>+ ${formatMenuPrice(d.price)}</strong>
    </button>
  `).join('');
}

function addWaiterDraftItem(dishId) {
  const dish = PINCH_MENU_ITEMS.find(d => d.id === dishId);
  if (!dish) return;
  const existing = waiterDraftItems.find(x => x.dishId === dishId && x.course === waiterCourse);
  if (existing) {
    existing.qty += 1;
  } else {
    waiterDraftItems.push({
      dishId: dish.id,
      name: dish.name,
      category: dish.category,
      station: dish.category === 'drinks' ? 'drink' : dish.category,
      price: dish.price,
      qty: 1,
      course: waiterCourse,
    });
  }
  renderWaiterDraft();
}

function renderWaiterDraft() {
  const list = document.getElementById('waiter-draft-list');
  const totEl = document.getElementById('waiter-draft-total');
  const total = waiterDraftItems.reduce((s, i) => s + i.price * i.qty, 0);
  if (totEl) totEl.textContent = formatMoney(total);
  if (!list) return;
  if (waiterDraftItems.length === 0) {
    list.innerHTML = '<p class="recent-empty-msg">Toca platillos para agregarlos a la comanda.</p>';
    return;
  }
  list.innerHTML = waiterDraftItems.map((it, idx) => `
    <div class="waiter-draft-row">
      <span>${it.qty}× ${escapeHTML(it.name)} ${it.course !== 'all' ? `<small>(${getCourseBadgeLabel(it.course)})</small>` : ''}</span>
      <button type="button" class="spei-copy-btn" onclick="removeWaiterDraftItem(${idx})">✕</button>
    </div>
  `).join('');
}

function removeWaiterDraftItem(idx) {
  waiterDraftItems.splice(idx, 1);
  renderWaiterDraft();
}

function submitWaiterPOSOrder() {
  if (waiterDraftItems.length === 0) {
    showKDSToast('Agrega al menos 1 platillo antes de enviar');
    return;
  }
  const table = document.getElementById('waiter-table-select')?.value || 'Mesa 1';
  const guest = (document.getElementById('waiter-guest-input')?.value || '').trim() || 'Mesero';
  const total = waiterDraftItems.reduce((s, i) => s + i.price * i.qty, 0);
  dispatchConfirmedOrderToKitchen({
    tenantId,
    fulfillmentMode: 'dine_in',
    table,
    guestName: guest,
    deviceId: 'waiter_pos',
    total,
    paid: false,
    items: waiterDraftItems.map(i => ({ ...i })),
  });
  closeWaiterPOSModal();
  if (kdsSubView === 'floor') renderFloorPlanSection();
  showKDSToast(`✓ Comanda enviada a cocina (${table})`);
}

// ═══════════════════════════════════════════════════════════════════════
// FASE 3: ESCANDALLOS (COSTOS REALES), LECTOR XML, MERMAS Y PIN SUPERVISOR
// ═══════════════════════════════════════════════════════════════════════
function getInventoryUnitCost(item) {
  if (typeof item.unitCost === 'number' && !isNaN(item.unitCost) && item.unitCost > 0) {
    return item.unitCost;
  }
  return DEFAULT_INGREDIENT_COSTS[item.recipeLink] || 0.25;
}

function computeDishRecipeCost(dish) {
  const links = DISH_DEFAULT_RECIPE_MAP[dish.category] || ['esc_bistec'];
  let sum = 0;
  links.forEach(rl => {
    const inv = inventoryItems.find(i => i.recipeLink === rl);
    if (inv) {
      const cons = Number(inv.consumptionPerUnit) || 1;
      sum += cons * getInventoryUnitCost(inv);
    }
  });
  if (sum <= 0) sum = dish.price * 0.31;
  return Math.round(sum * 100) / 100;
}

function renderProStockPanes() {
  renderStockCostingPane();
  renderStockAuditPane();
}

function renderStockCostingPane() {
  const el = document.getElementById('pro-stock-costing-container');
  if (!el) return;

  const rows = PINCH_MENU_ITEMS.slice(0, 18).map(dish => {
    const cost = computeDishRecipeCost(dish);
    const marginDollar = dish.price - cost;
    const marginPct = dish.price > 0 ? Math.round((marginDollar / dish.price) * 100) : 0;
    const foodCostPct = 100 - marginPct;
    return { dish, cost, marginDollar, marginPct, foodCostPct };
  });

  const avgMargin = Math.round(rows.reduce((s, r) => s + r.marginPct, 0) / Math.max(1, rows.length));
  const bestRow = [...rows].sort((a, b) => b.marginDollar - a.marginDollar)[0];

  el.innerHTML = `
    <div class="sales-bento-top-grid">
      <div class="apple-kpi-card">
        <div class="apple-card-head"><span class="apple-card-label">Food Cost Promedio</span></div>
        <div class="apple-kpi-number">${100 - avgMargin}%</div>
        <span class="apple-kpi-caption">Ideal restaurante: 28% – 35%</span>
      </div>
      <div class="apple-kpi-card featured">
        <div class="apple-card-head"><span class="apple-card-label">Margen Bruto Promedio</span></div>
        <div class="apple-kpi-number">${avgMargin}%</div>
        <span class="apple-kpi-caption">Rentabilidad sobre precio de venta</span>
      </div>
      <div class="apple-kpi-card">
        <div class="apple-card-head"><span class="apple-card-label">Platillo Mayor Margen ($)</span></div>
        <div class="apple-kpi-number compact">${bestRow ? escapeHTML(bestRow.dish.name) : '—'}</div>
        <span class="apple-kpi-caption">${bestRow ? `+${formatMoney(bestRow.marginDollar)} utilidad / porción` : ''}</span>
      </div>
    </div>

    <div class="apple-surface-card" style="margin-top:14px;">
      <div class="apple-surface-head">
        <div>
          <h3 class="apple-surface-title">Escandallos y Margen Real por Platillo</h3>
          <p class="apple-surface-sub">Calculado en vivo según los costos unitarios de tu catálogo de insumos</p>
        </div>
      </div>
      <div class="pro-table-wrap">
        <table class="pro-data-table">
          <thead>
            <tr>
              <th>Platillo</th>
              <th>Estación</th>
              <th>Precio Venta</th>
              <th>Costo Receta</th>
              <th>Utilidad Neta</th>
              <th>Margen</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><strong>${escapeHTML(r.dish.name)}</strong></td>
                <td>${escapeHTML(r.dish.category)}</td>
                <td>${formatMoney(r.dish.price)}</td>
                <td>$${r.cost.toFixed(2)}</td>
                <td><strong>+$${r.marginDollar.toFixed(2)}</strong></td>
                <td><span class="pro-pill-tag ${r.marginPct >= 62 ? 'star' : (r.marginPct >= 45 ? 'ok' : 'warn')}">${r.marginPct}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStockAuditPane() {
  const el = document.getElementById('pro-stock-audit-container');
  if (!el) return;

  const invOpts = inventoryItems.map(i => `<option value="${i.id}">${escapeHTML(i.name)} (${i.stock} ${i.unit})</option>`).join('');
  const totalWasteCost = proWasteLog.reduce((s, w) => s + (Number(w.cost) || 0), 0);

  el.innerHTML = `
    <div class="pro-grid-2">
      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Recepción con Factura XML (CFDI)</h3>
            <p class="apple-surface-sub">Importa XML de proveedor directo en navegador ($0)</p>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <input type="file" id="xml-invoice-file" accept=".xml" onchange="handleSupplierXMLUpload(this)" class="modal-input" style="flex:1;" />
          <button type="button" class="btn-seed-demo" onclick="loadSampleSupplierXML()">Cargar XML Demo</button>
        </div>
        <div id="xml-parsed-preview" style="margin-top:10px;"></div>
      </div>

      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Registro de Mermas y Desperdicios</h3>
            <p class="apple-surface-sub">Impacto acumulado del turno: <strong>${formatMoney(totalWasteCost)}</strong></p>
          </div>
        </div>
        <div class="res-form-grid" style="margin-top:10px;">
          <select id="waste-item-sel" class="modal-input inv-select">${invOpts}</select>
          <input type="number" id="waste-qty-inp" class="modal-input" min="0.1" step="any" placeholder="Cantidad (g/ml/pza)" />
        </div>
        <div class="res-form-grid" style="margin-top:8px;">
          <select id="waste-reason-sel" class="modal-input inv-select">
            <option value="Caducidad">Caducidad PEPS</option>
            <option value="Preparación fallida">Preparación fallida</option>
            <option value="Caída / Accidente">Caída / Accidente</option>
          </select>
          <button type="button" class="btn-confirm" onclick="registerKitchenWaste()">Registrar Merma</button>
        </div>
      </div>
    </div>

    <div class="apple-surface-card" style="margin-top:16px;">
      <div class="apple-surface-head">
        <div>
          <h3 class="apple-surface-title">Auditoría Física vs. Teórica (Detección de Fugas)</h3>
          <p class="apple-surface-sub">Captura tu conteo real en almacén para detectar diferencias al instante</p>
        </div>
        <button type="button" class="btn-confirm" onclick="applyPhysicalInventoryAdjustments()">Aplicar Ajustes (PIN Supervisor)</button>
      </div>
      <div class="pro-table-wrap">
        <table class="pro-data-table" id="physical-audit-table">
          <thead>
            <tr>
              <th>Insumo</th>
              <th>Stock Teórico</th>
              <th>Conteo Físico Real</th>
              <th>Diferencia</th>
            </tr>
          </thead>
          <tbody>
            ${inventoryItems.slice(0, 12).map(item => `
              <tr>
                <td><strong>${escapeHTML(item.name)}</strong></td>
                <td>${formatQtyUnit(item.stock, item.unit)}</td>
                <td><input type="number" class="modal-input phys-count-inp" data-item-id="${item.id}" value="${item.stock}" min="0" step="any" oninput="onPhysicalCountChanged(this)" style="width:120px; height:34px;" /></td>
                <td id="phys-diff-${item.id}">0 ${escapeHTML(item.unit)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  if (parsedXmlRowsCache.length > 0) renderParsedXmlPreview();
}

function handleSupplierXMLUpload(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => parseSupplierCFDIXml(String(reader.result || ''));
  reader.readAsText(file);
}

function loadSampleSupplierXML() {
  const sampleXml = `<?xml version="1.0" encoding="utf-8"?>
  <cfdi:Comprobante xmlns:cfdi="http://www.sat.gob.mx/cfd/4" Total="1840.00">
    <cfdi:Emisor Nombre="Carnes Selectas Central SA de CV" Rfc="CSC980101AB1"/>
    <cfdi:Conceptos>
      <cfdi:Concepto Descripcion="Carne Blend Burger 8 oz (4000 g)" Cantidad="4000" ValorUnitario="0.44" Importe="1760.00"/>
      <cfdi:Concepto Descripcion="Pan Brioche Artesanal (30 pzas)" Cantidad="30" ValorUnitario="14.00" Importe="420.00"/>
    </cfdi:Conceptos>
  </cfdi:Comprobante>`;
  parseSupplierCFDIXml(sampleXml);
}

function parseSupplierCFDIXml(xmlText) {
  try {
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    const nodes = Array.from(doc.querySelectorAll('Concepto, cfdi\\:Concepto'));
    parsedXmlRowsCache = nodes.map(n => ({
      desc: n.getAttribute('Descripcion') || 'Insumo XML',
      qty: parseFloat(n.getAttribute('Cantidad')) || 0,
      unitCost: parseFloat(n.getAttribute('ValorUnitario')) || 0,
      amount: parseFloat(n.getAttribute('Importe')) || 0,
    })).filter(r => r.qty > 0);
    renderParsedXmlPreview();
  } catch (e) {
    showKDSToast('No se pudo leer la estructura XML');
  }
}

function renderParsedXmlPreview() {
  const box = document.getElementById('xml-parsed-preview');
  if (!box) return;
  if (parsedXmlRowsCache.length === 0) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = `
    <div class="pro-table-wrap">
      <table class="pro-data-table">
        <thead><tr><th>Concepto XML</th><th>Cant.</th><th>Importe</th></tr></thead>
        <tbody>
          ${parsedXmlRowsCache.map(r => `<tr><td>${escapeHTML(r.desc)}</td><td>${r.qty}</td><td>${formatMoney(r.amount)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <button type="button" class="btn-confirm" style="margin-top:8px;" onclick="applyParsedXmlToInventory()">✓ Aplicar Entrada al Almacén</button>
  `;
}

function applyParsedXmlToInventory() {
  if (parsedXmlRowsCache.length === 0) return;
  parsedXmlRowsCache.forEach(row => {
    const normDesc = row.desc.toLowerCase();
    const matched = inventoryItems.find(it => normDesc.includes(it.name.toLowerCase().split(' ')[0])) || inventoryItems[0];
    if (matched) {
      matched.stock = Math.round((Number(matched.stock) + row.qty) * 100) / 100;
      if (row.unitCost > 0) matched.unitCost = row.unitCost;
      inventoryMovements.unshift({ id: 'xml_' + Date.now(), ts: Date.now(), type: 'in', itemName: matched.name, qty: row.qty, unit: matched.unit, note: 'Entrada Factura XML CFDI' });
    }
  });
  parsedXmlRowsCache = [];
  persistInventory();
  syncAutoMode86FromInventory({ notify: true });
  renderInventoryDashboard();
  renderStockAuditPane();
  showKDSToast('✓ Factura XML aplicada al inventario');
}

function registerKitchenWaste() {
  const id = document.getElementById('waste-item-sel')?.value;
  const qty = parseFloat(document.getElementById('waste-qty-inp')?.value) || 0;
  const reason = document.getElementById('waste-reason-sel')?.value || 'Merma';
  const item = inventoryItems.find(i => i.id === id);
  if (!item || qty <= 0) {
    showKDSToast('Indica un insumo y cantidad válida');
    return;
  }
  const cost = Math.round(qty * getInventoryUnitCost(item) * 100) / 100;
  item.stock = Math.max(0, Math.round((Number(item.stock) - qty) * 100) / 100);
  proWasteLog.unshift({ id: 'w_' + Date.now(), ts: Date.now(), itemName: item.name, qty, unit: item.unit, reason, cost });
  inventoryMovements.unshift({ id: 'm_' + Date.now(), ts: Date.now(), type: 'deduct', itemName: item.name, qty, unit: item.unit, note: `Merma: ${reason}` });
  proSaveJSON('pro-waste-log-v1', proWasteLog);
  persistInventory();
  syncAutoMode86FromInventory({ notify: true });
  renderInventoryDashboard();
  renderStockAuditPane();
  showKDSToast(`Merma registrada (${formatMoney(cost)})`);
}

function onPhysicalCountChanged(inp) {
  const id = inp.dataset.itemId;
  const item = inventoryItems.find(i => i.id === id);
  const diffEl = document.getElementById(`phys-diff-${id}`);
  if (!item || !diffEl) return;
  const val = parseFloat(inp.value);
  const diff = isNaN(val) ? 0 : Math.round((val - Number(item.stock)) * 100) / 100;
  diffEl.textContent = `${diff > 0 ? '+' : ''}${diff} ${item.unit}`;
  diffEl.style.color = diff < 0 ? '#dc2626' : (diff > 0 ? '#15803d' : '#6b7280');
}

function applyPhysicalInventoryAdjustments() {
  const changes = [];
  document.querySelectorAll('.phys-count-inp').forEach(inp => {
    const id = inp.dataset.itemId;
    const item = inventoryItems.find(i => i.id === id);
    const val = parseFloat(inp.value);
    if (item && !isNaN(val) && Math.abs(val - Number(item.stock)) > 0.001) {
      changes.push({ item, newStock: val, diff: val - Number(item.stock) });
    }
  });
  if (changes.length === 0) {
    showKDSToast('Sin diferencias físicas por ajustar');
    return;
  }
  requestSupervisorAuth(`Ajustar inventario físico (${changes.length} insumos)`, (reason) => {
    changes.forEach(c => {
      c.item.stock = c.newStock;
      inventoryMovements.unshift({ id: 'adj_' + Date.now(), ts: Date.now(), type: c.diff >= 0 ? 'in' : 'deduct', itemName: c.item.name, qty: Math.abs(c.diff), unit: c.item.unit, note: `Ajuste físico (${reason})` });
    });
    persistInventory();
    renderInventoryDashboard();
    renderStockAuditPane();
    showKDSToast('✓ Inventario físico conciliado');
  });
}

// ─── Seguridad: PIN Supervisor (9999) ───
function requestSupervisorAuth(title, onAuthorized) {
  pendingSupervisorCb = onAuthorized;
  const ov = document.getElementById('supervisor-pin-overlay');
  const md = document.getElementById('supervisor-pin-modal');
  const tEl = document.getElementById('sup-auth-title');
  const pinEl = document.getElementById('sup-pin-input');
  const rEl = document.getElementById('sup-reason-input');
  const err = document.getElementById('sup-pin-error');
  if (tEl) tEl.textContent = title || 'Autorización de Supervisor Requerida';
  if (pinEl) pinEl.value = '';
  if (rEl) rEl.value = '';
  if (err) err.classList.add('hidden');
  if (ov) ov.classList.add('open');
  if (md) md.classList.add('open');
  setTimeout(() => pinEl?.focus(), 60);
}

function cancelSupervisorAuth() {
  pendingSupervisorCb = null;
  document.getElementById('supervisor-pin-overlay')?.classList.remove('open');
  document.getElementById('supervisor-pin-modal')?.classList.remove('open');
}

function confirmSupervisorAuth() {
  const pin = (document.getElementById('sup-pin-input')?.value || '').trim();
  const reason = (document.getElementById('sup-reason-input')?.value || '').trim();
  const err = document.getElementById('sup-pin-error');
  if (pin !== SUPERVISOR_PIN_CODE || !reason) {
    if (err) err.classList.remove('hidden');
    return;
  }
  const title = document.getElementById('sup-auth-title')?.textContent || 'Operación';
  logSecurityAudit(title, reason);
  const cb = pendingSupervisorCb;
  cancelSupervisorAuth();
  if (typeof cb === 'function') cb(reason);
}

// ═══════════════════════════════════════════════════════════════════════
// FASE 4: CAJA MULTIFORMA, ARQUEO CIEGO, P&L E INGENIERÍA DE MENÚ
// ═══════════════════════════════════════════════════════════════════════
function openCashierMultiPayForTable(tableName) {
  const norm = normalizeTableName(tableName).toLowerCase();
  const tblOrders = orders.filter(o => normalizeTableName(o.table).toLowerCase() === norm && !o.paid);
  if (tblOrders.length === 0) {
    showKDSToast(`${tableName} no tiene saldo pendiente por cobrar`);
    return;
  }
  activeMultiPayTable = tableName;
  activeMultiPayOrderIds = tblOrders.map(o => o.id);
  activeMultiPaySubtotal = tblOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  activeMultiPayDiscount = 0;

  document.getElementById('cashier-mp-title').textContent = `Liquidar ${tableName}`;
  document.getElementById('cmp-cash-inp').value = String(activeMultiPaySubtotal);
  document.getElementById('cmp-card-inp').value = '';
  document.getElementById('cmp-spei-inp').value = '';
  document.getElementById('cmp-tip-inp').value = '';
  recalcCashierMultiPay();

  document.getElementById('cashier-multipay-overlay')?.classList.add('open');
  document.getElementById('cashier-multipay-modal')?.classList.add('open');
}

function closeCashierMultiPayModal() {
  document.getElementById('cashier-multipay-overlay')?.classList.remove('open');
  document.getElementById('cashier-multipay-modal')?.classList.remove('open');
}

function applyCashierDiscountWithPIN(pct) {
  requestSupervisorAuth(`Aplicar descuento ${pct}% (${activeMultiPayTable})`, () => {
    activeMultiPayDiscount = Math.round(activeMultiPaySubtotal * (pct / 100));
    recalcCashierMultiPay();
    showKDSToast(`Descuento ${pct}% autorizado`);
  });
}

function recalcCashierMultiPay() {
  const net = Math.max(0, activeMultiPaySubtotal - activeMultiPayDiscount);
  const cash = parseFloat(document.getElementById('cmp-cash-inp')?.value) || 0;
  const card = parseFloat(document.getElementById('cmp-card-inp')?.value) || 0;
  const spei = parseFloat(document.getElementById('cmp-spei-inp')?.value) || 0;
  const tip  = parseFloat(document.getElementById('cmp-tip-inp')?.value) || 0;
  const paidSum = cash + card + spei;
  const needed = net + tip;
  const diff = Math.round((paidSum - needed) * 100) / 100;

  document.getElementById('cmp-subtotal').textContent = formatMoney(activeMultiPaySubtotal);
  document.getElementById('cmp-discount').textContent = `-${formatMoney(activeMultiPayDiscount)}`;
  document.getElementById('cmp-total').textContent = formatMoney(needed);

  const pill = document.getElementById('cmp-balance-pill');
  if (pill) {
    pill.textContent = diff >= 0
      ? (diff > 0 ? `✓ Cubierto · Cambio en efectivo: ${formatMoney(diff)}` : '✓ Cuenta cubierta exacto')
      : `Falta por cubrir: ${formatMoney(Math.abs(diff))}`;
  }
}

function confirmCashierMultiPay() {
  const cash = parseFloat(document.getElementById('cmp-cash-inp')?.value) || 0;
  const card = parseFloat(document.getElementById('cmp-card-inp')?.value) || 0;
  const spei = parseFloat(document.getElementById('cmp-spei-inp')?.value) || 0;
  const tip  = parseFloat(document.getElementById('cmp-tip-inp')?.value) || 0;
  const net  = Math.max(0, activeMultiPaySubtotal - activeMultiPayDiscount);

  if (cash + card + spei + 0.01 < net) {
    showKDSToast('El monto capturado aún no cubre el total');
    return;
  }

  const labelParts = [];
  if (cash > 0) labelParts.push(`Efectivo $${cash}`);
  if (card > 0) labelParts.push(`Tarjeta $${card}`);
  if (spei > 0) labelParts.push(`SPEI $${spei}`);

  orders.forEach(o => {
    if (activeMultiPayOrderIds.includes(o.id)) {
      o.paid = true;
      o.paidAt = Date.now();
      o.paymentMethod = 'multipay';
      o.paymentLabel = labelParts.join(' + ');
      o.cashPaid = cash;
      o.cardPaid = card;
      o.speiPaid = spei;
      o.discountAmount = activeMultiPayDiscount;
      o.tipAmount = tip;
    }
  });
  persistOrders();
  closeCashierMultiPayModal();
  renderKDS();
  renderFloorPlanSection();
  renderDailySales();
  showKDSToast(`✓ Cuenta liquidada (${labelParts.join(' + ')})`);
}

function updateOpeningCash(val) {
  proShiftOpeningCash = Math.max(0, parseFloat(val) || 0);
  proSaveJSON('pro-opening-cash-v1', proShiftOpeningCash);
  renderProFinancePane();
}

function addPettyCashMove() {
  const concept = (document.getElementById('petty-concept-inp')?.value || '').trim();
  const amount  = parseFloat(document.getElementById('petty-amount-inp')?.value) || 0;
  if (!concept || amount <= 0) {
    showKDSToast('Ingresa concepto y monto válido');
    return;
  }
  proPettyCashMoves.unshift({ id: 'pc_' + Date.now(), ts: Date.now(), concept, amount });
  proSaveJSON('pro-petty-cash-v1', proPettyCashMoves);
  renderProFinancePane();
  showKDSToast(`Gasto menor registrado (-${formatMoney(amount)})`);
}

function evaluateBlindCashCount() {
  const counted = parseFloat(document.getElementById('blind-cash-counted')?.value);
  const outEl = document.getElementById('blind-cash-result');
  if (!outEl || isNaN(counted)) return;
  const expected = computeExpectedDrawerCash();
  const diff = Math.round((counted - expected) * 100) / 100;
  outEl.innerHTML = `Esperado en caja: <strong>${formatMoney(expected)}</strong> · Contado: <strong>${formatMoney(counted)}</strong> · Diferencia: <strong style="color:${diff === 0 ? '#15803d' : '#dc2626'}">${diff >= 0 ? '+' : ''}${formatMoney(diff)}</strong>`;
  logSecurityAudit('Arqueo Ciego de Caja', `Contado ${formatMoney(counted)} vs Esperado ${formatMoney(expected)} (Dif ${formatMoney(diff)})`);
  renderProFinancePane();
}

function computeExpectedDrawerCash() {
  const cashCollected = [...completedOrders, ...orders]
    .filter(o => o && o.paid && (o.paymentMethod === 'cash' || o.paymentMethod === 'multipay'))
    .reduce((s, o) => s + (Number(o.cashPaid) || (o.paymentMethod === 'cash' ? Number(o.total) : 0)), 0);
  const pettyOut = proPettyCashMoves.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  return Math.max(0, proShiftOpeningCash + cashCollected - pettyOut);
}

function renderProFinancePane() {
  const container = document.getElementById('pro-finance-container');
  if (!container) return;

  const stats = calculateDailySales();
  const allShift = [...completedOrders, ...orders];
  let totalDiscount = 0;
  let estRecipeCost = 0;
  allShift.forEach(o => {
    totalDiscount += Number(o.discountAmount) || Number(o.loyaltyDiscount) || 0;
    (o.items || []).forEach(it => {
      const dish = PINCH_MENU_ITEMS.find(d => d.id === it.dishId || d.name === it.name);
      estRecipeCost += (dish ? computeDishRecipeCost(dish) : (Number(it.price) || 0) * 0.31) * (Number(it.qty) || 1);
    });
  });

  const wasteTotal = proWasteLog.reduce((s, w) => s + (Number(w.cost) || 0), 0);
  const pettyTotal = proPettyCashMoves.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const netSales   = Math.max(0, stats.totalRevenue - totalDiscount);
  const ivaAmount  = Math.round((netSales - netSales / 1.16) * 100) / 100;
  const operatingProfit = Math.round((netSales - estRecipeCost - wasteTotal - pettyTotal) * 100) / 100;

  container.innerHTML = `
    <div class="pro-grid-2">
      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Estado de Resultados en Vivo (P&amp;L)</h3>
            <p class="apple-surface-sub">Rentabilidad operativa neta del turno actual</p>
          </div>
        </div>
        <div class="pl-statement-list">
          <div class="pl-row"><span>Ventas brutas confirmadas</span><strong>${formatMoney(stats.totalRevenue)}</strong></div>
          <div class="pl-row"><span>(−) Descuentos y cortesías</span><strong>-${formatMoney(totalDiscount)}</strong></div>
          <div class="pl-row"><span>(=) Ventas netas (incluye IVA ~${formatMoney(ivaAmount)})</span><strong>${formatMoney(netSales)}</strong></div>
          <div class="pl-row"><span>(−) Costo teórico de recetas</span><strong>-${formatMoney(Math.round(estRecipeCost))}</strong></div>
          <div class="pl-row"><span>(−) Mermas y desperdicios</span><strong>-${formatMoney(Math.round(wasteTotal))}</strong></div>
          <div class="pl-row"><span>(−) Gastos menores / retiros de caja</span><strong>-${formatMoney(Math.round(pettyTotal))}</strong></div>
          <div class="pl-row total"><span>(=) Utilidad Operativa Real</span><strong>${formatMoney(operatingProfit)}</strong></div>
        </div>
      </div>

      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Control de Caja &amp; Arqueo Ciego</h3>
            <p class="apple-surface-sub">Efectivo inicial, retiros menores y conteo al cierre</p>
          </div>
        </div>
        <div class="res-form-grid" style="margin-top:8px;">
          <div>
            <label class="modal-field-label">FONDO INICIAL ($)</label>
            <input type="number" class="modal-input" value="${proShiftOpeningCash}" onchange="updateOpeningCash(this.value)" />
          </div>
          <div>
            <label class="modal-field-label">ARQUEO CIEGO (CONTEO $)</label>
            <div style="display:flex; gap:6px;">
              <input type="number" id="blind-cash-counted" class="modal-input" placeholder="Ej: 1500" />
              <button type="button" class="btn-confirm" onclick="evaluateBlindCashCount()">Validar</button>
            </div>
          </div>
        </div>
        <p id="blind-cash-result" style="font-size:12px; margin-top:8px; color:#374151;"></p>

        <div class="res-form-grid" style="margin-top:10px;">
          <input type="text" id="petty-concept-inp" class="modal-input" placeholder="Gasto menor (ej. Hielo, Limones)" />
          <div style="display:flex; gap:6px;">
            <input type="number" id="petty-amount-inp" class="modal-input" placeholder="$" />
            <button type="button" class="btn-seed-demo" onclick="addPettyCashMove()">+ Gasto</button>
          </div>
        </div>
      </div>
    </div>

    <div class="pro-grid-2">
      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Ingeniería de Menú (Rentabilidad)</h3>
            <p class="apple-surface-sub">Clasificación por popularidad y margen de contribución</p>
          </div>
        </div>
        <div class="pro-table-wrap">
          <table class="pro-data-table">
            <thead><tr><th>Platillo</th><th>Margen $</th><th>Clasificación</th></tr></thead>
            <tbody>
              ${PINCH_MENU_ITEMS.slice(0, 6).map(d => {
                const c = computeDishRecipeCost(d);
                const m = d.price - c;
                const tag = m >= 16 ? { cls: 'star', lbl: 'Estrella' } : (m >= 10 ? { cls: 'ok', lbl: 'Caballo de Batalla' } : { cls: 'warn', lbl: 'Rompecabezas' });
                return `<tr><td>${escapeHTML(d.name)}</td><td>+$${m.toFixed(2)}</td><td><span class="pro-pill-tag ${tag.cls}">${tag.lbl}</span></td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="apple-surface-card">
        <div class="apple-surface-head">
          <div>
            <h3 class="apple-surface-title">Bitácora de Seguridad y Auditoría</h3>
            <p class="apple-surface-sub">Autorizaciones con PIN Supervisor (Cancelaciones, Descuentos, SPEI)</p>
          </div>
        </div>
        <div class="pro-table-wrap" id="security-audit-log-list">
          ${proSecurityAuditLog.length === 0
            ? '<p class="recent-empty-msg">Sin eventos auditados aún en el turno.</p>'
            : `<table class="pro-data-table"><thead><tr><th>Hora</th><th>Acción</th><th>Motivo / Detalle</th></tr></thead><tbody>
                ${proSecurityAuditLog.slice(0, 12).map(a => `
                  <tr>
                    <td>${localTimeLabel(a.ts)}</td>
                    <td><strong>${escapeHTML(a.action)}</strong></td>
                    <td>${escapeHTML(a.detail)}</td>
                  </tr>
                `).join('')}
              </tbody></table>`
          }
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════════════
// MONKEY-PATCHES LIMPIOS SOBRE FUNCIONES BASE DE APP.JS
// ═══════════════════════════════════════════════════════════════════════
(function installProHooks() {
  initProState();

  // 1. Hook Dish Detail -> Resetear Tiempo de servicio al abrir & guardar al agregar
  const _origOpenDishDetail = window.openDishDetailModal;
  if (typeof _origOpenDishDetail === 'function') {
    window.openDishDetailModal = function (dishId) {
      selectDishDetailCourse('all');
      return _origOpenDishDetail.apply(this, arguments);
    };
  }

  const _origAddDishDetail = window.addDishFromDetailModal;
  if (typeof _origAddDishDetail === 'function') {
    window.addDishFromDetailModal = function () {
      const beforeLen = cartItems.length;
      const beforeQty = cartItems.reduce((s, i) => s + i.qty, 0);
      const res = _origAddDishDetail.apply(this, arguments);
      const afterQty = cartItems.reduce((s, i) => s + i.qty, 0);
      if (afterQty > beforeQty || cartItems.length > beforeLen) {
        const target = cartItems[cartItems.length - 1];
        if (target) {
          target.course = proDetailCourse;
          renderCart();
        }
      }
      return res;
    };
  }

  // 2. Hook renderCart -> Mostrar chip de Tiempo de servicio
  const _origRenderCart = window.renderCart;
  if (typeof _origRenderCart === 'function') {
    window.renderCart = function () {
      const r = _origRenderCart.apply(this, arguments);
      const itemsBox = document.getElementById('cart-items');
      if (itemsBox && cartItems.length > 0) {
        const rows = itemsBox.querySelectorAll('.cart-item');
        rows.forEach((row, idx) => {
          const item = cartItems[idx];
          if (item && item.course && item.course !== 'all') {
            const infoEl = row.querySelector('.cart-item-info');
            if (infoEl && !infoEl.querySelector('.cart-mod-pill.is-course')) {
              let modRow = infoEl.querySelector('.cart-mod-row');
              if (!modRow) {
                modRow = document.createElement('div');
                modRow.className = 'cart-mod-row';
                infoEl.insertBefore(modRow, infoEl.querySelector('.cart-item-price'));
              }
              const pill = document.createElement('span');
              pill.className = 'cart-mod-pill is-course';
              pill.textContent = getCourseBadgeLabel(item.course);
              modRow.prepend(pill);
            }
          }
        });
      }
      return r;
    };
  }

  // 3. Hook syncOrderModalFieldsForMode -> Ocultar modalidad grupal en Pickup/Domicilio o Pre-selección
  const _origSyncOrderModal = window.syncOrderModalFieldsForMode;
  if (typeof _origSyncOrderModal === 'function') {
    window.syncOrderModalFieldsForMode = function () {
      const r = _origSyncOrderModal.apply(this, arguments);
      const gBlock = document.getElementById('modal-block-group-mode');
      if (gBlock) gBlock.classList.toggle('hidden', currentFulfillmentMode !== 'dine_in' || identityPreselectOnly);
      return r;
    };
  }

  // 4. Hook Split Calculator -> Modo Familiar (1 paga) y Aporte Mayor
  const _origSetSplitMode = window.setSplitCalcMode;
  if (typeof _origSetSplitMode === 'function') {
    window.setSplitCalcMode = function (mode) {
      if (['family', 'custom'].includes(mode)) {
        splitCalcState.mode = mode;
        renderTrackerSplitCalculator();
        return;
      }
      return _origSetSplitMode.apply(this, arguments);
    };
  }

  const _origComputeSplit = window.computeTrackerSplitCalcData;
  if (typeof _origComputeSplit === 'function') {
    window.computeTrackerSplitCalcData = function (orderArg = null, groupArg = null) {
      const base = _origComputeSplit.apply(this, arguments);
      if (!base) return null;
      if (!base.isRemote && (splitCalcState.mode === 'family' || splitCalcState.mode === 'custom')) {
        base.activeMode = splitCalcState.mode;
        if (splitCalcState.mode === 'family') {
          base.baseShown = base.tableBase;
          base.tipAmount = Math.round(base.tableBase * (base.tipPct / 100) * 100) / 100;
          base.grandAmount = Math.round((base.tableBase + base.tipAmount) * 100) / 100;
        } else {
          const tableGrand = base.tableGrandTotal;
          const hostAmt = Math.min(tableGrand, Math.max(0, proSplitHostAmount || Math.round(tableGrand * 0.5)));
          const remaining = Math.max(0, Math.round((tableGrand - hostAmt) * 100) / 100);
          const eachOther = Math.round((remaining / Math.max(1, proSplitRestPeople)) * 100) / 100;
          base.customHostAmount = hostAmt;
          base.customEachOther = eachOther;
          base.baseShown = base.tableBase;
          base.tipAmount = base.tableTipTotal;
          base.grandAmount = tableGrand;
        }
      }
      return base;
    };
  }

  const _origRenderSplit = window.renderTrackerSplitCalculator;
  if (typeof _origRenderSplit === 'function') {
    window.renderTrackerSplitCalculator = function () {
      const r = _origRenderSplit.apply(this, arguments);
      const data = computeTrackerSplitCalcData();
      const btnFam  = document.getElementById('tsc-mode-family');
      const btnCust = document.getElementById('tsc-mode-custom');
      const custBox = document.getElementById('tsc-custom-host-row');
      const totTit  = document.getElementById('tsc-res-total-title');
      const totSub  = document.getElementById('tsc-res-total-sub');

      if (btnFam) {
        btnFam.classList.toggle('hidden', Boolean(data && data.isRemote));
        btnFam.classList.toggle('active', Boolean(data && data.activeMode === 'family'));
      }
      if (btnCust) {
        btnCust.classList.toggle('hidden', Boolean(data && data.isRemote));
        btnCust.classList.toggle('active', Boolean(data && data.activeMode === 'custom'));
      }
      if (custBox) {
        custBox.classList.toggle('hidden', !data || data.isRemote || data.activeMode !== 'custom');
      }
      if (data && data.activeMode === 'family' && totTit && totSub) {
        totTit.textContent = `Cuenta Familiar (${data.order.table})`;
        totSub.textContent = 'Pide todo el grupo · Liquida 1 solo anfitrión';
      } else if (data && data.activeMode === 'custom') {
        const restVal = document.getElementById('tsc-rest-people-val');
        const hostInp = document.getElementById('tsc-host-amount');
        const sumBox  = document.getElementById('tsc-custom-host-summary');
        if (restVal) restVal.textContent = String(proSplitRestPeople);
        if (hostInp && !hostInp.value) hostInp.value = String(data.customHostAmount);
        if (sumBox) {
          sumBox.innerHTML = `<span>Anfitrión paga: <strong>${formatMenuPrice(data.customHostAmount)}</strong></span><span>Cada acompañante (${proSplitRestPeople}): <strong>${formatMenuPrice(data.customEachOther)}</strong></span>`;
        }
        if (totTit && totSub) {
          totTit.textContent = `Aporte Anfitrión: ${formatMenuPrice(data.customHostAmount)}`;
          totSub.textContent = `Restantes (${proSplitRestPeople}): ${formatMenuPrice(data.customEachOther)} c/u`;
        }
      }
      return r;
    };
  }

  // 5. Hook completeDigitalPayment -> Manejar modo 'prepay_reservation'
  const _origCompleteDigitalPay = window.completeDigitalPayment;
  if (typeof _origCompleteDigitalPay === 'function') {
    window.completeDigitalPayment = function (payload) {
      if (activePaymentSession && activePaymentSession.mode === 'prepay_reservation' && activePaymentSession.reservationDraft) {
        const sess = activePaymentSession;
        activePaymentSession = null;
        closePaymentModal();
        const confirmed = {
          ...sess.reservationDraft,
          preorderPaid: true,
          paymentLabel: payload.paymentLabel,
          paymentRef: payload.paymentRef,
        };
        saveConfirmedReservation(confirmed);
        proReservationDraft.lastConfirmed = confirmed;
        const ov = document.getElementById('reservation-modal-overlay');
        const md = document.getElementById('reservation-modal');
        if (ov && md) {
          ov.classList.add('open');
          md.classList.add('open');
          renderReservationBoardingPass(confirmed);
          goReservationStep(6);
        }
        showToast(`Reservación ${confirmed.folio} apartada y pagada con ${payload.paymentLabel}`);
        return;
      }
      return _origCompleteDigitalPay.apply(this, arguments);
    };
  }

  // 6. Hook buildKDSOrderCardHTML -> Filtrar por Estación, mostrar Tiempos, SPEI y Repartidor
  const _origBuildCard = window.buildKDSOrderCardHTML;
  if (typeof _origBuildCard === 'function') {
    window.buildKDSOrderCardHTML = function (order, opts = {}) {
      let html = _origBuildCard.apply(this, arguments);
      if (kdsStationFilter !== 'all') {
        const matchesStation = (order.items || []).some(it => getOrderItemStation(it) === kdsStationFilter);
        if (!matchesStation) return '';
      }

      // Inyectar botón de verificación SPEI cuando aplica
      if (order.paymentStatus === 'spei_pending' && !order.paid) {
        const speiBox = `
          <div class="kds-spei-verify-box">
            <span><strong>SPEI por verificar:</strong> ${escapeHTML(order.speiRef || '')} · ${escapeHTML(order.speiSender || 'Cliente')}</span>
            <button type="button" class="kds-spei-verify-btn" onclick="verifySpeiOrderPayment(${order.id})">✓ Validar Depósito SPEI</button>
          </div>`;
        html = html.replace('<div class="order-items-list">', speiBox + '<div class="order-items-list">');
      }

      // Inyectar asignación de repartidor propio en Delivery
      if ((order.fulfillmentMode || '') === 'delivery') {
        const curDriver = order.deliveryDriver || 'Sin asignar';
        const drvOpts = DELIVERY_DRIVERS_LIST.map(d => `<option value="${escapeHTML(d)}"${d === curDriver ? ' selected' : ''}>${escapeHTML(d)}</option>`).join('');
        const drvHtml = `
          <div class="kds-driver-bar">
            <span>Repartidor:</span>
            <select class="kds-driver-select" onchange="assignDeliveryDriver(${order.id}, this.value)">${drvOpts}</select>
          </div>`;
        html = html.replace('<div class="order-actions">', drvHtml + '<div class="order-actions">');
      }

      // Etiquetas de 1er / 2do Tiempo en los renglones
      (order.items || []).forEach(it => {
        if (it.course && it.course !== 'all') {
          const badge = `<span class="kds-course-badge">${escapeHTML(getCourseBadgeLabel(it.course))}</span>`;
          const targetStr = escapeHTML(it.name);
          html = html.replace(targetStr, targetStr + badge);
        }
      });

      return html;
    };
  }

  // 7. Hook deleteOrder -> Exigir PIN de Supervisor (9999) + Bitácora
  const _origDeleteOrder = window.deleteOrder;
  if (typeof _origDeleteOrder === 'function') {
    window.deleteOrder = function (orderId) {
      const target = orders.find(o => o.id === orderId);
      if (!target) return;
      requestSupervisorAuth(`Cancelar Orden #${String(target.num).padStart(3, '0')} (${target.table})`, () => {
        return _origDeleteOrder.call(this, orderId);
      });
    };
  }

  // 8. Hook Inventory Modal -> Guardar/cargar costo unitario (unitCost)
  const _origOpenInvModal = window.openInventoryModal;
  if (typeof _origOpenInvModal === 'function') {
    window.openInventoryModal = function (itemId = null) {
      const r = _origOpenInvModal.apply(this, arguments);
      const costInp = document.getElementById('inv-cost-input');
      const existing = itemId ? inventoryItems.find(i => i.id === itemId) : null;
      if (costInp) costInp.value = existing ? getInventoryUnitCost(existing) : '';
      return r;
    };
  }

  const _origSaveInvForm = window.saveInventoryItemForm;
  if (typeof _origSaveInvForm === 'function') {
    window.saveInventoryItemForm = function () {
      const editId = document.getElementById('inv-edit-id')?.value.trim();
      const name = document.getElementById('inv-name-input')?.value.trim();
      const unitCost = Math.max(0, parseFloat(document.getElementById('inv-cost-input')?.value) || 0);
      const r = _origSaveInvForm.apply(this, arguments);
      if (unitCost > 0) {
        const target = editId ? inventoryItems.find(x => x.id === editId) : inventoryItems.find(x => x.name === name);
        if (target) {
          target.unitCost = unitCost;
          persistInventory();
        }
      }
      return r;
    };
  }

  // 9. Hook Alertas KDS y Croquis para parpadeo instantáneo
  const _origRenderAlerts = window.renderKDSServiceAlerts;
  if (typeof _origRenderAlerts === 'function') {
    window.renderKDSServiceAlerts = function () {
      const r = _origRenderAlerts.apply(this, arguments);
      updateFloorAlertIndicators();
      if (kdsSubView === 'floor') renderFloorPlanSection();
      return r;
    };
  }

  // 10. Propagar modalidad de cuenta grupal (Familiar / Flexible) al despachar a cocina
  const _origDispatch = window.dispatchConfirmedOrderToKitchen;
  if (typeof _origDispatch === 'function') {
    window.dispatchConfirmedOrderToKitchen = function (orderData) {
      if (orderData && orderData.fulfillmentMode === 'dine_in') {
        orderData.groupBillMode = proOrderTableGroupMode || 'separate';
        if (proOrderTableGroupMode === 'family') {
          splitCalcState.mode = 'family';
        }
      }
      const r = _origDispatch.apply(this, arguments);
      updateFloorAlertIndicators();
      if (kdsSubView === 'floor') renderFloorPlanSection();
      return r;
    };
  }
})();
