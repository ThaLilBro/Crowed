(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var BEAT_HZ = 5; // 18,000 vph (5 oscilaciones/pasos por segundo)
  var CX = 100;
  var CY = 100;

  var GEOM_SPEC = {
    center: { x: CX, y: CY, n: 48, r: 22, pinN: 10, pinR: 5, spokes: 5 },
    barrel: { angle: 210, dist: 35, n: 60, r: 30, spokes: 6 },
    third: { angle: 325, dist: 24.75, n: 45, r: 18, pinN: 6, pinR: 2.75, spokes: 5 },
    fourth: { angle: 20, dist: 20.4, n: 60, r: 21, pinN: 6, pinR: 2.4, spokes: 5 },
    escape: { angle: 80, dist: 23.1, n: 15, r: 10, pinN: 6, pinR: 2.1, spokes: 4 },
    pallet: { angle: 135, dist: 13 },
    balance: { angle: 120, dist: 22, rOuter: 20, rInner: 17.4 }
  };

  function polar(cx, cy, r, deg) {
    var rad = deg * Math.PI / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function f(n) {
    return n.toFixed(2);
  }

  function computeLayout() {
    var center = { x: GEOM_SPEC.center.x, y: GEOM_SPEC.center.y };
    var barrel = polar(center.x, center.y, GEOM_SPEC.barrel.dist, GEOM_SPEC.barrel.angle);
    var third = polar(center.x, center.y, GEOM_SPEC.third.dist, GEOM_SPEC.third.angle);
    var fourth = polar(third.x, third.y, GEOM_SPEC.fourth.dist, GEOM_SPEC.fourth.angle);
    var escape = polar(fourth.x, fourth.y, GEOM_SPEC.escape.dist, GEOM_SPEC.escape.angle);
    var pallet = polar(escape.x, escape.y, GEOM_SPEC.pallet.dist, GEOM_SPEC.pallet.angle);
    var balance = polar(pallet.x, pallet.y, GEOM_SPEC.balance.dist, GEOM_SPEC.balance.angle);
    return {
      center: center,
      barrel: barrel,
      third: third,
      fourth: fourth,
      escape: escape,
      pallet: pallet,
      balance: balance
    };
  }

  function toothedPath(n, rPitch) {
    var m = (2 * rPitch) / n;
    var rOut = rPitch + 1.0 * m;
    var rRoot = rPitch - 1.15 * m;
    var a = 360 / n;
    var parts = [];
    var firstRoot = polar(0, 0, rRoot, -0.30 * a);
    parts.push('M', f(firstRoot.x), f(firstRoot.y));

    for (var i = 0; i < n; i++) {
      var c = i * a;
      var p1 = polar(0, 0, rPitch, c - 0.20 * a);
      var pCtrl = polar(0, 0, rOut + 0.15 * m, c);
      var p2 = polar(0, 0, rPitch, c + 0.20 * a);
      var pRootEnd = polar(0, 0, rRoot, c + 0.30 * a);
      var pNextRoot = polar(0, 0, rRoot, (i + 1) * a - 0.30 * a);

      parts.push(
        'L', f(p1.x), f(p1.y),
        'Q', f(pCtrl.x), f(pCtrl.y), f(p2.x), f(p2.y),
        'L', f(pRootEnd.x), f(pRootEnd.y),
        'A', f(rRoot), f(rRoot), '0 0 1', f(pNextRoot.x), f(pNextRoot.y)
      );
    }
    parts.push('Z');
    return parts.join(' ');
  }

  function ringHole(r) {
    var d = f(r);
    return 'M ' + f(-r) + ' 0 A ' + d + ' ' + d + ' 0 1 0 ' + d + ' 0 A ' + d + ' ' + d + ' 0 1 0 ' + f(-r) + ' 0 Z';
  }

  function wheel(id, n, r, spokes, gradId) {
    var m = (2 * r) / n;
    var rRoot = r - 1.15 * m;
    var rRimInner = rRoot - Math.max(1.2, 0.10 * r);
    var count = spokes || (r < 12 ? 4 : 5);
    var outerD = toothedPath(n, r);
    var holeD = ringHole(rRimInner);
    var hubR = 0.26 * r;
    var rStart = 0.24 * r;
    var rEnd = rRimInner + 0.35;
    var wHub = 0.08 * r;
    var wRim = 0.045 * r;

    var spokePaths = [];
    for (var i = 0; i < count; i++) {
      var ang = (i * 360 / count) * Math.PI / 180;
      var cos = Math.cos(ang);
      var sin = Math.sin(ang);
      var nx = -sin;
      var ny = cos;

      var x1 = cos * rStart + nx * wHub;
      var y1 = sin * rStart + ny * wHub;
      var x2 = cos * rEnd + nx * wRim;
      var y2 = sin * rEnd + ny * wRim;
      var x3 = cos * rEnd - nx * wRim;
      var y3 = sin * rEnd - ny * wRim;
      var x4 = cos * rStart - nx * wHub;
      var y4 = sin * rStart - ny * wHub;

      spokePaths.push(
        '<path d="M ' + f(x1) + ' ' + f(y1) +
        ' L ' + f(x2) + ' ' + f(y2) +
        ' L ' + f(x3) + ' ' + f(y3) +
        ' L ' + f(x4) + ' ' + f(y4) +
        ' Z" fill="url(#' + gradId + ')"/>'
      );
    }

    return [
      '<g id="swm-' + id + '">',
      '<path d="' + outerD + ' ' + holeD + '" fill="url(#' + gradId + ')" fill-rule="evenodd"/>',
      spokePaths.join(''),
      '<circle cx="0" cy="0" r="' + f(hubR) + '" fill="url(#' + gradId + ')"/>',
      '<path d="' + outerD + '" fill="none" stroke="rgba(255,248,220,0.55)" stroke-width="0.35"/>',
      '<circle cx="0" cy="0" r="' + f(rRimInner) + '" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="0.3"/>',
      '</g>'
    ].join('');
  }

  function pinion(n, r) {
    return [
      '<g>',
      '<path d="' + toothedPath(n, r) + '" fill="url(#swm-steel)" stroke="rgba(255,255,255,0.4)" stroke-width="0.25"/>',
      '<circle cx="0" cy="0" r="0.9" fill="#0b0d12"/>',
      '</g>'
    ].join('');
  }

  function escapeWheelMarkup() {
    var n = 15;
    var a = 360 / n;
    var rRoot = 6.4;
    var rTip = 10;
    var rReturn = 8.3;
    var parts = [];
    var first = polar(0, 0, rRoot, 0);
    parts.push('M', f(first.x), f(first.y));

    for (var i = 0; i < n; i++) {
      var base = i * a;
      var pTip = polar(0, 0, rTip, base + 0.38 * a);
      var pRet = polar(0, 0, rReturn, base + 0.55 * a);
      var pNext = polar(0, 0, rRoot, (i + 1) * a);
      parts.push(
        'L', f(pTip.x), f(pTip.y),
        'L', f(pRet.x), f(pRet.y),
        'L', f(pNext.x), f(pNext.y)
      );
    }
    parts.push('Z');
    var outerD = parts.join(' ');
    var holeD = ringHole(5.3);

    var spokes = [];
    for (var s = 0; s < 4; s++) {
      var pEnd = polar(0, 0, 5.5, s * 90 + 18);
      spokes.push('<line x1="0" y1="0" x2="' + f(pEnd.x) + '" y2="' + f(pEnd.y) + '" stroke="url(#swm-g-escape)" stroke-width="0.95"/>');
    }

    return [
      '<g id="swm-escape-wheel">',
      '<path d="' + outerD + ' ' + holeD + '" fill="url(#swm-g-escape)" fill-rule="evenodd"/>',
      spokes.join(''),
      '<circle cx="0" cy="0" r="2.2" fill="url(#swm-g-escape)"/>',
      '<path d="' + outerD + '" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="0.3"/>',
      '</g>'
    ].join('');
  }

  function palletMarkup(escapeBaseDeg, forkDeg) {
    var leftArm = polar(0, 0, 8.6, escapeBaseDeg - 35);
    var rightArm = polar(0, 0, 8.6, escapeBaseDeg + 35);
    var leftBridge = polar(0, 0, 4.8, escapeBaseDeg);
    var forkTip = polar(0, 0, 14.5, forkDeg);
    var horn1 = polar(forkTip.x, forkTip.y, 2.2, forkDeg - 34);
    var horn2 = polar(forkTip.x, forkTip.y, 2.2, forkDeg + 34);

    return [
      '<g id="swm-pallet-fork">',
      '<line x1="0" y1="0" x2="' + f(leftBridge.x) + '" y2="' + f(leftBridge.y) + '" stroke="url(#swm-g-pallet)" stroke-width="1.5" stroke-linecap="round"/>',
      '<path d="M ' + f(leftArm.x) + ' ' + f(leftArm.y) + ' L ' + f(leftBridge.x) + ' ' + f(leftBridge.y) + ' L ' + f(rightArm.x) + ' ' + f(rightArm.y) + '" fill="none" stroke="url(#swm-g-pallet)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>',
      '<g transform="translate(' + f(leftArm.x) + ' ' + f(leftArm.y) + ') rotate(' + f(escapeBaseDeg - 28) + ')">',
      '<rect x="-1.1" y="-0.6" width="2.2" height="1.2" rx="0.25" fill="url(#swm-ruby)" stroke="#fda4af" stroke-width="0.18"/>',
      '</g>',
      '<g transform="translate(' + f(rightArm.x) + ' ' + f(rightArm.y) + ') rotate(' + f(escapeBaseDeg + 28) + ')">',
      '<rect x="-1.1" y="-0.6" width="2.2" height="1.2" rx="0.25" fill="url(#swm-ruby)" stroke="#fda4af" stroke-width="0.18"/>',
      '</g>',
      '<line x1="0" y1="0" x2="' + f(forkTip.x) + '" y2="' + f(forkTip.y) + '" stroke="url(#swm-g-pallet)" stroke-width="1.35" stroke-linecap="round"/>',
      '<path d="M ' + f(horn1.x) + ' ' + f(horn1.y) + ' L ' + f(forkTip.x) + ' ' + f(forkTip.y) + ' L ' + f(horn2.x) + ' ' + f(horn2.y) + '" fill="none" stroke="url(#swm-g-pallet)" stroke-width="1.0" stroke-linecap="round" stroke-linejoin="round"/>',
      '<circle cx="0" cy="0" r="1.6" fill="url(#swm-ruby)" stroke="#d4a843" stroke-width="0.45"/>',
      '</g>'
    ].join('');
  }

  function balanceWheelMarkup() {
    var rOuter = GEOM_SPEC.balance.rOuter;
    var rInner = GEOM_SPEC.balance.rInner;
    var rimPath = ringHole(rOuter) + ' ' + ringHole(rInner);

    var arms = [];
    for (var i = 0; i < 3; i++) {
      var ang = i * 120;
      var pIn = polar(0, 0, 2.2, ang);
      var pOut = polar(0, 0, rInner + 0.4, ang);
      arms.push('<line x1="' + f(pIn.x) + '" y1="' + f(pIn.y) + '" x2="' + f(pOut.x) + '" y2="' + f(pOut.y) + '" stroke="url(#swm-g-balance)" stroke-width="1.65" stroke-linecap="round"/>');
    }

    var screws = [];
    for (var s = 0; s < 8; s++) {
      var sAng = s * 45 + 22.5;
      var pos = polar(0, 0, rOuter + 0.4, sAng);
      var spec = polar(pos.x, pos.y, 0.38, sAng - 40);
      screws.push('<circle cx="' + f(pos.x) + '" cy="' + f(pos.y) + '" r="1.1" fill="#e9c46a" stroke="#6b4e16" stroke-width="0.25"/>');
      if (s % 2 === 0) {
        screws.push('<circle cx="' + f(spec.x) + '" cy="' + f(spec.y) + '" r="0.38" fill="#fffbeb" opacity="0.85"/>');
      }
    }

    var impulsePos = polar(0, 0, 3.5, 45);
    return [
      '<g id="swm-balance-wheel">',
      '<path d="' + rimPath + '" fill="url(#swm-g-balance)" fill-rule="evenodd"/>',
      '<circle cx="0" cy="0" r="' + f(rOuter) + '" fill="none" stroke="rgba(255,248,220,0.6)" stroke-width="0.35"/>',
      '<circle cx="0" cy="0" r="' + f(rInner) + '" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="0.3"/>',
      arms.join(''),
      screws.join(''),
      '<circle cx="0" cy="0" r="4.6" fill="rgba(203,213,225,0.28)" stroke="url(#swm-steel)" stroke-width="0.6"/>',
      '<circle cx="' + f(impulsePos.x) + '" cy="' + f(impulsePos.y) + '" r="0.9" fill="url(#swm-ruby)"/>',
      '<circle cx="0" cy="0" r="2.2" fill="url(#swm-g-balance)"/>',
      '</g>'
    ].join('');
  }

  function mainspringPath() {
    var r0 = 6;
    var r1 = 24;
    var turns = 8;
    var pts = 180;
    var parts = [];
    for (var i = 0; i <= pts; i++) {
      var u = i / pts;
      var r = r0 + (r1 - r0) * u;
      var ang = u * turns * 2 * Math.PI;
      var x = r * Math.cos(ang);
      var y = r * Math.sin(ang);
      parts.push(i === 0 ? 'M' : 'L', f(x), f(y));
    }
    return '<path d="' + parts.join(' ') + '" fill="none" stroke="#9ca3af" stroke-width="0.55" opacity="0.55"/>';
  }

  function ratchetWheelMarkup() {
    var n = 36;
    var r = 16;
    var rRoot = 14.3;
    var a = 360 / n;
    var parts = [];
    var p0 = polar(0, 0, rRoot, 0);
    parts.push('M', f(p0.x), f(p0.y));
    for (var i = 0; i < n; i++) {
      var base = i * a;
      var tip = polar(0, 0, r, base + 0.25 * a);
      var next = polar(0, 0, rRoot, (i + 1) * a);
      parts.push('L', f(tip.x), f(tip.y), 'L', f(next.x), f(next.y));
    }
    parts.push('Z');

    var soleil = [];
    for (var s = 0; s < 24; s++) {
      var pt = polar(0, 0, rRoot - 0.5, s * 15);
      soleil.push('<line x1="0" y1="0" x2="' + f(pt.x) + '" y2="' + f(pt.y) + '" stroke="#ffffff" stroke-width="0.35" opacity="0.06"/>');
    }

    var screws = [];
    for (var k = 0; k < 3; k++) {
      var sc = polar(0, 0, 8, k * 120 + 20);
      screws.push(bluedScrewMarkup(sc.x, sc.y, 1.6, k * 55 + 30));
    }

    return [
      '<g>',
      '<path d="' + parts.join(' ') + '" fill="url(#swm-steel)" stroke="rgba(255,255,255,0.35)" stroke-width="0.35"/>',
      soleil.join(''),
      screws.join(''),
      '<circle cx="0" cy="0" r="2.4" fill="url(#swm-g-barrel)" stroke="#6b4e16" stroke-width="0.35"/>',
      '<line x1="-1.5" y1="-0.8" x2="1.5" y2="0.8" stroke="#1e1b18" stroke-width="0.45"/>',
      '</g>'
    ].join('');
  }

  function bluedScrewMarkup(x, y, r, slotDeg) {
    var rad = r || 1.6;
    var p1 = polar(x, y, rad * 0.78, slotDeg || 35);
    var p2 = polar(x, y, rad * 0.78, (slotDeg || 35) + 180);
    return [
      '<g>',
      '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rad) + '" fill="url(#swm-blue)" stroke="#0f172a" stroke-width="0.28"/>',
      '<line x1="' + f(p1.x) + '" y1="' + f(p1.y) + '" x2="' + f(p2.x) + '" y2="' + f(p2.y) + '" stroke="#07090f" stroke-width="0.42"/>',
      '</g>'
    ].join('');
  }

  function jewelBearingMarkup(x, y) {
    return [
      '<g>',
      '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="2.8" fill="url(#swm-g-center)" stroke="#5c4314" stroke-width="0.3"/>',
      '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="1.8" fill="url(#swm-ruby)"/>',
      '<circle cx="' + f(x - 0.5) + '" cy="' + f(y - 0.6) + '" r="0.5" fill="#ffffff" opacity="0.9"/>',
      '</g>'
    ].join('');
  }

  function bridgeStrokePath(d, w) {
    return [
      '<path d="' + d + '" fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="' + f(w + 0.55) + '" stroke-linecap="round" stroke-linejoin="round"/>',
      '<path d="' + d + '" fill="none" stroke="url(#swm-bridge)" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-linejoin="round"/>',
      '<path d="' + d + '" fill="none" stroke="url(#swm-cotes)" stroke-width="' + f(w - 0.8) + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>'
    ].join('');
  }

  function buildHairspringD(balanceDeg) {
    var r0 = 2.6;
    var r1 = 12;
    var turns = 11;
    var pts = 260;
    var thetaBase = 300 * Math.PI / 180;
    var balRad = balanceDeg * Math.PI / 180;
    var out = [];

    for (var i = 0; i <= pts; i++) {
      var u = i / pts;
      var r = r0 + (r1 - r0) * u;
      var theta = thetaBase - turns * 2 * Math.PI * (1 - u) + balRad * (1 - u);
      var x = r * Math.cos(theta);
      var y = r * Math.sin(theta);
      out.push(i === 0 ? 'M' : 'L', f(x), f(y));
    }
    return out.join(' ');
  }

  function buildDefs() {
    function goldGrad(id, r) {
      return [
        '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f(-r) + '" y1="' + f(-r) + '" x2="' + f(r) + '" y2="' + f(r) + '">',
        '<stop offset="0%" stop-color="#fff3c4"/>',
        '<stop offset="22%" stop-color="#e9c46a"/>',
        '<stop offset="48%" stop-color="#b8892e"/>',
        '<stop offset="62%" stop-color="#f2d27a"/>',
        '<stop offset="100%" stop-color="#8a6420"/>',
        '</linearGradient>'
      ].join('');
    }

    function steelRotGrad(id, r) {
      return [
        '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f(-r) + '" y1="' + f(-r) + '" x2="' + f(r) + '" y2="' + f(r) + '">',
        '<stop offset="0%" stop-color="#f8fafc"/>',
        '<stop offset="35%" stop-color="#94a3b8"/>',
        '<stop offset="62%" stop-color="#e2e8f0"/>',
        '<stop offset="100%" stop-color="#475569"/>',
        '</linearGradient>'
      ].join('');
    }

    return [
      '<defs>',
      goldGrad('swm-g-center', 22),
      goldGrad('swm-g-barrel', 30),
      goldGrad('swm-g-third', 18),
      goldGrad('swm-g-fourth', 21),
      goldGrad('swm-g-balance', 20),
      steelRotGrad('swm-g-escape', 10),
      steelRotGrad('swm-g-pallet', 15),
      '<linearGradient id="swm-steel" x1="0%" y1="0%" x2="100%" y2="100%">',
      '<stop offset="0%" stop-color="#f8fafc"/>',
      '<stop offset="35%" stop-color="#94a3b8"/>',
      '<stop offset="62%" stop-color="#e2e8f0"/>',
      '<stop offset="100%" stop-color="#475569"/>',
      '</linearGradient>',
      '<linearGradient id="swm-bezel" x1="15%" y1="15%" x2="85%" y2="85%">',
      '<stop offset="0%" stop-color="#f9fafb"/>',
      '<stop offset="18%" stop-color="#9ca3af"/>',
      '<stop offset="35%" stop-color="#e5e7eb"/>',
      '<stop offset="55%" stop-color="#374151"/>',
      '<stop offset="75%" stop-color="#d1d5db"/>',
      '<stop offset="100%" stop-color="#6b7280"/>',
      '</linearGradient>',
      '<linearGradient id="swm-bridge" x1="0%" y1="0%" x2="100%" y2="100%">',
      '<stop offset="0%" stop-color="#4b5563"/>',
      '<stop offset="50%" stop-color="#2b3039"/>',
      '<stop offset="100%" stop-color="#1c2027"/>',
      '</linearGradient>',
      '<linearGradient id="swm-cotes-v" x1="0" y1="0" x2="0" y2="1">',
      '<stop offset="0%" stop-color="#3a404b"/>',
      '<stop offset="45%" stop-color="#5a6270"/>',
      '<stop offset="100%" stop-color="#2a2f37"/>',
      '</linearGradient>',
      '<pattern id="swm-cotes" patternUnits="userSpaceOnUse" width="200" height="7" patternTransform="rotate(-28)">',
      '<rect x="0" y="0" width="200" height="7" fill="url(#swm-cotes-v)"/>',
      '</pattern>',
      '<radialGradient id="swm-perl-g" cx="45%" cy="40%" r="55%">',
      '<stop offset="0%" stop-color="#2a2e36"/>',
      '<stop offset="100%" stop-color="#14171c"/>',
      '</radialGradient>',
      '<pattern id="swm-perlage" patternUnits="userSpaceOnUse" width="9" height="9">',
      '<rect width="9" height="9" fill="#14171c"/>',
      '<circle cx="4.5" cy="4.5" r="4.2" fill="url(#swm-perl-g)" opacity="0.9"/>',
      '<circle cx="0" cy="0" r="4.2" fill="url(#swm-perl-g)" opacity="0.6"/>',
      '<circle cx="9" cy="0" r="4.2" fill="url(#swm-perl-g)" opacity="0.6"/>',
      '<circle cx="0" cy="9" r="4.2" fill="url(#swm-perl-g)" opacity="0.6"/>',
      '<circle cx="9" cy="9" r="4.2" fill="url(#swm-perl-g)" opacity="0.6"/>',
      '</pattern>',
      '<radialGradient id="swm-ruby" cx="35%" cy="30%" r="68%">',
      '<stop offset="0%" stop-color="#ffe4e6"/>',
      '<stop offset="22%" stop-color="#fb7185"/>',
      '<stop offset="45%" stop-color="#e11d48"/>',
      '<stop offset="78%" stop-color="#881337"/>',
      '<stop offset="100%" stop-color="#3f0716"/>',
      '</radialGradient>',
      '<radialGradient id="swm-blue" cx="35%" cy="30%" r="65%">',
      '<stop offset="0%" stop-color="#93c5fd"/>',
      '<stop offset="40%" stop-color="#2563eb"/>',
      '<stop offset="100%" stop-color="#1e3a8a"/>',
      '</radialGradient>',
      '<linearGradient id="swm-glare" x1="0%" y1="0%" x2="100%" y2="100%">',
      '<stop offset="0%" stop-color="rgba(255,255,255,0.30)"/>',
      '<stop offset="45%" stop-color="rgba(255,255,255,0)"/>',
      '</linearGradient>',
      '<radialGradient id="swm-ar" cx="50%" cy="50%" r="50%">',
      '<stop offset="68%" stop-color="rgba(147,197,253,0)"/>',
      '<stop offset="100%" stop-color="rgba(147,197,253,0.10)"/>',
      '</radialGradient>',
      '<filter id="swm-shadow" x="-20%" y="-20%" width="140%" height="140%">',
      '<feDropShadow dx="0.6" dy="1.4" stdDeviation="0.9" flood-color="#000" flood-opacity="0.7"/>',
      '</filter>',
      '</defs>'
    ].join('');
  }

  function buildCaseAndRehaut() {
    var ticks = [];
    for (var i = 0; i < 60; i++) {
      var deg = i * 6 - 90;
      var isFive = i % 5 === 0;
      var p1 = polar(CX, CY, 91.2, deg);
      var p2 = polar(CX, CY, isFive ? 86.2 : 88.6, deg);
      ticks.push(
        '<line x1="' + f(p1.x) + '" y1="' + f(p1.y) + '" x2="' + f(p2.x) + '" y2="' + f(p2.y) +
        '" stroke="#e5e7eb" stroke-width="' + (isFive ? '1.2' : '0.6') + '" stroke-linecap="round"/>'
      );
      if (isFive) {
        var lumePos = polar(CX, CY, 85.1, deg);
        ticks.push('<circle cx="' + f(lumePos.x) + '" cy="' + f(lumePos.y) + '" r="0.85" fill="#d9f99d" opacity="0.7"/>');
      }
    }

    return [
      '<g id="swm-case">',
      '<circle cx="100" cy="100" r="99" fill="url(#swm-bezel)"/>',
      '<circle cx="100" cy="100" r="92.5" fill="#0d0f14" stroke="rgba(255,255,255,0.35)" stroke-width="0.6"/>',
      '<circle cx="100" cy="100" r="84" fill="url(#swm-perlage)" stroke="rgba(255,255,255,0.14)" stroke-width="0.5"/>',
      ticks.join(''),
      '</g>'
    ].join('');
  }

  function buildHandsLayer() {
    var hourShape = 'M 97.6 104 L 96.8 84 L 98.2 65 L 100 60 L 101.8 65 L 103.2 84 L 102.4 104 Z';
    var hourLume = 'M 98.9 73 L 100 62.5 L 101.1 73 L 100 74.5 Z';

    var minShape = 'M 98.2 104 L 97.6 74 L 98.6 42 L 100 36 L 101.4 42 L 102.4 74 L 101.8 104 Z';
    var minLume = 'M 99.1 54 L 100 38.8 L 100.9 54 L 100 56 Z';

    return [
      '<g filter="url(#swm-shadow)">',
      '<g id="swm-hand-hour" transform="rotate(0 100 100)">',
      '<path d="' + hourShape + '" fill="rgba(12,14,18,0.55)" stroke="#f1f5f9" stroke-width="1.4" stroke-linejoin="round"/>',
      '<path d="' + hourLume + '" fill="#ecfccb" opacity="0.85"/>',
      '</g>',
      '<g id="swm-hand-minute" transform="rotate(0 100 100)">',
      '<path d="' + minShape + '" fill="rgba(12,14,18,0.55)" stroke="#f1f5f9" stroke-width="1.4" stroke-linejoin="round"/>',
      '<path d="' + minLume + '" fill="#ecfccb" opacity="0.85"/>',
      '</g>',
      '<g id="swm-hand-second" transform="rotate(0 100 100)">',
      '<line x1="100" y1="116" x2="100" y2="22" stroke="#dc2626" stroke-width="0.9" stroke-linecap="round"/>',
      '<circle cx="100" cy="112" r="2.6" fill="none" stroke="#dc2626" stroke-width="1.05"/>',
      '<circle cx="100" cy="30" r="1" fill="#ecfccb"/>',
      '</g>',
      '<circle cx="100" cy="100" r="3.6" fill="url(#swm-steel)" stroke="rgba(255,255,255,0.5)" stroke-width="0.4"/>',
      '<circle cx="99.1" cy="99.1" r="1.1" fill="#ffffff" opacity="0.65"/>',
      '<circle cx="100" cy="100" r="1" fill="#dc2626"/>',
      '</g>'
    ].join('');
  }

  function buildCrystalLayer() {
    var topArc = 'M 38 66 A 74 74 0 0 1 136 35';
    return [
      '<g pointer-events="none">',
      '<circle cx="100" cy="100" r="92" fill="url(#swm-ar)"/>',
      '<ellipse cx="74" cy="60" rx="70" ry="44" transform="rotate(-28 74 60)" fill="url(#swm-glare)"/>',
      '<path d="' + topArc + '" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.35" stroke-linecap="round"/>',
      '<ellipse cx="138" cy="144" rx="24" ry="11" transform="rotate(-32 138 144)" fill="rgba(255,255,255,0.08)"/>',
      '</g>'
    ].join('');
  }

  function buildSkeletonSVG(svgEl) {
    var pos = computeLayout();
    var escapeBaseDeg = GEOM_SPEC.pallet.angle + 180; // 315 deg hacia rueda de escape
    var forkDeg = GEOM_SPEC.balance.angle; // 120 deg hacia volante
    var studPos = polar(0, 0, 12.5, 300);

    var barrelBridgeD = 'M 30 128 Q ' + f(pos.barrel.x - 10) + ' ' + f(pos.barrel.y - 6) + ' ' + f(pos.barrel.x) + ' ' + f(pos.barrel.y) + ' Q ' + f(pos.barrel.x + 14) + ' ' + f(pos.barrel.y - 24) + ' 96 44';
    var trainBridgeD = 'M 162 44 Q ' + f(pos.third.x + 12) + ' ' + f(pos.third.y - 16) + ' ' + f(pos.third.x) + ' ' + f(pos.third.y) + ' L ' + f(pos.fourth.x) + ' ' + f(pos.fourth.y) + ' Q ' + f(pos.fourth.x + 22) + ' ' + f(pos.fourth.y + 4) + ' 180 108';
    var palletBridgeD = 'M 170 140 L ' + f(pos.pallet.x) + ' ' + f(pos.pallet.y);
    var balanceCockD = 'M 78 176 Q ' + f(pos.balance.x - 16) + ' ' + f(pos.balance.y + 22) + ' ' + f(pos.balance.x) + ' ' + f(pos.balance.y);

    var lyrePath = [
      'M ' + f(pos.balance.x - 3.6) + ' ' + f(pos.balance.y - 1.8),
      'C ' + f(pos.balance.x - 4.4) + ' ' + f(pos.balance.y - 3.6) + ', ' + f(pos.balance.x + 4.4) + ' ' + f(pos.balance.y - 3.6) + ', ' + f(pos.balance.x + 3.6) + ' ' + f(pos.balance.y - 1.8),
      'M ' + f(pos.balance.x - 3.6) + ' ' + f(pos.balance.y + 1.8),
      'C ' + f(pos.balance.x - 4.4) + ' ' + f(pos.balance.y + 3.6) + ', ' + f(pos.balance.x + 4.4) + ' ' + f(pos.balance.y + 3.6) + ', ' + f(pos.balance.x + 3.6) + ' ' + f(pos.balance.y + 1.8)
    ].join(' ');

    var markup = [
      buildDefs(),
      buildCaseAndRehaut(),

      // Muelle real estático debajo del tambor del barril
      '<g transform="translate(' + f(pos.barrel.x) + ' ' + f(pos.barrel.y) + ')">',
      mainspringPath(),
      '</g>',

      // Rueda central (minutos) + piñón
      '<g transform="translate(' + f(pos.center.x) + ' ' + f(pos.center.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-center" data-rot>',
      wheel('center', GEOM_SPEC.center.n, GEOM_SPEC.center.r, GEOM_SPEC.center.spokes, 'swm-g-center'),
      pinion(GEOM_SPEC.center.pinN, GEOM_SPEC.center.pinR),
      '</g>',
      '</g>',

      // Tambor del barril
      '<g transform="translate(' + f(pos.barrel.x) + ' ' + f(pos.barrel.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-barrel" data-rot>',
      wheel('barrel', GEOM_SPEC.barrel.n, GEOM_SPEC.barrel.r, GEOM_SPEC.barrel.spokes, 'swm-g-barrel'),
      '</g>',
      '</g>',

      // Tercera rueda (third) + piñón
      '<g transform="translate(' + f(pos.third.x) + ' ' + f(pos.third.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-third" data-rot>',
      wheel('third', GEOM_SPEC.third.n, GEOM_SPEC.third.r, GEOM_SPEC.third.spokes, 'swm-g-third'),
      pinion(GEOM_SPEC.third.pinN, GEOM_SPEC.third.pinR),
      '</g>',
      '</g>',

      // Cuarta rueda (fourth / segundos) + piñón
      '<g transform="translate(' + f(pos.fourth.x) + ' ' + f(pos.fourth.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-fourth" data-rot>',
      wheel('fourth', GEOM_SPEC.fourth.n, GEOM_SPEC.fourth.r, GEOM_SPEC.fourth.spokes, 'swm-g-fourth'),
      pinion(GEOM_SPEC.fourth.pinN, GEOM_SPEC.fourth.pinR),
      '</g>',
      '</g>',

      // Rueda de escape (acero) + piñón
      '<g transform="translate(' + f(pos.escape.x) + ' ' + f(pos.escape.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-escape" data-rot>',
      escapeWheelMarkup(),
      pinion(GEOM_SPEC.escape.pinN, GEOM_SPEC.escape.pinR),
      '</g>',
      '</g>',

      // Áncora suiza (pallet fork)
      '<g transform="translate(' + f(pos.pallet.x) + ' ' + f(pos.pallet.y) + ')" filter="url(#swm-shadow)">',
      '<g id="swm-rot-pallet" data-rot>',
      palletMarkup(escapeBaseDeg, forkDeg),
      '</g>',
      '</g>',

      // Volante (balance wheel) + espiral que respira
      '<g transform="translate(' + f(pos.balance.x) + ' ' + f(pos.balance.y) + ')" filter="url(#swm-shadow)">',
      '<path id="swm-hairspring" d="' + buildHairspringD(0) + '" fill="none" stroke="#c7d2fe" stroke-width="0.32" opacity="0.9"/>',
      '<rect x="' + f(studPos.x - 1.3) + '" y="' + f(studPos.y - 0.9) + '" width="2.6" height="1.8" rx="0.4" transform="rotate(30 ' + f(studPos.x) + ' ' + f(studPos.y) + ')" fill="url(#swm-steel)" stroke="#0f172a" stroke-width="0.25"/>',
      '<g id="swm-rot-balance" data-rot>',
      balanceWheelMarkup(),
      '</g>',
      '</g>',

      // Puentes estáticos, trinquete, grabado, tornillos azulados y joyas
      '<g id="swm-bridges" filter="url(#swm-shadow)">',
      bridgeStrokePath(barrelBridgeD, 9),
      '<circle cx="' + f(pos.barrel.x) + '" cy="' + f(pos.barrel.y) + '" r="11" fill="url(#swm-bridge)" stroke="rgba(226,232,240,0.45)" stroke-width="0.4"/>',
      '<circle cx="' + f(pos.barrel.x) + '" cy="' + f(pos.barrel.y) + '" r="10.4" fill="url(#swm-cotes)" opacity="0.85"/>',
      '<g transform="translate(' + f(pos.barrel.x) + ' ' + f(pos.barrel.y) + ')">',
      ratchetWheelMarkup(),
      '</g>',

      bridgeStrokePath(trainBridgeD, 7),
      bridgeStrokePath(palletBridgeD, 5),

      bridgeStrokePath(balanceCockD, 6),
      '<circle cx="' + f(pos.balance.x) + '" cy="' + f(pos.balance.y) + '" r="6.5" fill="url(#swm-bridge)" stroke="rgba(226,232,240,0.45)" stroke-width="0.4"/>',
      '<circle cx="' + f(pos.balance.x) + '" cy="' + f(pos.balance.y) + '" r="5.9" fill="url(#swm-cotes)" opacity="0.85"/>',
      '<path d="' + lyrePath + '" fill="none" stroke="#e9c46a" stroke-width="0.5" stroke-linecap="round"/>',

      // Placa de grabado abajo a la izquierda
      '<rect x="31" y="140" width="54" height="18" rx="5" fill="url(#swm-bridge)" stroke="rgba(226,232,240,0.35)" stroke-width="0.4"/>',
      '<rect x="31.5" y="140.5" width="53" height="17" rx="4.5" fill="url(#swm-cotes)" opacity="0.85"/>',
      '<text x="58" y="150" text-anchor="middle" font-size="5.2" font-weight="700" letter-spacing="1.2" font-family="system-ui, -apple-system, sans-serif" fill="rgba(226,232,240,0.55)">CROWED</text>',
      '<text x="58" y="155" text-anchor="middle" font-size="3" font-weight="600" letter-spacing="0.45" font-family="system-ui, -apple-system, sans-serif" fill="rgba(226,232,240,0.45)">CAL. KDS-01 · 21 RUBIS</text>',

      // Tornillos azulados en extremos de puentes y placa
      bluedScrewMarkup(34, 125, 1.65, 25),
      bluedScrewMarkup(94, 46, 1.65, 110),
      bluedScrewMarkup(160, 46, 1.6, 55),
      bluedScrewMarkup(178, 106, 1.6, 140),
      bluedScrewMarkup(168, 138, 1.45, 70),
      bluedScrewMarkup(80, 173, 1.6, 15),
      bluedScrewMarkup(35.5, 149, 1.25, 85),
      bluedScrewMarkup(80.5, 149, 1.25, 160),

      // Joyas sobre puentes
      jewelBearingMarkup(pos.third.x, pos.third.y),
      jewelBearingMarkup(pos.fourth.x, pos.fourth.y),
      jewelBearingMarkup(pos.escape.x, pos.escape.y),
      jewelBearingMarkup(pos.pallet.x, pos.pallet.y),
      jewelBearingMarkup(pos.balance.x, pos.balance.y),
      jewelBearingMarkup(pos.barrel.x, pos.barrel.y),
      '</g>',

      buildHandsLayer(),
      buildCrystalLayer()
    ].join('');

    svgEl.innerHTML = markup;
  }

  function easeOutBack(x) {
    var c1 = 1.25;
    var c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function easeInOut(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  var state = {
    svg: null,
    refs: null,
    rafId: null,
    intervalId: null,
    observer: null,
    isIntersecting: true,
    reducedMotion: false,
    started: false,
    calibStartMs: 0,
    calibDurationMs: 1450,
    calibTimerId: null
  };

  function collectRefs(svgEl) {
    return {
      rotCenter: svgEl.querySelector('#swm-rot-center'),
      rotBarrel: svgEl.querySelector('#swm-rot-barrel'),
      rotThird: svgEl.querySelector('#swm-rot-third'),
      rotFourth: svgEl.querySelector('#swm-rot-fourth'),
      rotEscape: svgEl.querySelector('#swm-rot-escape'),
      rotPallet: svgEl.querySelector('#swm-rot-pallet'),
      rotBalance: svgEl.querySelector('#swm-rot-balance'),
      hairspring: svgEl.querySelector('#swm-hairspring'),
      gradCenter: svgEl.querySelector('#swm-g-center'),
      gradBarrel: svgEl.querySelector('#swm-g-barrel'),
      gradThird: svgEl.querySelector('#swm-g-third'),
      gradFourth: svgEl.querySelector('#swm-g-fourth'),
      gradEscape: svgEl.querySelector('#swm-g-escape'),
      gradPallet: svgEl.querySelector('#swm-g-pallet'),
      gradBalance: svgEl.querySelector('#swm-g-balance'),
      handHour: svgEl.querySelector('#swm-hand-hour'),
      handMinute: svgEl.querySelector('#swm-hand-minute'),
      handSecond: svgEl.querySelector('#swm-hand-second')
    };
  }

  function renderFrame(simpleTick) {
    var r = state.refs;
    if (!r) return;

    var now = new Date();
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();
    var ms = simpleTick ? 0 : now.getMilliseconds();
    var calibOffsetSec = 0;
    if (!simpleTick && state.calibStartMs > 0 && typeof performance !== 'undefined') {
      var elapsed = performance.now() - state.calibStartMs;
      if (elapsed >= 0 && elapsed < state.calibDurationMs) {
        var ct = elapsed / state.calibDurationMs;
        var ease = 1 - Math.pow(1 - ct, 4);
        calibOffsetSec = (1 - ease) * 4200;
      } else if (elapsed >= state.calibDurationMs) {
        state.calibStartMs = 0;
      }
    }
    var S = h * 3600 + m * 60 + s + ms / 1000 - calibOffsetSec;
    while (S < 0) S += 86400;

    var Sstep;
    var balance;
    var pallet;

    if (simpleTick) {
      Sstep = S;
      balance = 0;
      pallet = 0;
    } else {
      var k = Math.floor(S * BEAT_HZ);
      var p = S * BEAT_HZ - k;
      Sstep = (k + easeOutBack(Math.min(p / 0.22, 1))) / BEAT_HZ;
      balance = 150 * Math.sin(2 * Math.PI * 2.5 * S);
      var dir = (k % 2 === 0) ? 1 : -1;
      pallet = lerp(-dir * 9, dir * 9, easeInOut(Math.min(p / 0.15, 1)));
    }

    var fourth = (Sstep * 6) % 360;
    var escape = -(Sstep * 60) % 360;
    var third = -(Sstep * 0.8) % 360;
    var center = (Sstep * 0.1) % 360;
    var barrel = -(Sstep / 60) % 360;

    var hourA = ((h % 12) + m / 60 + s / 3600) * 30;
    var minA = (m + s / 60 + ms / 60000) * 6;
    var secA = (Sstep % 60) * 6;

    r.rotCenter.setAttribute('transform', 'rotate(' + center.toFixed(2) + ')');
    r.rotBarrel.setAttribute('transform', 'rotate(' + barrel.toFixed(2) + ')');
    r.rotThird.setAttribute('transform', 'rotate(' + third.toFixed(2) + ')');
    r.rotFourth.setAttribute('transform', 'rotate(' + fourth.toFixed(2) + ')');
    r.rotEscape.setAttribute('transform', 'rotate(' + escape.toFixed(2) + ')');
    r.rotPallet.setAttribute('transform', 'rotate(' + pallet.toFixed(2) + ')');
    r.rotBalance.setAttribute('transform', 'rotate(' + balance.toFixed(2) + ')');

    r.gradCenter.setAttribute('gradientTransform', 'rotate(' + (-center).toFixed(2) + ')');
    r.gradBarrel.setAttribute('gradientTransform', 'rotate(' + (-barrel).toFixed(2) + ')');
    r.gradThird.setAttribute('gradientTransform', 'rotate(' + (-third).toFixed(2) + ')');
    r.gradFourth.setAttribute('gradientTransform', 'rotate(' + (-fourth).toFixed(2) + ')');
    r.gradEscape.setAttribute('gradientTransform', 'rotate(' + (-escape).toFixed(2) + ')');
    r.gradPallet.setAttribute('gradientTransform', 'rotate(' + (-pallet).toFixed(2) + ')');
    r.gradBalance.setAttribute('gradientTransform', 'rotate(' + (-balance).toFixed(2) + ')');

    r.hairspring.setAttribute('d', buildHairspringD(balance));

    r.handHour.setAttribute('transform', 'rotate(' + hourA.toFixed(2) + ' 100 100)');
    r.handMinute.setAttribute('transform', 'rotate(' + minA.toFixed(2) + ' 100 100)');
    r.handSecond.setAttribute('transform', 'rotate(' + secA.toFixed(2) + ' 100 100)');
  }

  function cancelLoops() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.intervalId !== null) {
      clearInterval(state.intervalId);
      state.intervalId = null;
    }
  }

  function tickRaf() {
    if (!state.started || document.visibilityState !== 'visible' || !state.isIntersecting) {
      state.rafId = null;
      return;
    }
    renderFrame(false);
    state.rafId = requestAnimationFrame(tickRaf);
  }

  function syncRunState() {
    cancelLoops();
    if (!state.started || !state.refs) return;
    if (document.visibilityState !== 'visible' || !state.isIntersecting) return;

    if (state.reducedMotion) {
      renderFrame(true);
      state.intervalId = setInterval(function () {
        renderFrame(true);
      }, 1000);
    } else {
      state.rafId = requestAnimationFrame(tickRaf);
    }
  }

  function start() {
    var svgEl = document.getElementById('skeleton-watch-svg');
    if (!svgEl) return;

    if (!state.refs || state.svg !== svgEl) {
      try {
        buildSkeletonSVG(svgEl);
        state.svg = svgEl;
        state.refs = collectRefs(svgEl);
      } catch (err) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[CrowedSkeletonWatch] Error al construir calibre SVG:', err);
        }
        return;
      }
    }

    state.reducedMotion = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

    if (!state.observer && typeof IntersectionObserver === 'function') {
      state.observer = new IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        state.isIntersecting = entries[0].isIntersecting;
        syncRunState();
      });
      state.observer.observe(svgEl);
    }

    state.started = true;
    renderFrame(state.reducedMotion);
    syncRunState();
  }

  function stop() {
    state.started = false;
    cancelLoops();
  }

  document.addEventListener('visibilitychange', syncRunState);

  if (typeof window.matchMedia === 'function') {
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    var onMq = function (e) {
      state.reducedMotion = !!e.matches;
      syncRunState();
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onMq);
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(onMq);
    }
  }

  function triggerCalibrationSpin(delayMs) {
    if (state.reducedMotion) return;
    if (state.calibTimerId) {
      clearTimeout(state.calibTimerId);
      state.calibTimerId = null;
    }
    var fire = function () {
      state.isIntersecting = true;
      if (!state.started) start();
      state.calibStartMs = typeof performance !== 'undefined' ? performance.now() : 0;
      syncRunState();
    };
    if (delayMs && delayMs > 0) {
      state.calibTimerId = setTimeout(fire, delayMs);
    } else {
      fire();
    }
  }

  window.CrowedSkeletonWatch = {
    start: start,
    stop: stop,
    triggerCalibrationSpin: triggerCalibrationSpin
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
