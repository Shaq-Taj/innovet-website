/* InnoVet homepage intro (3D).
   A flag-colored bald eagle, built as a real-time 3D model with three.js, enters from the far left,
   flies right across the screen in one smooth arc, and barrel-rolls in toward the viewer, slamming
   into the V of the logo.
   The impact (flash, shake, shockwave, stars) opens the page outward from the V.
   - Plays on a fresh visit to the homepage (not when arriving from another page on this site).
     Add ?intro to the address to force it (for testing).
   - Skipped for people who set "reduce motion", and if WebGL or three.js is unavailable.
   - Any click, tap or key press (or the "Skip intro" button) ends it immediately.
   - The overlay is decorative; the page underneath stays in the accessibility tree.
   Needs three.js (r128, loaded by index.html after this file); the animation starts once the page's
   scripts have loaded. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fromSite = false;
  try { fromSite = document.referrer && new URL(document.referrer).origin === location.origin && !/[?&]intro\b/.test(location.search); } catch (e) {}
  if (reduce || fromSite || !document.body) return;

  var NAVY = '#14245C', RED = '#B22234';

  var css = '' +
    '#iv-intro{position:fixed;inset:0;z-index:9999;background:#fff;overflow:hidden;cursor:pointer;' +
      '-webkit-mask-image:radial-gradient(circle at var(--mx,50%) var(--my,50%),transparent var(--mr,0px),#000 calc(var(--mr,0px) + 1px));' +
      'mask-image:radial-gradient(circle at var(--mx,50%) var(--my,50%),transparent var(--mr,0px),#000 calc(var(--mr,0px) + 1px));}' +
    '#iv-intro .iv-i-stage{position:absolute;inset:0;will-change:transform}' +
    '#iv-intro .iv-i-logo{position:absolute;left:50%;top:50%;width:min(620px,82vw);height:auto;transform:translate(-50%,-50%);opacity:0;transition:opacity .7s ease}' +
    '#iv-intro .iv-i-gl{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '#iv-intro .iv-i-trail{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}' +
    '#iv-intro .iv-i-speed{position:absolute;inset:0;opacity:0;pointer-events:none}' +
    '#iv-intro .iv-i-flash{position:absolute;width:640px;height:640px;margin:-320px 0 0 -320px;border-radius:50%;opacity:0;pointer-events:none;' +
      'background:radial-gradient(circle,#fff 0,rgba(255,255,255,.95) 16%,rgba(214,226,255,.55) 32%,rgba(255,255,255,0) 62%)}' +
    '#iv-intro .iv-i-ring{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border:4px solid ' + RED + ';border-radius:50%;opacity:0;pointer-events:none}' +
    '#iv-intro .iv-i-ring.go{animation:ivRing .8s cubic-bezier(.1,.7,.3,1) forwards}' +
    '#iv-intro .iv-i-ring.r2.go{animation-delay:.08s;border-color:#2E4E8C}' +
    '#iv-intro .iv-i-ring.r3.go{animation-delay:.16s;border-color:#fff;border-width:6px}' +
    '@keyframes ivRing{0%{transform:scale(.5);opacity:1}100%{transform:scale(14);opacity:0;border-width:1px}}' +
    '#iv-intro .iv-i-burst{position:absolute;width:0;height:0;pointer-events:none}' +
    '#iv-intro .iv-i-spark{position:absolute;left:-9px;top:-9px;width:18px;height:18px;opacity:0}' +
    '#iv-intro .iv-i-burst.go .iv-i-spark{animation:ivSpark .8s cubic-bezier(.1,.75,.3,1) var(--d) forwards}' +
    '@keyframes ivSpark{0%{transform:translate(0,0) scale(.3) rotate(0);opacity:1}70%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1) rotate(200deg);opacity:0}}' +
    '#iv-intro .iv-i-logo.pop{animation:ivPop .6s cubic-bezier(.2,1.8,.4,1)}' +
    '@keyframes ivPop{0%{transform:translate(-50%,-50%) scale(.94);filter:drop-shadow(0 0 0 rgba(178,34,52,0))}' +
      '35%{transform:translate(-50%,-50%) scale(1.1);filter:drop-shadow(0 0 22px rgba(178,34,52,.55))}' +
      '100%{transform:translate(-50%,-50%) scale(1);filter:drop-shadow(0 0 0 rgba(178,34,52,0))}}' +
    '#iv-intro .iv-i-skip{position:absolute;right:20px;bottom:20px;z-index:2;font:600 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:' + NAVY + ';' +
      'background:#fff;border:2px solid ' + NAVY + ';border-radius:999px;padding:10px 18px;cursor:pointer}' +
    '#iv-intro .iv-i-skip:focus-visible{outline:3px solid ' + RED + ';outline-offset:3px}' +
    'html.iv-intro-on{overflow:hidden}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var SEG = 44, segs = '', i;
  for (i = 0; i < SEG; i++) segs += '<path class="r" fill="none" stroke="' + RED + '" stroke-linecap="round"/><path class="b" fill="none" stroke="#2E4E8C" stroke-linecap="round"/>';
  var burst = '';
  for (i = 0; i < 16; i++) {
    var ba = i / 16 * Math.PI * 2 + 0.2, bd = 90 + (i % 3) * 50;
    burst += '<svg class="iv-i-spark" viewBox="-10 -10 20 20" style="--dx:' + (Math.cos(ba) * bd).toFixed(0) + 'px;--dy:' + (Math.sin(ba) * bd).toFixed(0) + 'px;--d:' + (i % 4) * 30 + 'ms">' +
      '<polygon points="0,-9 2.6,-2.8 9,-2.8 3.9,1.2 5.6,8 0,4 -5.6,8 -3.9,1.2 -9,-2.8 -2.6,-2.8" fill="' + [RED, NAVY, '#fff', '#2E4E8C'][i % 4] + '" stroke="' + NAVY + '" stroke-width="' + (i % 4 === 2 ? 1.4 : 0) + '"/></svg>';
  }

  var ov = document.createElement('div');
  ov.id = 'iv-intro';
  ov.innerHTML =
    '<div class="iv-i-stage" aria-hidden="true">' +
      '<img class="iv-i-logo" src="assets/innovet-logo.png" width="720" height="140" alt="">' +
      '<div class="iv-i-speed"></div>' +
      '<svg class="iv-i-trail" focusable="false">' + segs + '</svg>' +
      '<canvas class="iv-i-gl"></canvas>' +
      '<div class="iv-i-flash"></div>' +
      '<span class="iv-i-ring"></span><span class="iv-i-ring r2"></span><span class="iv-i-ring r3"></span>' +
      '<div class="iv-i-burst">' + burst + '</div>' +
    '</div>' +
    '<button type="button" class="iv-i-skip">Skip intro</button>';
  document.body.insertBefore(ov, document.body.firstChild);
  document.documentElement.classList.add('iv-intro-on');

  var stage = ov.querySelector('.iv-i-stage'), logo = ov.querySelector('.iv-i-logo'), canvas = ov.querySelector('.iv-i-gl'),
      speed = ov.querySelector('.iv-i-speed'), flash = ov.querySelector('.iv-i-flash'), rings = ov.querySelectorAll('.iv-i-ring'),
      burstEl = ov.querySelector('.iv-i-burst'), trailSvg = ov.querySelector('.iv-i-trail'),
      redSegs = trailSvg.querySelectorAll('.r'), blueSegs = trailSvg.querySelectorAll('.b'), skipBtn = ov.querySelector('.iv-i-skip');

  var done = false, raf = 0, renderer = null;

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('keydown', onKey, true);
    document.documentElement.classList.remove('iv-intro-on');
    var hadFocus = ov.contains(document.activeElement);
    ov.remove(); style.remove();
    if (renderer) { try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} }
    if (hadFocus) { var s = document.querySelector('.skip, a[href], button'); if (s) s.focus({ preventScroll: true }); }
  }
  function onKey(e) { if (e.key === 'Tab') return; e.preventDefault(); finish(); }
  var onResize = function () {};
  ov.addEventListener('click', finish);
  skipBtn.addEventListener('click', function (e) { e.stopPropagation(); finish(); });
  document.addEventListener('keydown', onKey, true);
  setTimeout(finish, 11000); /* never block the page */

  /* ---------------------------------------------------------------- helpers */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /* ---------------------------------------------------------------- 3D */
  function run() {
    if (done) return;
    var T3 = window.THREE;
    if (!T3) return finish();
    try {
      renderer = new T3.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) { return finish(); }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T3.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T3.PCFSoftShadowMap;
    renderer.setClearColor(0xffffff, 0);

    function col(hex) { return new T3.Color(hex).convertSRGBToLinear(); }

    var scene = new T3.Scene();
    scene.fog = new T3.Fog(0xffffff, 26, 60);
    var camera = new T3.PerspectiveCamera(40, 1, 0.1, 200);

    scene.add(new T3.HemisphereLight(col('#ffffff'), col('#AEB9D6'), 0.95));
    var sun = new T3.DirectionalLight(0xffffff, 1.25);
    sun.position.set(5, 16, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    var sc = sun.shadow.camera; sc.left = -20; sc.right = 20; sc.top = 20; sc.bottom = -20; sc.near = 1; sc.far = 60;
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    var rim = new T3.DirectionalLight(col('#DDE6FF'), 0.55);
    rim.position.set(-8, 4, -10);
    scene.add(rim);

    var ground = new T3.Mesh(new T3.PlaneGeometry(240, 240), new T3.ShadowMaterial({ opacity: 0.13 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -3.6; ground.receiveShadow = true;
    scene.add(ground);

    /* drifting motes give the camera moves parallax */
    var motePos = new Float32Array(220 * 3);
    for (i = 0; i < 220; i++) { motePos[i * 3] = (Math.random() - 0.5) * 44; motePos[i * 3 + 1] = -3 + Math.random() * 13; motePos[i * 3 + 2] = -28 + Math.random() * 36; }
    var moteGeo = new T3.BufferGeometry(); moteGeo.setAttribute('position', new T3.BufferAttribute(motePos, 3));
    var motes = new T3.Points(moteGeo, new T3.PointsMaterial({ color: col('#8FA2CF'), size: 0.07, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(motes);

    /* ---------------- eagle model (original) ----------------
       Local frame: forward +X, up +Y, wings along +Z / -Z. Flight feathers and tail alternate red and
       white (the stripes); coverts, shoulders and back are blue with white stars; white head, yellow beak. */
    var DS = T3.DoubleSide;
    var M = {
      red: new T3.MeshStandardMaterial({ color: col('#B8233A'), roughness: 0.55, side: DS }),
      white: new T3.MeshStandardMaterial({ color: col('#E8ECF5'), roughness: 0.62, side: DS }),
      blue: new T3.MeshStandardMaterial({ color: col('#1E3C8C'), roughness: 0.5, side: DS }),
      blue2: new T3.MeshStandardMaterial({ color: col('#2B52A8'), roughness: 0.5, side: DS }),
      navy: new T3.MeshStandardMaterial({ color: col('#14245C'), roughness: 0.5, side: DS }),
      head: new T3.MeshStandardMaterial({ color: col('#FBFCFF'), roughness: 0.75 }),
      beak: new T3.MeshStandardMaterial({ color: col('#F2B227'), roughness: 0.32 }),
      beakTip: new T3.MeshStandardMaterial({ color: col('#C98710'), roughness: 0.35 }),
      iris: new T3.MeshStandardMaterial({ color: col('#F5C542'), roughness: 0.2 }),
      pupil: new T3.MeshStandardMaterial({ color: col('#0B1020'), roughness: 0.1 }),
      star: new T3.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, emissive: col('#ffffff'), emissiveIntensity: 0.25, side: DS })
    };

    /* body texture: navy with white stars */
    var tc = document.createElement('canvas'); tc.width = 256; tc.height = 128;
    var g2 = tc.getContext('2d'); g2.fillStyle = '#1E3C8C'; g2.fillRect(0, 0, 256, 128);
    function star2d(x, y, r) { g2.beginPath(); for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.4 : r; g2.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g2.closePath(); g2.fill(); }
    g2.fillStyle = '#fff';
    for (var sy = 0; sy < 4; sy++) for (var sx = 0; sx < 8; sx++) star2d(16 + sx * 32 + (sy % 2) * 16, 16 + sy * 32, 7);
    var bodyTex = new T3.CanvasTexture(tc); bodyTex.encoding = T3.sRGBEncoding; bodyTex.wrapS = bodyTex.wrapT = T3.RepeatWrapping; bodyTex.repeat.set(2, 1);
    M.body = new T3.MeshStandardMaterial({ map: bodyTex, roughness: 0.55 });

    var geoCache = {};
    function featherGeo(len, w) {
      var key = len.toFixed(2) + ':' + w.toFixed(2);
      if (geoCache[key]) return geoCache[key];
      var s = new T3.Shape();
      s.moveTo(0, -w / 2);
      s.bezierCurveTo(len * 0.3, -w * 0.64, len * 0.8, -w * 0.56, len, 0);
      s.bezierCurveTo(len * 0.8, w * 0.56, len * 0.3, w * 0.64, 0, w / 2);
      s.lineTo(0, -w / 2);
      var g = new T3.ShapeGeometry(s, 10), p = g.attributes.position;
      for (var k = 0; k < p.count; k++) {
        var x = p.getX(k), y = p.getY(k), u = 2 * y / w;
        p.setZ(k, 0.16 * w * (1 - u * u) - 0.05 * len * (x / len) * (x / len)); /* arched, tip droops */
      }
      g.rotateX(-Math.PI / 2); g.computeVertexNormals();
      return (geoCache[key] = g);
    }
    var starGeo = (function () {
      var s = new T3.Shape(), r = 1;
      for (var k = 0; k < 10; k++) { var a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.4 : r; if (k) s.lineTo(rr * Math.cos(a), rr * Math.sin(a)); else s.moveTo(rr * Math.cos(a), rr * Math.sin(a)); }
      var g = new T3.ShapeGeometry(s); g.rotateX(-Math.PI / 2); return g;
    })();
    function mesh(geo, mat, parent) { var m = new T3.Mesh(geo, mat); m.castShadow = true; parent.add(m); return m; }
    var edgeCache = {}, LINE = {};
    function edgeMat(mat) {
      var c = mat === M.red ? '#6E0E1C' : mat === M.white ? '#7F8CAE' : '#0B163D';
      return LINE[c] || (LINE[c] = new T3.LineBasicMaterial({ color: col(c) }));
    }
    function feather(parent, x, y, z, len, w, yaw, droop, mat) {
      var geo = featherGeo(len, w), m = mesh(geo, mat, parent);
      var ek = geo.uuid;
      m.add(new T3.LineSegments(edgeCache[ek] || (edgeCache[ek] = new T3.EdgesGeometry(geo, 20)), edgeMat(mat)));
      m.position.set(x, y, z); m.rotation.set(0, yaw, -droop);
      return m;
    }
    function starAt(parent, x, y, z, r) { var m = new T3.Mesh(starGeo, M.star); m.position.set(x, y, z); m.scale.setScalar(r); m.rotation.y = Math.PI / 2; parent.add(m); }

    var ARM = 0.95, HAND = 0.62;
    function makeWing() {
      var shoulder = new T3.Group(); shoulder.position.set(0.14, 0.1, 0.2);
      var bone = mesh(new T3.CylinderGeometry(0.06, 0.045, ARM, 12), M.blue, shoulder);
      bone.rotation.x = Math.PI / 2; bone.position.set(0.04, 0, ARM / 2);
      var k, n;
      for (n = 0; n < 11; n++) {
        k = n / 10;
        feather(shoulder, 0.02, -0.012 - 0.002 * n, 0.05 + k * (ARM - 0.06), 0.8 - 0.07 * k + (n % 2) * 0.03, 0.21, Math.PI + 0.05 + 0.16 * k, 0.05, n % 2 ? M.white : M.red);
      }
      for (n = 0; n < 11; n++) { k = n / 10; feather(shoulder, 0.04, 0.022, 0.05 + k * (ARM - 0.06), 0.44, 0.23, Math.PI + 0.05 + 0.16 * k, 0.03, M.blue); }
      for (n = 0; n < 11; n++) { k = n / 10; feather(shoulder, 0.08, 0.042, 0.05 + k * (ARM - 0.06), 0.26, 0.21, Math.PI + 0.05 + 0.16 * k, 0.02, M.blue2); }
      for (n = 1; n < 11; n += 2) starAt(shoulder, -0.16, 0.07, 0.05 + n / 10 * (ARM - 0.06), 0.045);
      var wrist = new T3.Group(); wrist.position.set(0.04, 0, ARM); shoulder.add(wrist);
      var hb = mesh(new T3.CylinderGeometry(0.045, 0.03, HAND, 10), M.blue, wrist);
      hb.rotation.x = Math.PI / 2; hb.position.set(-0.02, 0, HAND / 2);
      for (n = 8; n >= 0; n--) {
        k = n / 8;
        feather(wrist, -0.06 * k, -0.012 - 0.002 * n, k * HAND, 0.84 + 0.4 * Math.sin(k * Math.PI * 0.82), 0.18 - 0.05 * k, Math.PI + 0.26 + 1.08 * Math.pow(k, 1.1), 0.07 + 0.06 * k, n % 2 ? M.red : M.white);
      }
      for (n = 8; n >= 0; n--) { k = n / 8; feather(wrist, -0.03 * k, 0.022, k * HAND, 0.4 - 0.08 * k, 0.19, Math.PI + 0.26 + 1.08 * Math.pow(k, 1.1), 0.03, M.blue); }
      starAt(wrist, -0.15, 0.06, 0.18, 0.042); starAt(wrist, -0.12, 0.06, 0.45, 0.038);
      var tip = new T3.Object3D(); tip.position.set(-0.5, 0, HAND + 0.82); wrist.add(tip);
      return { shoulder: shoulder, wrist: wrist, tip: tip };
    }

    var bird = new T3.Group(), model = new T3.Group();
    bird.add(model); scene.add(bird);
    var body = mesh(new T3.SphereGeometry(1, 40, 28), M.body, model); body.scale.set(0.78, 0.27, 0.3);
    var neck = mesh(new T3.SphereGeometry(1, 32, 24), M.head, model); neck.scale.set(0.3, 0.22, 0.24); neck.position.set(0.52, 0.05, 0);
    var headG = new T3.Group(); headG.position.set(0.6, 0.06, 0); model.add(headG);
    var head = mesh(new T3.SphereGeometry(1, 32, 24), M.head, headG); head.scale.set(0.27, 0.21, 0.2); head.position.set(0.16, 0.02, 0);
    var beak = mesh(new T3.ConeGeometry(0.08, 0.28, 20), M.beak, headG); beak.rotation.z = -Math.PI / 2 - 0.12; beak.position.set(0.52, 0.0, 0); beak.scale.set(1, 1, 0.85);
    var hook = mesh(new T3.SphereGeometry(1, 16, 12), M.beakTip, headG); hook.scale.set(0.05, 0.06, 0.04); hook.position.set(0.63, -0.04, 0);
    var jaw = mesh(new T3.ConeGeometry(0.05, 0.2, 14), M.beak, headG); jaw.rotation.z = -Math.PI / 2 + 0.1; jaw.position.set(0.47, -0.05, 0);
    [1, -1].forEach(function (sgn) {
      var ir = mesh(new T3.SphereGeometry(0.036, 16, 12), M.iris, headG); ir.position.set(0.3, 0.07, 0.15 * sgn);
      var pu = mesh(new T3.SphereGeometry(0.02, 12, 10), M.pupil, headG); pu.position.set(0.318, 0.074, 0.178 * sgn);
      var brow = mesh(new T3.BoxGeometry(0.16, 0.03, 0.06), M.head, headG); brow.position.set(0.3, 0.115, 0.13 * sgn); brow.rotation.set(0.25 * sgn, 0, -0.32);
    });
    var tail = new T3.Group(); tail.position.set(-0.66, 0.03, 0); model.add(tail);
    for (i = 0; i < 9; i++) { var tk = i / 8 - 0.5; feather(tail, 0, 0.002 * i, tk * 0.12, 0.78 - Math.abs(tk) * 0.12, 0.18, Math.PI + tk * 0.95, -0.05, i % 2 ? M.white : M.red); }
    [1, -1].forEach(function (sgn) {
      var leg = mesh(new T3.CylinderGeometry(0.035, 0.03, 0.26, 10), M.beak, model); leg.rotation.z = Math.PI / 2 - 0.2; leg.position.set(-0.36, -0.2, 0.09 * sgn);
    });
    var wL = makeWing(); model.add(wL.shoulder);
    var mirror = new T3.Group(); mirror.scale.z = -1; model.add(mirror);
    var wR = makeWing(); mirror.add(wR.shoulder);
    var SPAN = 2 * (0.2 + ARM + HAND + 0.8);
    /* fixed points off each wing end for the vapor trails (they follow banking and the roll, not the flapping) */
    var trailL = new T3.Object3D(), trailR = new T3.Object3D();
    trailL.position.set(-0.45, 0.05, 2.15); trailR.position.set(-0.45, 0.05, -2.15); model.add(trailL); model.add(trailR);

    /* wing pose: elev = raise angle, lag = extra hand angle, fold = hand swept back, sweep = whole wing swept back */
    var cur = { elev: 0.1, lag: 0, fold: 0, sweep: 0 };
    function applyPose(p, bankBias) {
      [[wL, 1], [wR, -1]].forEach(function (w) {
        var e = p.elev + (w[1] > 0 ? bankBias : -bankBias);
        w[0].shoulder.rotation.set(-e, -p.sweep, 0);
        w[0].wrist.rotation.set(-p.lag, -p.fold, 0);
      });
    }
    function toward(p, k) { cur.elev = lerp(cur.elev, p.elev, k); cur.lag = lerp(cur.lag, p.lag, k); cur.fold = lerp(cur.fold, p.fold, k); cur.sweep = lerp(cur.sweep, p.sweep, k); }

    /* ---------------- scene layout, paths ---------------- */
    var W, H, aspect, vfov, V, V0, Vh, endScale, sizeK, birdCurve, camCurve, tgtCurve;
    var VX = 0.628, VY = 0.36; /* the V inside the logo artwork, as fractions of the 720 x 140 image */
    var CAM_END = new T3.Vector3(0, 0, 10);
    function V3(a) { return new T3.Vector3(a[0], a[1], a[2]); }

    function layout() {
      W = window.innerWidth; H = window.innerHeight; aspect = W / H;
      renderer.setSize(W, H, false);
      vfov = clamp(2 * Math.atan(Math.tan(26 * Math.PI / 180) / Math.min(aspect, 1.3)) * 180 / Math.PI, 40, 70);
      camera.fov = vfov; camera.aspect = aspect; camera.updateProjectionMatrix();
      sizeK = clamp(aspect / 1.5, 0.65, 1);
      var r = logo.getBoundingClientRect();
      var vx = r.left + r.width * VX, vy = r.top + r.height * VY;
      var halfH = 10 * Math.tan(vfov * Math.PI / 360), halfW = halfH * aspect;
      var nx = vx / W * 2 - 1, ny = -(vy / H * 2 - 1);
      V0 = new T3.Vector3(nx * halfW, ny * halfH, 0);           /* the V on the logo plane */
      V = new T3.Vector3(nx * halfW * 0.5, ny * halfH * 0.5, 5); /* same screen point, halfway to the camera: the impact point */
      V.px = { x: vx, y: vy };
      Vh = r.height * 0.62 * (2 * halfH * 0.5 / H);              /* V height in world units at the impact depth */
      endScale = (6 * Vh) / SPAN; /* wingspan at impact = 6x the V's height, so it hits big */
      birdCurve = new T3.CatmullRomCurve3([
        [-19, 1.6, -3], [-11, 2.2, -2.2], [-4.5, 2.0, -0.8],    /* enters from far left, flying right in profile */
        [V.x - 1.6, V.y + 1.1, 2.4], [V.x, V.y, 5]               /* arcs in toward the viewer, barrel-rolling into the V */
      ].map(V3), false, 'centripetal');
      camCurve = new T3.CatmullRomCurve3([[-1.2, 0.8, 12.5], [-0.5, 0.4, 11], CAM_END.toArray()].map(V3));
      tgtCurve = new T3.CatmullRomCurve3([[-1.5, 0.8, -1], [-0.6, 0.4, -0.5], [0, 0, 0]].map(V3));
    }
    onResize = function () { layout(); };
    window.addEventListener('resize', onResize);

    /* bird speed profile: brisk entrance, slower through the loop, accelerating dive */
    var NS = 400, cum = [0];
    for (i = 1; i <= NS; i++) {
      var tt = i / NS;
      cum.push(cum[i - 1] + 1 + 0.7 * smooth(0.55, 1, tt));
    }
    function birdU(t) { var f = clamp(t, 0, 1) * NS, j = Math.min(Math.floor(f), NS - 1); return lerp(cum[j], cum[j + 1], f - j) / cum[NS]; }

    var FLY = 3000, IMPACT_HOLD = 260, REVEAL = 720;
    var t0 = 0, last = 0, phase = 0, bank = 0, roll = 0, prevV = null, impactAt = 0, revealAt = 0;
    var histT = [], histB = [];
    var tmpA = new T3.Vector3(), tmpB = new T3.Vector3(), up = new T3.Vector3(0, 1, 0), mtx = new T3.Matrix4(), qRoll = new T3.Quaternion(), xAx = new T3.Vector3(1, 0, 0);

    function orient(pos, vel, dt) {
      var x = vel.clone().normalize(), z = new T3.Vector3().crossVectors(x, up);
      if (z.lengthSq() < 1e-4) z.set(0, 0, 1);
      z.normalize();
      var y = new T3.Vector3().crossVectors(z, x);
      /* bank into turns: roll toward the side the path is curving to */
      if (prevV) {
        var acc = x.clone().sub(prevV).multiplyScalar(1000 / Math.max(dt, 8));
        bank = lerp(bank, clamp(Math.atan(acc.dot(z) * 1.3), -1.25, 1.25), 0.2);
      }
      prevV = x;
      mtx.makeBasis(x, y, z);
      bird.quaternion.setFromRotationMatrix(mtx);
      qRoll.setFromAxisAngle(xAx, bank + roll);
      bird.quaternion.multiply(qRoll);
      bird.position.copy(pos);
      headG.rotation.y = -bank * 0.35; /* look into the turn */
      return x;
    }

    function project(obj, out) {
      obj.getWorldPosition(out); out.project(camera);
      return [(out.x + 1) / 2 * W, (1 - out.y) / 2 * H];
    }
    /* trail points are low-pass filtered, then drawn as quadratic curves through segment midpoints */
    function pushSmooth(hist, p, w) {
      var prev = hist[hist.length - 1];
      hist.push(prev ? [lerp(prev[0], p[0], 0.45), lerp(prev[1], p[1], 0.45), w] : [p[0], p[1], w]);
      if (hist.length > SEG + 3) hist.shift();
    }
    function mid(a, b) { return ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); }
    function drawTrail(hist, segEls, alpha) {
      for (var j = 0; j < SEG; j++) {
        var a = hist[hist.length - 1 - j], b = hist[hist.length - 2 - j], c = hist[hist.length - 3 - j], el = segEls[j];
        if (!a || !b || !c || alpha <= 0) { el.setAttribute('d', ''); continue; }
        var k = 1 - j / SEG;
        el.setAttribute('d', 'M' + mid(a, b) + ' Q' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + ' ' + mid(b, c));
        el.setAttribute('stroke-width', (5 * k * a[2] + 0.4).toFixed(2));
        el.setAttribute('stroke-opacity', (0.6 * k * alpha).toFixed(3));
      }
    }

    function setSpeedLines(o, now) {
      if (o <= 0.01) { speed.style.opacity = 0; return; }
      var a = (now / 7) % 360;
      speed.style.background = 'repeating-conic-gradient(from ' + a.toFixed(1) + 'deg at ' + V.px.x + 'px ' + V.px.y + 'px,rgba(20,36,92,0) 0deg 6.6deg,rgba(20,36,92,.55) 6.6deg 6.9deg,rgba(178,34,52,0) 6.9deg 13.4deg,rgba(178,34,52,.5) 13.4deg 13.7deg)';
      var m = 'radial-gradient(circle at ' + V.px.x + 'px ' + V.px.y + 'px,transparent ' + (22 + 14 * (1 - o)) + 'vmin,#000 80vmin)';
      speed.style.webkitMaskImage = m; speed.style.maskImage = m;
      speed.style.opacity = (o * 0.32).toFixed(3);
    }

    function impact(now) {
      impactAt = now;
      flash.style.left = V.px.x + 'px'; flash.style.top = V.px.y + 'px';
      if (flash.animate) flash.animate([{ opacity: 1, transform: 'scale(.25)' }, { opacity: 0.9, transform: 'scale(.9)', offset: 0.25 }, { opacity: 0, transform: 'scale(1.8)' }], { duration: 520, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
      for (var j = 0; j < rings.length; j++) { rings[j].style.left = V.px.x + 'px'; rings[j].style.top = V.px.y + 'px'; rings[j].classList.add('go'); }
      burstEl.style.left = V.px.x + 'px'; burstEl.style.top = V.px.y + 'px'; burstEl.classList.add('go');
      logo.classList.add('pop');
    }

    function frame(now) {
      if (done) return;
      if (!t0) { t0 = now; last = now; }
      var t = now - t0, dt = Math.min(now - last, 50); last = now;
      var T = Math.min(t / FLY, 1);

      /* camera: dolly and crane between the three viewpoints, softly following the bird */
      var uc = easeInOut(clamp(T / 0.8, 0, 1));
      camCurve.getPointAt(uc, camera.position);
      var target = tgtCurve.getPointAt(uc, tmpB.clone());

      if (!impactAt) {
        roll = Math.PI * 2 * easeInOut(clamp((T - 0.62) / 0.3, 0, 1)); /* barrel roll into the V */
        var u = birdU(T);
        var pos = birdCurve.getPointAt(u), ahead = birdCurve.getPointAt(Math.min(u + 0.002, 1)), vel;
        if (u > 0.998) vel = pos.clone().sub(birdCurve.getPointAt(u - 0.002)); else vel = ahead.sub(pos);
        var fwd = orient(pos, vel, dt);
        var follow = 0.12 * (1 - smooth(0.45, 0.78, T));
        target.lerp(pos, follow);
        model.scale.setScalar(lerp(1.1 * sizeK, endScale, smooth(0.55, 1, T)));

        /* wings */
        var climb = fwd.y;
        if (T > 0.975) {            /* flare: wings thrown wide and forward to brake into the V */
          toward({ elev: 0.42, lag: 0.3, fold: -0.2, sweep: -0.22 }, 0.35);
        } else if (T > 0.6) {       /* wings held wide and steady through the barrel roll */
          toward({ elev: 0.14, lag: 0.04, fold: 0.15, sweep: 0.12 }, 0.08);
        } else {
          var gliding = climb < -0.22;
          phase += dt * 2 * Math.PI * (gliding ? 1.4 : 3.6 + 1.6 * Math.max(climb, 0)) / 1000;
          var amp = gliding ? 0.12 : 0.72 + 0.25 * Math.max(climb, 0);
          toward({ elev: 0.12 + amp * Math.sin(phase), lag: amp * 0.55 * Math.sin(phase - 0.9), fold: gliding ? 0.1 : 0.55 * Math.max(0, Math.cos(phase + 0.35)), sweep: gliding ? 0.12 : 0.1 * Math.max(0, Math.cos(phase + 0.35)) }, 0.6);
        }
        applyPose(cur, bank * 0.15);

        logo.style.opacity = T > 0.35 ? '1' : '0';
        setSpeedLines(smooth(0.82, 0.99, T), now);
        if (T >= 1) impact(now);
      } else {
        /* impact: the bird is driven into the V, the stage shakes, then the page opens from the V */
        var k = (now - impactAt) / 190;
        model.scale.setScalar(endScale * Math.max(0, 1 - k) * (1 + 0.25 * Math.sin(Math.min(k, 1) * Math.PI)));
        bird.position.lerpVectors(V, V0, easeOut(Math.min(k, 1))); /* sucked into the V */
        bird.rotateX(0.25);
        if (k >= 1) bird.visible = false;
        setSpeedLines(1 - (now - impactAt) / 220, now);
        var sk = Math.max(0, 1 - (now - impactAt) / 480), amp2 = 16 * sk * sk;
        stage.style.transform = 'translate(' + ((Math.random() - 0.5) * amp2).toFixed(1) + 'px,' + ((Math.random() - 0.5) * amp2).toFixed(1) + 'px)';
        if (now - impactAt > IMPACT_HOLD) {
          if (!revealAt) { revealAt = now; ov.style.setProperty('--mx', V.px.x + 'px'); ov.style.setProperty('--my', V.px.y + 'px'); }
          var q = Math.min((now - revealAt) / REVEAL, 1);
          var far = Math.hypot(Math.max(V.px.x, W - V.px.x), Math.max(V.px.y, H - V.px.y));
          ov.style.setProperty('--mr', (far * easeInOut(q) * 1.02).toFixed(1) + 'px');
          if (q >= 1) return finish();
        }
      }
      /* camera energy: handheld sway, roll with the bird's banks, field of view widens with speed.
         All of it settles out before impact so the bird lands exactly on the V. */
      var settle = impactAt ? 0 : 1 - smooth(0.7, 0.9, T);
      camera.lookAt(target);
      camera.rotateZ(-bank * 0.12 * settle);
      var spd = (birdU(Math.min(T + 0.01, 1)) - birdU(T)) * 100;
      var fov = vfov * (1 + 0.08 * clamp(spd - 0.9, 0, 1) * settle);
      if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      motes.rotation.y += dt * 0.00002;

      /* vapor trails from both wingtips, projected to the screen */
      if (bird.visible) {
        var dist = camera.position.distanceTo(bird.position), wk = model.scale.x * 10 / Math.max(dist, 1);
        var a1 = project(trailL, tmpA), a2 = project(trailR, tmpA);
        pushSmooth(histT, a1, wk); pushSmooth(histB, a2, wk);
      }
      var ta = impactAt ? 0 : 1 - smooth(0.9, 0.98, T);
      drawTrail(histT, redSegs, ta); drawTrail(histB, blueSegs, ta);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }

    layout();
    applyPose(cur, 0);
    raf = requestAnimationFrame(frame);
  }

  function ready() { if (logo.complete) run(); else { logo.addEventListener('load', run); logo.addEventListener('error', finish); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
