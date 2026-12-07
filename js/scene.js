/* Haramain Recordings — particle scene.
   Makkah: the Kaaba with the circular rows of the mataf turning in tawaf (counter-clockwise from above).
   Madinah: the same rows unroll into straight saffs facing the qibla wall and its mihrab.
   One draw call of points, WebGL1, additive light. Exposes window.HScene. */
(function () {
  'use strict';
  var TAU = Math.PI * 2;

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var VS = [
    'precision highp float;',
    'attribute vec3 aA; attribute vec3 aB; attribute vec4 aCA; attribute vec4 aCB; attribute vec4 aR;',
    'uniform mat4 uProj; uniform mat4 uView;',
    'uniform float uTime; uniform float uMorph; uniform float uIntro; uniform float uLevel; uniform float uPR; uniform float uSize; uniform float uScale; uniform float uStill; uniform float uMode;',
    'varying vec4 vC;',
    'float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }',
    'vec3 rotY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }',
    'void main(){',
    '  float d = aR.x; float g = aR.z;',
    '  float m = clamp((uMorph - d * .38) / .62, 0., 1.);',
    '  float e = ease(m);',
    '  vec3 a = aA;',
    '  if (aR.w != 0.) a = rotY(a, uTime * aR.w * (1. - uStill));',
    '  vec3 p = mix(a, aB, e);',
    '  float arc = sin(3.14159 * e);',
    '  vec3 dir = normalize(vec3(sin(d * 91.7), .55 + fract(d * 13.1), cos(d * 57.3)));',
    '  p += dir * arc * (.5 + 1.5 * fract(d * 7.7));',
    '  float ii = ease(clamp((uIntro - d * .45) / .55, 0., 1.));',
    '  vec3 far = vec3(sin(d * 123.4) * 16., 5. + fract(d * 45.6) * 9., cos(d * 77.7) * 16.);',
    '  p = mix(far, p, ii);',
    '  float wv = 0.;',
    '  if (g > 1.5 && g < 2.5) {',
    '    float k = mix(length(aA.xz), (aB.z + 3.) * 1.15, e);',
    '    wv = sin(k * 2.1 - uTime * 2.6) * .5 + .5;',
    '    p.y += wv * uLevel * .16;',
    '  }',
    '  if (g < .5) { p += vec3(sin(uTime * .13 + d * 40.), sin(uTime * .11 + d * 20.) * .6, cos(uTime * .12 + d * 30.)) * .35 * (1. - uStill); }',
    '  vec4 mv = uView * vec4(p, 1.);',
    '  gl_Position = uProj * mv;',
    '  vec4 c = mix(aCA, aCB, e);',
    '  float tw = g < .5 ? .6 + .4 * sin(uTime * 1.3 + d * 60.) : 1.;',
    '  float b = c.a * (1. + wv * uLevel * 1.1) * ii * tw;',
    '  gl_PointSize = max(1., uSize * (.55 + aR.y * .9) * uPR * uScale / -mv.z);',
    '  vec3 col = c.rgb;',
    '  if (uMode > .5) {',
    '    float gd = smoothstep(.42, .58, c.r - c.b);',
    '    float gr = smoothstep(.05, .15, c.g - c.r);',
    '    float bl = smoothstep(.06, .12, c.b - c.r);',
    '    vec3 ink = mix(vec3(.07, .09, .2), vec3(.04, .24, .14), gr);',
    '    ink = mix(ink, vec3(.015, .016, .022), bl);',
    '    col = mix(ink, vec3(.64, .44, .12), gd);',
    '    b = min(1., b * (g < .5 ? .45 : (g > 1.5 && g < 2.5 ? 1.4 : 1.2)));',
    '  }',
    '  vC = vec4(col, b);',
    '}'
  ].join('\n');

  var SVS = [
    'precision highp float;',
    'attribute vec3 aP; attribute float aShade;',
    'uniform mat4 uProj; uniform mat4 uView; uniform float uSink;',
    'varying float vS;',
    'void main(){ vec3 p = aP; p.y *= uSink; vS = aShade; gl_Position = uProj * uView * vec4(p, 1.); }'
  ].join('\n');
  var SFS = [
    'precision mediump float;',
    'varying float vS; uniform float uA;',
    'void main(){ vec3 c = vec3(.018, .019, .03) + vec3(.03, .03, .045) * vS; gl_FragColor = vec4(c * uA, uA); }'
  ].join('\n');

  var FS = [
    'precision mediump float;',
    'varying vec4 vC;',
    'void main(){',
    '  vec2 q = gl_PointCoord - .5;',
    '  float r = dot(q, q) * 4.;',
    '  float a = exp(-r * 3.2) - .04;',
    '  if (a <= 0.) discard;',
    '  gl_FragColor = vec4(vC.rgb * a * vC.a, a * vC.a);',
    '}'
  ].join('\n');

  /* ---------- geometry ---------- */
  function build(scale) {
    var R = rng(1448);
    var list = [];
    function P(ax, ay, az, bx, by, bz, ca, cb, group, w) {
      list.push([ax, ay, az, bx, by, bz, ca[0], ca[1], ca[2], ca[3], cb[0], cb[1], cb[2], cb[3], R(), R(), group, w || 0]);
    }
    var n = function (k) { return Math.max(60, Math.round(k * scale)); };

    /* Madinah: points on a pointed arch outline (x0 centre, z plane, width w, spring height hs, apex H) */
    function archPt(t, x0, z, w, hs, H) {
      // t in [0,1): left jamb, left curve, right curve, right jamb
      var L = hs, C = (H - hs) * 1.25, tot = 2 * L + 2 * C, s = t * tot, x, y;
      if (s < L) { x = -w / 2; y = s; }
      else if (s < L + C) {
        var u = (s - L) / C; // quadratic from (-w/2,hs) ctrl (-w/2, hs+(H-hs)*.78) to (0,H)
        var cx = -w / 2, cy = hs + (H - hs) * .78;
        x = (1 - u) * (1 - u) * (-w / 2) + 2 * (1 - u) * u * cx + u * u * 0;
        y = (1 - u) * (1 - u) * hs + 2 * (1 - u) * u * cy + u * u * H;
      } else if (s < L + 2 * C) {
        var v = (s - L - C) / C;
        var cx2 = w / 2, cy2 = hs + (H - hs) * .78;
        x = (1 - v) * (1 - v) * 0 + 2 * (1 - v) * v * cx2 + v * v * (w / 2);
        y = (1 - v) * (1 - v) * H + 2 * (1 - v) * v * cy2 + v * v * hs;
      } else { x = w / 2; y = hs - (s - L - 2 * C); }
      return [x0 + x, y, z];
    }

    /* Group 1: the Kaaba <-> the qibla wall with its mihrab */
    var NK = n(3600);
    var kW = 1.0, kD = .9, kH = 2.15;
    var GOLD = [1.0, .78, .38], EDGE = [.98, .9, .74], FACE = [.55, .55, .7], SILVER = [.92, .95, 1.0];
    var kaaba = [];
    for (var i = 0; i < NK; i++) {
      var r = R(), x, y, z, c;
      if (r < .5) { // vertical faces
        var f = Math.floor(R() * 4), u = R() * 2 - 1, h = R() * kH;
        if (f === 0) { x = u * kW; z = kD; } else if (f === 1) { x = u * kW; z = -kD; } else if (f === 2) { x = kW; z = u * kD; } else { x = -kW; z = u * kD; }
        y = h; c = [FACE[0], FACE[1], FACE[2], .16];
      } else if (r < .62) { // vertical edges and top edges
        var e = Math.floor(R() * 8), t = R();
        if (e < 4) { x = (e & 1 ? 1 : -1) * kW; z = (e & 2 ? 1 : -1) * kD; y = t * kH; }
        else if (e < 6) { x = (t * 2 - 1) * kW; z = (e === 4 ? 1 : -1) * kD; y = kH; }
        else { x = (e === 6 ? 1 : -1) * kW; z = (t * 2 - 1) * kD; y = kH; }
        c = [EDGE[0], EDGE[1], EDGE[2], .5];
      } else if (r < .79) { // the belt (hizam)
        var f2 = Math.floor(R() * 4), u2 = R() * 2 - 1, yy = 1.43 + R() * .15;
        if (f2 === 0) { x = u2 * kW; z = kD; } else if (f2 === 1) { x = u2 * kW; z = -kD; } else if (f2 === 2) { x = kW; z = u2 * kD; } else { x = -kW; z = u2 * kD; }
        y = yy; c = [GOLD[0], GOLD[1], GOLD[2], .95];
      } else if (r < .86) { // door, left of centre on the front face
        x = -.62 + R() * .38; y = .34 + R() * .72; z = kD + .01; c = [GOLD[0], GOLD[1], GOLD[2], .8];
      } else if (r < .885) { // the Black Stone corner
        var a = R() * TAU, rr = R() * .06;
        x = -kW + Math.cos(a) * rr * .4; y = .26 + Math.sin(a) * rr; z = kD + .02; c = [SILVER[0], SILVER[1], SILVER[2], 1.0];
      } else { // roof
        x = (R() * 2 - 1) * kW; z = (R() * 2 - 1) * kD; y = kH; c = [FACE[0], FACE[1], FACE[2], .14];
      }
      kaaba.push([x, y, z, c]);
    }
    var WALLZ = -2.7, WG = [.72, .92, .78], MG = [1.0, .8, .42];
    for (i = 0; i < NK; i++) {
      var q = R(), bx, by, bz, cb;
      if (q < .3) { // wall surface
        bx = (R() * 2 - 1) * 6.8; by = R() * 3.5; bz = WALLZ + (R() - .5) * .05; cb = [WG[0], WG[1], WG[2], .1];
      } else if (q < .6) { // mihrab: three nested arches
        var s = [1, .8, .62][Math.floor(R() * 3)];
        var ap = archPt(R(), 0, WALLZ + .04, 1.7 * s, 1.55 * s, 2.75 * s);
        bx = ap[0]; by = ap[1]; bz = ap[2]; cb = [MG[0], MG[1], MG[2], s === 1 ? .95 : .7];
      } else if (q < .68) { // glow inside the niche
        var ap2 = archPt(R(), 0, WALLZ + .02, .95 * R(), .85, 1.65);
        bx = ap2[0] * .9; by = ap2[1] * R(); bz = WALLZ + .03; cb = [MG[0], MG[1], MG[2], .34];
      } else if (q < .92) { // arcade of small arches either side
        var k = Math.floor(R() * 8), side = k < 4 ? -1 : 1, xi = [1.95, 3.15, 4.35, 5.55][k % 4] * side;
        var ap3 = archPt(R(), xi, WALLZ + .03, .92, 1.15, 1.82);
        bx = ap3[0]; by = ap3[1]; bz = ap3[2]; cb = [WG[0], WG[1], WG[2], .5];
      } else { // cornice line
        bx = (R() * 2 - 1) * 6.8; by = 3.5; bz = WALLZ; cb = [WG[0], WG[1], WG[2], .42];
      }
      var ka = kaaba[i];
      P(ka[0], ka[1], ka[2], bx, by, bz, ka[3], cb, 1, 0);
    }

    /* Group 2: rings of the mataf <-> straight saffs (ring i unrolls into row i) */
    var RINGS = 24, PER = Math.round(n(9000) / RINGS);
    for (var ri = 0; ri < RINGS; ri++) {
      var rad = 2.05 + ri * .31;
      var w = ri < 11 ? .16 * (1 - ri / 15) : 0; // inner rings walk in tawaf
      var fa = ri / (RINGS - 1);
      var colA = [1.0, .93 - fa * .08, .8 - fa * .15, .5 - fa * .26];
      var rowZ = -2.0 + ri * .3;
      var colB = [.86, 1.0, .92, .44 - fa * .16];
      for (var k2 = 0; k2 < PER; k2++) {
        var th = (k2 + R() * .6) / PER * TAU;
        var rj = rad + (R() - .5) * .07;
        var ax = Math.cos(th) * rj, az = Math.sin(th) * rj;
        var bx2 = ((k2 + .5) / PER - .5) * 11.6 + (R() - .5) * .03;
        var bz2 = rowZ + (R() - .5) * .04;
        P(ax, .02 + R() * .03, az, bx2, .02 + R() * .03, bz2, colA, colB, 2, w);
      }
    }

    /* Group 3: minarets */
    var NM = n(1600), per = Math.floor(NM / 4);
    var mkPos = [[-8.6, -6.4, 1.15], [8.6, -6.4, 1.15], [-11.4, .4, 1.05], [11.4, .4, 1.05]];
    var mdPos = [[-3.2, -3.4, .95], [3.2, -3.4, .95], [-7.9, -4.6, .88], [7.9, -4.6, .88]];
    function minaret(t) { // returns local point and brightness
      var z = R(), a2 = R() * TAU, h, rr2, b = .3;
      if (z < .55) { h = R() * 3.9; rr2 = .17; }
      else if (z < .7) { h = 2.4 + (R() < .5 ? 0 : 1.3); rr2 = .3 + R() * .04; b = .75; }
      else if (z < .88) { h = 3.9 + R() * 1.3; rr2 = .11; }
      else if (z < .97) { var u3 = R(); h = 5.2 + u3 * .55; rr2 = .13 * (1 - u3); b = .55; }
      else { h = 5.85 + R() * .2; rr2 = .02; b = 1.0; }
      return [Math.cos(a2) * rr2, h, Math.sin(a2) * rr2, b, h > 5.8];
    }
    for (var mi = 0; mi < 4; mi++) {
      for (var j = 0; j < per; j++) {
        var lp = minaret();
        var A = mkPos[mi], B = mdPos[mi];
        var tipA = lp[4] ? GOLD : [.82, .86, 1.0], tipB = lp[4] ? MG : [.84, 1.0, .9];
        P(A[0] + lp[0] * A[2], lp[1] * A[2], A[1] + lp[2] * A[2], B[0] + lp[0] * B[2], lp[1] * B[2], B[1] + lp[2] * B[2],
          [tipA[0], tipA[1], tipA[2], lp[3] * .7], [tipB[0], tipB[1], tipB[2], lp[3] * .7], 3, 0);
      }
    }

    /* Group 0: night air */
    var ND = n(1200);
    for (i = 0; i < ND; i++) {
      var dx = (R() * 2 - 1) * 15, dy = .4 + R() * 8.5, dz = -11 + R() * 19;
      P(dx, dy, dz, dx, dy, dz, [1.0, .86, .6, .13], [.8, 1.0, .74, .12], 0, 0);
    }

    var N = list.length;
    var buf = new Float32Array(N * 18);
    for (i = 0; i < N; i++) buf.set(list[i], i * 18);
    return { buf: buf, count: N };
  }

  /* ---------- math ---------- */
  function perspective(fov, aspect, near, far, sx, sy) {
    var f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, -sx, -sy, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(e, c) {
    var zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    var zl = Math.hypot(zx, zy, zz); zx /= zl; zy /= zl; zz /= zl;
    var xx = zz, xy = 0, xz = -zx; // up (0,1,0) x z
    var xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xz /= xl;
    var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * e[0] + xy * e[1] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1]);
  }

  /* ---------- scene ---------- */
  var S = {
    gl: null, canvas: null, ok: false, running: false, raf: 0, t0: 0, last: 0, time: 0,
    morph: 0, morphTo: 0, morphFrom: 0, morphT: 1, intro: 0, level: 0, levelTarget: 0,
    scroll: 0, px: 0, py: 0, pxs: 0, pys: 0, still: false, wantRun: false, count: 0, pr: 1, mode: 'dark'
  };

  function compile(gl, type, src) {
    var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  }

  function init(canvas, opts) {
    opts = opts || {};
    S.canvas = canvas;
    S.still = !!opts.still;
    var gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: true, powerPreference: 'high-performance' });
    if (!gl) return false;
    S.gl = gl;
    try {
      var prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog);
      var small = Math.min(window.innerWidth, window.innerHeight) < 560;
      var weak = (navigator.hardwareConcurrency || 4) <= 4;
      var g = build(small || weak ? .68 : 1);
      S.count = g.count;
      var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, g.buf, gl.STATIC_DRAW);
      var stride = 18 * 4;
      [['aA', 3, 0], ['aB', 3, 3], ['aCA', 4, 6], ['aCB', 4, 10], ['aR', 4, 14]].forEach(function (a) {
        var loc = gl.getAttribLocation(prog, a[0]);
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, a[1], gl.FLOAT, false, stride, a[2] * 4);
      });
      S.u = {};
      ['uProj', 'uView', 'uTime', 'uMorph', 'uIntro', 'uLevel', 'uPR', 'uSize', 'uScale', 'uStill', 'uMode'].forEach(function (n) { S.u[n] = gl.getUniformLocation(prog, n); });
      S.prog = prog; S.vb = vb;
      S.attrs = ['aA', 'aB', 'aCA', 'aCB', 'aR'].map(function (n) { return gl.getAttribLocation(prog, n); });
      // the solid Kaaba: five dark faces, drawn first so the rings behind it are hidden
      var sp = gl.createProgram();
      gl.attachShader(sp, compile(gl, gl.VERTEX_SHADER, SVS));
      gl.attachShader(sp, compile(gl, gl.FRAGMENT_SHADER, SFS));
      gl.linkProgram(sp);
      var X = .985, Z = .885, H = 2.12, q = [];
      function quad(a, b, c, d, sh) { [a, b, c, a, c, d].forEach(function (v) { q.push(v[0], v[1], v[2], sh); }); }
      quad([-X, 0, Z], [X, 0, Z], [X, H, Z], [-X, H, Z], 1.0);
      quad([X, 0, -Z], [-X, 0, -Z], [-X, H, -Z], [X, H, -Z], .2);
      quad([X, 0, Z], [X, 0, -Z], [X, H, -Z], [X, H, Z], .55);
      quad([-X, 0, -Z], [-X, 0, Z], [-X, H, Z], [-X, H, -Z], .7);
      quad([-X, H, Z], [X, H, Z], [X, H, -Z], [-X, H, -Z], .35);
      var sb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(q), gl.STATIC_DRAW);
      S.sp = sp; S.sb = sb; S.sn = q.length / 4;
      S.su = { uProj: gl.getUniformLocation(sp, 'uProj'), uView: gl.getUniformLocation(sp, 'uView'), uSink: gl.getUniformLocation(sp, 'uSink'), uA: gl.getUniformLocation(sp, 'uA') };
      S.sa = [gl.getAttribLocation(sp, 'aP'), gl.getAttribLocation(sp, 'aShade')];
      gl.enable(gl.BLEND);
      S.ok = true;
    } catch (err) { console.warn('scene', err); S.ok = false; return false; }
    S.morph = S.morphTo = opts.city === 'md' ? 1 : 0;
    S.mode = opts.mode === 'light' ? 'light' : 'dark';
    S.intro = S.still ? 1 : 0;
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', function (e) {
      S.px = (e.clientX / window.innerWidth) * 2 - 1; S.py = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (S.wantRun) start(); });
    return true;
  }

  function resize() {
    if (!S.ok) return;
    var w = window.innerWidth, h = window.innerHeight;
    S.pr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.6 : 1.75);
    S.canvas.width = Math.round(w * S.pr); S.canvas.height = Math.round(h * S.pr);
    S.gl.viewport(0, 0, S.canvas.width, S.canvas.height);
    S.w = w; S.h = h;
  }

  function frame(now) {
    S.raf = requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - (S.last || now)) / 1000); S.last = now;
    if (!S.still) S.time += dt;
    // morph progress (linear 0..1 over 2.6s, staggered and eased in the shader)
    if (S.morphT < 1) {
      S.morphT = Math.min(1, S.morphT + dt / (S.still ? .35 : 2.6));
      S.morph = S.morphFrom + (S.morphTo - S.morphFrom) * S.morphT;
    }
    if (S.intro < 1) S.intro = Math.min(1, S.intro + dt / 2.8);
    S.level += (S.levelTarget - S.level) * Math.min(1, dt * 9);
    S.pxs += (S.px - S.pxs) * Math.min(1, dt * 2.2);
    S.pys += (S.py - S.pys) * Math.min(1, dt * 2.2);

    var gl = S.gl, w = S.w, h = S.h, aspect = w / h;
    var fov = 40 * Math.PI / 180;
    var hfov = 2 * Math.atan(Math.tan(fov / 2) * aspect), wide = aspect > 1.05;
    var dist = Math.max(12.5, Math.min(wide ? 26 : 19.5, 8.6 / Math.tan(hfov / 2)));
    var m = S.morph;
    var elev = (20 + S.scroll * 46 - S.pys * 3 + m * 2) * Math.PI / 180;
    var az = (S.still ? 0 : Math.sin(S.time * .05) * 5 + S.pxs * 7) * Math.PI / 180;
    var tx = 0, ty = .95 + m * .55, tz = -m * .9;
    var eye = [tx + Math.sin(az) * Math.cos(elev) * dist, ty + Math.sin(elev) * dist, tz + Math.cos(az) * Math.cos(elev) * dist];
    var sxT = S.shiftT != null && wide ? S.shiftT : (wide ? .3 : 0);
    S.sxv = S.sxv == null ? sxT : S.sxv + (sxT - S.sxv) * Math.min(1, dt * 3.2);
    var sx = S.sxv, sy = wide ? .04 : .44;
    var PM = perspective(fov, aspect, .1, 120, sx, sy), VM = lookAt(eye, [tx, ty, tz]);
    gl.clearColor(0, 0, 0, 0);
    gl.clearDepth(1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // solid Kaaba, fading and sinking as the scene turns to Madinah
    var em = Math.max(0, Math.min(1, (S.morph - .05) / .6)), ke = 1 - (em < .5 ? 4 * em * em * em : 1 - Math.pow(-2 * em + 2, 3) / 2);
    var ki = Math.max(0, Math.min(1, (S.intro - .35) / .5));
    if (ke * ki > .01) {
      gl.useProgram(S.sp);
      gl.bindBuffer(gl.ARRAY_BUFFER, S.sb);
      S.attrs.forEach(function (l) { gl.disableVertexAttribArray(l); });
      gl.enableVertexAttribArray(S.sa[0]); gl.vertexAttribPointer(S.sa[0], 3, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(S.sa[1]); gl.vertexAttribPointer(S.sa[1], 1, gl.FLOAT, false, 16, 12);
      gl.uniformMatrix4fv(S.su.uProj, false, PM); gl.uniformMatrix4fv(S.su.uView, false, VM);
      gl.uniform1f(S.su.uSink, Math.max(.02, ke)); gl.uniform1f(S.su.uA, ke * ki);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(ke * ki > .5);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES, 0, S.sn);
      gl.disableVertexAttribArray(S.sa[0]); gl.disableVertexAttribArray(S.sa[1]);
    }
    gl.useProgram(S.prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, S.vb);
    var stride = 18 * 4;
    [[0, 3, 0], [1, 3, 3], [2, 4, 6], [3, 4, 10], [4, 4, 14]].forEach(function (a) { var l = S.attrs[a[0]]; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, a[1], gl.FLOAT, false, stride, a[2] * 4); });
    gl.depthMask(false);
    if (ke * ki > .01) gl.enable(gl.DEPTH_TEST); else gl.disable(gl.DEPTH_TEST);
    gl.blendFunc(gl.ONE, S.mode === 'light' ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
    gl.uniform1f(S.u.uMode, S.mode === 'light' ? 1 : 0);
    gl.uniformMatrix4fv(S.u.uProj, false, PM);
    gl.uniformMatrix4fv(S.u.uView, false, VM);
    gl.uniform1f(S.u.uTime, S.time);
    gl.uniform1f(S.u.uMorph, S.morph);
    gl.uniform1f(S.u.uIntro, S.intro);
    gl.uniform1f(S.u.uLevel, S.level);
    gl.uniform1f(S.u.uPR, S.pr);
    gl.uniform1f(S.u.uSize, wide ? 1.0 : .9);
    gl.uniform1f(S.u.uScale, h / (2 * Math.tan(fov / 2)) * .11);
    gl.uniform1f(S.u.uStill, S.still ? 1 : 0);
    gl.drawArrays(gl.POINTS, 0, S.count);
  }

  function start() { S.wantRun = true; if (!S.ok || S.running || document.hidden) return; S.running = true; S.last = 0; S.raf = requestAnimationFrame(frame); }
  function stop() { if (!S.running) return; S.running = false; cancelAnimationFrame(S.raf); }

  window.HScene = {
    init: init,
    start: start,
    stop: function () { S.wantRun = false; stop(); },
    setCity: function (c) {
      var to = c === 'md' ? 1 : 0;
      if (to === S.morphTo && S.morphT >= 1) return;
      S.morphFrom = S.morph; S.morphTo = to; S.morphT = 0;
    },
    setLevel: function (v) { S.levelTarget = Math.max(0, Math.min(1, v || 0)); },
    setScroll: function (p) { S.scroll = Math.max(0, Math.min(1, p)); },
    setShift: function (x) { S.shiftT = x == null ? null : Math.max(-.9, Math.min(.9, x)); if (S.ok && !S.running) { frame(performance.now()); cancelAnimationFrame(S.raf); } }, // moves the Kaaba sideways, e.g. behind the player's artwork
    setStill: function (v) { S.still = !!v; if (v) S.intro = 1; },
    setMode: function (m) { S.mode = m === 'light' ? 'light' : 'dark'; if (S.ok && !S.running) { frame(performance.now()); cancelAnimationFrame(S.raf); } },
    get ok() { return S.ok; },
    get running() { return S.running; }
  };
})();
