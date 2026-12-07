(function () {
  'use strict';

  var RESERVED_SUBDOMAINS = ['www', 'app', 'negocios', 'contratar', 'business', 'auth', 'hub', 'demo'];

  var scannerState = {
    active: false,
    stream: null,
    videoEl: null,
    canvasEl: null,
    rafId: 0,
    scanTimerId: 0,
    facingMode: 'environment',
    torchSupported: false,
    torchOn: false,
    detector: null,
    detectorChecked: false,
    callbacks: null,
    lastDecodeText: '',
    lastDecodeAt: 0,
    status: 'idle',
    message: ''
  };

  function emitState(status, message) {
    scannerState.status = status;
    scannerState.message = message || '';
    if (scannerState.callbacks && typeof scannerState.callbacks.onStateChange === 'function') {
      scannerState.callbacks.onStateChange({
        status: scannerState.status,
        message: scannerState.message,
        torchSupported: scannerState.torchSupported,
        torchOn: scannerState.torchOn,
        facingMode: scannerState.facingMode
      });
    }
  }

  function isSecureCameraContext() {
    var host = String(window.location.hostname || '').toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return true;
    return Boolean(window.isSecureContext);
  }

  function hasMediaDevicesSupport() {
    return Boolean(
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function'
    );
  }

  function translateCameraError(err) {
    var name = (err && err.name) ? String(err.name) : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return 'Permiso de cámara denegado. Actívalo en tu navegador o sube una foto del QR.';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return 'No detectamos cámara disponible en este dispositivo. Puedes subir una foto del QR.';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return 'Otra aplicación está usando la cámara en este momento.';
    }
    if (name === 'OverconstrainedError') {
      return 'No se pudo iniciar la cámara trasera. Intenta cambiar de cámara.';
    }
    if (name === 'SecurityError') {
      return 'La cámara requiere conexión segura (HTTPS).';
    }
    return 'No se pudo activar la cámara. Usa una foto del QR o entra directo abajo.';
  }

  function getCanvasContext(w, h) {
    if (!scannerState.canvasEl) {
      scannerState.canvasEl = document.createElement('canvas');
    }
    var maxW = 640;
    var scale = w > maxW ? (maxW / w) : 1;
    var cw = Math.max(1, Math.round(w * scale));
    var ch = Math.max(1, Math.round(h * scale));
    if (scannerState.canvasEl.width !== cw) scannerState.canvasEl.width = cw;
    if (scannerState.canvasEl.height !== ch) scannerState.canvasEl.height = ch;
    var ctx = scannerState.canvasEl.getContext('2d', { willReadFrequently: true });
    return { canvas: scannerState.canvasEl, ctx: ctx, width: cw, height: ch };
  }

  function initBarcodeDetector() {
    if (scannerState.detectorChecked) {
      return Promise.resolve(scannerState.detector);
    }
    scannerState.detectorChecked = true;
    if (typeof window.BarcodeDetector !== 'function') {
      return Promise.resolve(null);
    }
    if (typeof window.BarcodeDetector.getSupportedFormats === 'function') {
      return window.BarcodeDetector.getSupportedFormats()
        .then(function (formats) {
          if (Array.isArray(formats) && formats.indexOf('qr_code') !== -1) {
            scannerState.detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          }
          return scannerState.detector;
        })
        .catch(function () {
          try {
            scannerState.detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          } catch (e) {
            scannerState.detector = null;
          }
          return scannerState.detector;
        });
    }
    try {
      scannerState.detector = new window.BarcodeDetector({ formats: ['qr_code'] });
    } catch (e) {
      scannerState.detector = null;
    }
    return Promise.resolve(scannerState.detector);
  }

  function decodeCanvasWithJsQR(ctx, w, h) {
    if (typeof window.jsQR !== 'function') return '';
    try {
      var imgData = ctx.getImageData(0, 0, w, h);
      var code = window.jsQR(imgData.data, w, h, { inversionAttempts: 'dontInvert' });
      return (code && code.data) ? String(code.data).trim() : '';
    } catch (e) {
      return '';
    }
  }

  function handleDetectedText(rawText) {
    var clean = String(rawText || '').trim();
    if (!clean) return;
    var now = Date.now();
    if (clean === scannerState.lastDecodeText && (now - scannerState.lastDecodeAt) < 1800) {
      return;
    }
    scannerState.lastDecodeText = clean;
    scannerState.lastDecodeAt = now;
    if (scannerState.callbacks && typeof scannerState.callbacks.onDetect === 'function') {
      scannerState.callbacks.onDetect(clean, parseQrPayload(clean));
    }
  }

  function scheduleNextFrame() {
    if (!scannerState.active) return;
    scannerState.scanTimerId = setTimeout(function () {
      if (!scannerState.active) return;
      scannerState.rafId = requestAnimationFrame(scanFrameLoop);
    }, 140);
  }

  function scanFrameLoop() {
    if (!scannerState.active || !scannerState.videoEl) return;
    var video = scannerState.videoEl;
    if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
      scheduleNextFrame();
      return;
    }

    if (scannerState.detector) {
      scannerState.detector.detect(video)
        .then(function (codes) {
          if (!scannerState.active) return;
          if (Array.isArray(codes) && codes.length && codes[0].rawValue) {
            handleDetectedText(codes[0].rawValue);
            return;
          }
          var frame = getCanvasContext(video.videoWidth, video.videoHeight);
          if (frame.ctx) {
            frame.ctx.drawImage(video, 0, 0, frame.width, frame.height);
            var fallbackText = decodeCanvasWithJsQR(frame.ctx, frame.width, frame.height);
            if (fallbackText) {
              handleDetectedText(fallbackText);
              return;
            }
          }
          scheduleNextFrame();
        })
        .catch(function () {
          if (!scannerState.active) return;
          var frame = getCanvasContext(video.videoWidth, video.videoHeight);
          if (frame.ctx) {
            frame.ctx.drawImage(video, 0, 0, frame.width, frame.height);
            var text = decodeCanvasWithJsQR(frame.ctx, frame.width, frame.height);
            if (text) {
              handleDetectedText(text);
              return;
            }
          }
          scheduleNextFrame();
        });
      return;
    }

    var box = getCanvasContext(video.videoWidth, video.videoHeight);
    if (box.ctx) {
      box.ctx.drawImage(video, 0, 0, box.width, box.height);
      var decoded = decodeCanvasWithJsQR(box.ctx, box.width, box.height);
      if (decoded) {
        handleDetectedText(decoded);
        return;
      }
    }
    scheduleNextFrame();
  }

  function detectTorchSupport(stream) {
    scannerState.torchSupported = false;
    scannerState.torchOn = false;
    if (!stream || typeof stream.getVideoTracks !== 'function') return;
    var tracks = stream.getVideoTracks();
    if (!tracks.length || typeof tracks[0].getCapabilities !== 'function') return;
    try {
      var caps = tracks[0].getCapabilities();
      if (caps && caps.torch) {
        scannerState.torchSupported = true;
      }
    } catch (e) {}
  }

  function acquireCameraStream(facing) {
    var primary = {
      video: {
        facingMode: { ideal: facing || 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    };
    return navigator.mediaDevices.getUserMedia(primary).catch(function (err) {
      if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError' || err.name === 'SecurityError')) {
        throw err;
      }
      return navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    });
  }

  function stopCameraInternal(silent) {
    scannerState.active = false;
    if (scannerState.rafId) {
      cancelAnimationFrame(scannerState.rafId);
      scannerState.rafId = 0;
    }
    if (scannerState.scanTimerId) {
      clearTimeout(scannerState.scanTimerId);
      scannerState.scanTimerId = 0;
    }
    if (scannerState.stream) {
      try {
        scannerState.stream.getTracks().forEach(function (track) {
          try { track.stop(); } catch (e) {}
        });
      } catch (e) {}
      scannerState.stream = null;
    }
    if (scannerState.videoEl) {
      try {
        scannerState.videoEl.pause();
        scannerState.videoEl.srcObject = null;
      } catch (e) {}
    }
    scannerState.torchSupported = false;
    scannerState.torchOn = false;
    if (!silent) {
      emitState('idle', 'Cámara pausada');
    }
  }

  function start(videoEl, callbacks) {
    stopCameraInternal(true);
    scannerState.videoEl = videoEl || null;
    scannerState.callbacks = callbacks || null;

    if (!videoEl) {
      emitState('error', 'No se encontró el visor de cámara.');
      return Promise.resolve(false);
    }

    if (!isSecureCameraContext()) {
      emitState('unsupported', 'La cámara en vivo requiere conexión segura (HTTPS). Sube una foto del QR o entra directo abajo.');
      return Promise.resolve(false);
    }

    if (!hasMediaDevicesSupport()) {
      emitState('unsupported', 'Este navegador no permite acceso directo a cámara. Sube una foto del QR o entra directo abajo.');
      return Promise.resolve(false);
    }

    emitState('starting', 'Activando cámara...');

    return Promise.all([
      initBarcodeDetector(),
      acquireCameraStream(scannerState.facingMode)
    ])
      .then(function (res) {
        var stream = res[1];
        if (!scannerState.videoEl || scannerState.videoEl !== videoEl) {
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
          return false;
        }
        scannerState.stream = stream;
        scannerState.active = true;
        detectTorchSupport(stream);

        videoEl.playsInline = true;
        videoEl.muted = true;
        videoEl.setAttribute('playsinline', '');
        videoEl.setAttribute('muted', '');
        videoEl.srcObject = stream;

        var playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {});
        }

        emitState('live', 'Apunta al código QR de la mesa o perfil');
        scheduleNextFrame();
        return true;
      })
      .catch(function (err) {
        stopCameraInternal(true);
        emitState('error', translateCameraError(err));
        return false;
      });
  }

  function toggleTorch() {
    if (!scannerState.active || !scannerState.stream || !scannerState.torchSupported) {
      return Promise.resolve(false);
    }
    var tracks = scannerState.stream.getVideoTracks();
    if (!tracks.length || typeof tracks[0].applyConstraints !== 'function') {
      return Promise.resolve(false);
    }
    var nextVal = !scannerState.torchOn;
    return tracks[0].applyConstraints({ advanced: [{ torch: nextVal }] })
      .then(function () {
        scannerState.torchOn = nextVal;
        emitState(scannerState.status, scannerState.message);
        return nextVal;
      })
      .catch(function () {
        scannerState.torchSupported = false;
        scannerState.torchOn = false;
        emitState(scannerState.status, scannerState.message);
        return false;
      });
  }

  function switchCamera() {
    scannerState.facingMode = scannerState.facingMode === 'environment' ? 'user' : 'environment';
    if (scannerState.videoEl) {
      return start(scannerState.videoEl, scannerState.callbacks);
    }
    return Promise.resolve(false);
  }

  function decodeImageElement(imgEl, width, height) {
    return initBarcodeDetector().then(function (detector) {
      if (detector) {
        return detector.detect(imgEl)
          .then(function (codes) {
            if (Array.isArray(codes) && codes.length && codes[0].rawValue) {
              return String(codes[0].rawValue).trim();
            }
            var frame = getCanvasContext(width, height);
            if (frame.ctx) {
              frame.ctx.drawImage(imgEl, 0, 0, frame.width, frame.height);
              return decodeCanvasWithJsQR(frame.ctx, frame.width, frame.height);
            }
            return '';
          })
          .catch(function () {
            var frame = getCanvasContext(width, height);
            if (frame.ctx) {
              frame.ctx.drawImage(imgEl, 0, 0, frame.width, frame.height);
              return decodeCanvasWithJsQR(frame.ctx, frame.width, frame.height);
            }
            return '';
          });
      }
      var box = getCanvasContext(width, height);
      if (box.ctx) {
        box.ctx.drawImage(imgEl, 0, 0, box.width, box.height);
        return decodeCanvasWithJsQR(box.ctx, box.width, box.height);
      }
      return '';
    });
  }

  function decodeImageFile(file) {
    if (!file) return Promise.resolve({ raw: '', parsed: { type: 'unknown', raw: '' } });

    return new Promise(function (resolve) {
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          decodeImageElement(img, img.naturalWidth || img.width || 640, img.naturalHeight || img.height || 640)
            .then(function (rawText) {
              var clean = String(rawText || '').trim();
              resolve({
                raw: clean,
                parsed: clean ? parseQrPayload(clean) : { type: 'unknown', raw: '' }
              });
            });
        };
        img.onerror = function () {
          resolve({ raw: '', parsed: { type: 'unknown', raw: '' } });
        };
        img.src = String(reader.result || '');
      };
      reader.onerror = function () {
        resolve({ raw: '', parsed: { type: 'unknown', raw: '' } });
      };
      reader.readAsDataURL(file);
    });
  }

  function cleanSlug(raw) {
    var clean = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (clean === 'escandon-main') return 'escandon';
    return clean;
  }

  function extractSubdomainFromUrlHost(host) {
    var h = String(host || '').toLowerCase();
    if (!h.endsWith('.crowed.app')) {
      return '';
    }
    var parts = h.split('.');
    if (parts.length === 3) {
      var sub = cleanSlug(parts[0]);
      if (sub && RESERVED_SUBDOMAINS.indexOf(sub) === -1) {
        return sub;
      }
    }
    return '';
  }

  function isTrustedCrowedHost(host) {
    var h = String(host || '').toLowerCase();
    var currentHost = String((typeof window !== 'undefined' && window.location && window.location.hostname) || '').toLowerCase();
    return Boolean(
      h === 'crowed.app' ||
      h === 'www.crowed.app' ||
      h.endsWith('.crowed.app') ||
      h.endsWith('.pages.dev') ||
      h === 'localhost' ||
      h === '127.0.0.1' ||
      (currentHost && h === currentHost)
    );
  }

  function parseQrPayload(rawText) {
    var raw = String(rawText || '').trim();
    if (!raw) return { type: 'unknown', raw: '' };

    // 1. Perfil directo (@usuario) o código Passport (CRW-123456)
    if (/^@[a-z0-9_.-]{3,30}$/i.test(raw)) {
      return { type: 'friend', query: raw.toLowerCase(), raw: raw };
    }
    if (/^crw[-_ ]?\d{4,8}$/i.test(raw)) {
      return { type: 'friend', query: raw.toUpperCase().replace(/\s+/g, '-'), raw: raw };
    }

    // 2. URLs (completas o tipo crowed.app/@usuario)
    var maybeUrl = raw;
    if (!/^https?:\/\//i.test(maybeUrl) && /^[a-z0-9.-]+\.[a-z]{2,}(\/|\?|$)/i.test(maybeUrl)) {
      maybeUrl = 'https://' + maybeUrl;
    }

    if (/^https?:\/\//i.test(maybeUrl)) {
      try {
        var u = new URL(maybeUrl);
        var host = (u.hostname || '').toLowerCase();
        if (!isTrustedCrowedHost(host)) {
          return { type: 'unknown', raw: raw };
        }
        var subSlug = extractSubdomainFromUrlHost(host);
        var qSlug = cleanSlug(
          u.searchParams.get('restaurante') ||
          u.searchParams.get('r') ||
          u.searchParams.get('tenant') ||
          u.searchParams.get('sucursal') ||
          ''
        );
        var table = (u.searchParams.get('mesa') || '').trim();
        var mode = (u.searchParams.get('modo') || u.searchParams.get('mode') || '').trim().toLowerCase();
        var invite = (u.searchParams.get('invita') || u.searchParams.get('invite') || '').trim();
        var friendParam = (u.searchParams.get('amigo') || u.searchParams.get('u') || u.searchParams.get('user') || '').trim();

        if (friendParam) {
          return {
            type: 'friend',
            query: friendParam.indexOf('@') === 0 || /^crw-/i.test(friendParam) ? friendParam : ('@' + friendParam),
            raw: raw
          };
        }

        var pathTrim = (u.pathname || '').replace(/^\/+|\/+$/g, '');
        if (pathTrim.indexOf('@') === 0) {
          return { type: 'friend', query: pathTrim.split('/')[0], raw: raw };
        }
        if (/^crw[-_]?\d{4,8}$/i.test(pathTrim)) {
          return { type: 'friend', query: pathTrim.toUpperCase(), raw: raw };
        }

        if (qSlug || subSlug) {
          return {
            type: 'restaurant',
            slug: qSlug || subSlug,
            table: table,
            mode: mode,
            invite: invite,
            raw: raw
          };
        }

        if (table || mode || invite) {
          return {
            type: 'restaurant',
            slug: 'escandon',
            table: table,
            mode: mode,
            invite: invite,
            raw: raw
          };
        }

        return { type: 'unknown', raw: raw };
      } catch (e) {}
    }

    // 3. Atajos de texto corto: "escandon:4", "escandon/mesa/4", "mesa 4", "mesa:4", "escandon"
    var slashMatch = raw.match(/^([a-z0-9_-]{2,32})\/mesa\/([a-z0-9 _-]{1,24})$/i);
    if (slashMatch) {
      return {
        type: 'restaurant',
        slug: cleanSlug(slashMatch[1]) || 'escandon',
        table: slashMatch[2].trim(),
        mode: 'dine_in',
        invite: '',
        raw: raw
      };
    }

    var colonMatch = raw.match(/^([a-z0-9_-]{2,32}):([a-z0-9 _-]{1,24})$/i);
    if (colonMatch) {
      var left = cleanSlug(colonMatch[1]);
      var right = colonMatch[2].trim();
      if (left === 'mesa') {
        return {
          type: 'restaurant',
          slug: 'escandon',
          table: right,
          mode: 'dine_in',
          invite: '',
          raw: raw
        };
      }
      return {
        type: 'restaurant',
        slug: left || 'escandon',
        table: right,
        mode: 'dine_in',
        invite: '',
        raw: raw
      };
    }

    var mesaOnly = raw.match(/^mesa\s+([a-z0-9_-]{1,16})$/i);
    if (mesaOnly) {
      return {
        type: 'restaurant',
        slug: 'escandon',
        table: mesaOnly[1].trim(),
        mode: 'dine_in',
        invite: '',
        raw: raw
      };
    }

    if (/^[a-z0-9_-]{3,28}$/i.test(raw) && raw.indexOf('.') === -1) {
      return {
        type: 'restaurant',
        slug: cleanSlug(raw),
        table: '',
        mode: '',
        invite: '',
        raw: raw
      };
    }

    return { type: 'unknown', raw: raw };
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && scannerState.active) {
        stopCameraInternal(false);
      }
    });
  }

  window.CrowedScanner = {
    start: start,
    stop: function () { stopCameraInternal(true); },
    toggleTorch: toggleTorch,
    switchCamera: switchCamera,
    decodeImageFile: decodeImageFile,
    parseQrPayload: parseQrPayload,
    getState: function () {
      return {
        active: scannerState.active,
        status: scannerState.status,
        message: scannerState.message,
        torchSupported: scannerState.torchSupported,
        torchOn: scannerState.torchOn,
        facingMode: scannerState.facingMode
      };
    }
  };
})();
