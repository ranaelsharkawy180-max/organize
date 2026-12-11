/* تنظيم — WebGL scene (no libraries, one raymarched shader) */
(function () {
  'use strict';

  var VERT = [
    'attribute vec2 aPos;',
    'void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'uniform vec2  uRes;',
    'uniform float uTime;',
    'uniform float uProg;',
    'uniform vec2  uRot;',
    'uniform float uIntro;',
    'uniform float uDim;',
    'uniform float uShift;',
    'uniform float uZoom;',
    '',
    'mat2 r2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }',
    'float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float sdBox(vec3 p, vec3 b){ vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }',
    'float sdRound(vec3 p, vec3 b, float r){ return sdBox(p, b - vec3(r)) - r; }',
    '',
    'vec3 rotObj(vec3 p){',
    '  p.xz = r2(-uRot.y) * p.xz;',
    '  p.yz = r2(-uRot.x) * p.yz;',
    '  return p;',
    '}',
    '',
    '/* four corner posts + a base plate: a case you can see through */',
    'float sdCase(vec3 p, float s, float t){',
    '  float d = 1e9;',
    '  for (int i = 0; i < 4; i++) {',
    '    float a = (i < 2) ? 1.0 : -1.0;',
    '    float b = (mod(float(i), 2.0) < 0.5) ? 1.0 : -1.0;',
    '    d = min(d, sdBox(p - vec3(a * s, 0.0, b * s), vec3(t, s, t)));',
    '  }',
    '  d = min(d, sdBox(p - vec3(0.0, -s, 0.0), vec3(s + t, t * 0.9, s + t)));',
    '  d = min(d, sdBox(p - vec3(0.0, s, 0.0), vec3(s + t, t * 0.7, s + t)));',
    '  return d;',
    '}',
    '',
    '/* three slabs = the three things a day is allowed to hold */',
    'vec3 blockPos(float i){',
    '  float y = (i - 1.0) * 0.34;',
    '  float bob = sin(uTime * 0.8 + i * 2.1) * 0.035;',
    '  vec3 c = vec3((i - 1.0) * 0.06, y + bob, sin(uTime * 0.5 + i * 1.7) * 0.06);',
    '  c.yz = r2(sin(uTime * 0.32 + i) * 0.04) * c.yz;',
    '  float t = clamp(uIntro * 1.3 - i * 0.14, 0.0, 1.0);',
    '  t = 1.0 - pow(1.0 - t, 3.0);',
    '  c += (1.0 - t) * vec3((i - 1.0) * 0.6, 1.0 + i * 0.4, 2.4);',
    '  return c;',
    '}',
    '',
    'vec2 map(vec3 p){',
    '  float dFloor = p.y + 2.30;',
    '  vec2 res = vec2(dFloor, 3.0);',
    '  if (dot(p, p) < 6.0) {',
    '    vec3 q = rotObj(p);',
        '    for (int i = 0; i < 3; i++) {',
    '      vec3 c = blockPos(float(i));',
    '      float db = sdRound(q - c, vec3(0.55 - float(i) * 0.035, 0.090, 0.40 - float(i) * 0.02), 0.035);',
    '      if (db < res.x) res = vec2(db, 2.0);',
    '    }',
    '  }',
    '  return res;',
    '}',
    '',
    'vec3 calcNormal(vec3 p){',
    '  vec2 e = vec2(0.0016, 0.0);',
    '  return normalize(vec3(',
    '    map(p + e.xyy).x - map(p - e.xyy).x,',
    '    map(p + e.yxy).x - map(p - e.yxy).x,',
    '    map(p + e.yyx).x - map(p - e.yyx).x));',
    '}',
    '',
    'float calcAO(vec3 p, vec3 n){',
    '  float o = 0.0, s = 1.0;',
    '  for (int i = 0; i < 4; i++) {',
    '    float h = 0.03 + 0.15 * float(i);',
    '    o += (h - map(p + n * h).x) * s;',
    '    s *= 0.7;',
    '  }',
    '  return clamp(1.0 - 2.0 * o, 0.0, 1.0);',
    '}',
    '',
    'vec3 bg(vec3 rd){',
    '  float h = clamp(rd.y * 0.5 + 0.5, 0.0, 1.0);',
    '  vec3 c = mix(vec3(0.016, 0.013, 0.012), vec3(0.062, 0.040, 0.030), pow(h, 1.7));',
    '  float glow = pow(max(0.0, 1.0 - abs(rd.x) * 1.6), 6.0) * max(0.0, 1.0 - abs(rd.y + 0.02) * 1.9);',
    '  c += vec3(0.30, 0.12, 0.05) * glow * 0.42;',
    '  float sp = smoothstep(0.9975, 1.0, hash21(floor(rd.xy * 300.0)));',
    '  c += vec3(1.0, 0.85, 0.72) * sp * 0.10;',
    '  return c;',
    '}',
    '',
    'void main(){',
    '  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;',
    '  float camZ = (7.20 - 5.95 * uProg) * uZoom;',
    '  vec3 ro = vec3(sin(uTime * 0.26) * 0.18 + uRot.x * 0.02, uShift + sin(uTime * 0.38) * 0.06, camZ);',
    '  vec3 rd = normalize(vec3(uv, -1.6));',
    '  vec3 col = bg(rd);',
    '',
    '  float t = 0.02, glow = 0.0, hitId = 0.0;',
    '  vec3 p = ro;',
    '  for (int i = 0; i < 84; i++) {',
    '    p = ro + rd * t;',
    '    vec2 h = map(p);',
    '    glow += exp(-42.0 * h.x) * 0.55;',
    '    if (h.x < 0.0009 * t + 0.0005) { hitId = h.y; break; }',
    '    t += h.x * 0.95;',
    '    if (t > 26.0) break;',
    '  }',
    '',
    '  vec3 keyL = normalize(vec3(-0.5, 0.82, 0.46));',
    '  vec3 warm = vec3(1.0, 0.64, 0.34);',
    '  vec3 ember = vec3(1.0, 0.46, 0.17);',
    '',
    '  if (hitId > 0.5) {',
    '    vec3 n = calcNormal(p);',
    '    float ao = calcAO(p, n);',
    '    float dif = clamp(dot(n, keyL), 0.0, 1.0);',
    '    float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 2.2);',
    '    vec3 hv = normalize(keyL - rd);',
    '    float spe = pow(clamp(dot(n, hv), 0.0, 1.0), 36.0);',
    '',
    '    if (hitId < 1.5) {',
    '      /* neon frame */',
    '      vec3 core = mix(vec3(0.55, 0.24, 0.12), vec3(1.0, 0.72, 0.46), 0.30 + 0.50 * fres);',
    '      col = core * (0.55 + 0.75 * dif) * (0.55 + 0.45 * ao);',
    '      col += ember * fres * 0.55;',
    '      col += vec3(1.0, 0.94, 0.86) * spe * 0.75;',
    '    } else if (hitId < 2.5) {',
    '      float top = smoothstep(-0.55, 1.0, n.y);',
    '      col = mix(vec3(0.98, 0.38, 0.12), vec3(1.0, 0.95, 0.86), top);',
    '      col *= (0.50 + 0.50 * dif) * (0.62 + 0.38 * ao);',
    '      col += ember * fres * 0.85;',
    '      col += vec3(1.0, 0.97, 0.92) * spe * 0.65;',
    '      col *= 1.22;',
    '    } else {',
    '      vec2 g = abs(fract(p.xz * 0.5) - 0.5);',
    '      float line = 1.0 - smoothstep(0.0, 0.004 + t * 0.0016, min(g.x, g.y));',
    '      float fade = exp(-0.010 * t * t);',
    '      float pool = exp(-0.40 * dot(p.xz, p.xz));',
    '      col = vec3(0.026, 0.021, 0.018) * ao;',
    '      col += ember * line * 0.045 * fade;',
    '      col += ember * (0.012 * fade + 0.075 * pool);',
    '    }',
    '    col = mix(col, bg(rd), clamp(1.0 - exp(-0.00022 * t * t * t), 0.0, 1.0));',
    '  }',
    '',
    '  col += ember * glow * 0.013;',
    '  col += ember * uProg * uProg * 0.5;',
    '  float vig = 1.0 - 0.38 * pow(clamp(length(uv * vec2(0.9, 1.0)) * 1.3, 0.0, 1.0), 2.2);',
    '  col *= vig;',
    '  col = col / (col + vec3(0.98)) * 1.55;',
    '  col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * 0.014;',
    '  col *= (1.0 - uDim);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      var log = gl.getShaderInfoLog(s);
      if (window.console) console.warn('shader', log);
      return null;
    }
    return s;
  }

  function mount(canvas, opts) {
    opts = opts || {};
    var gl = null;
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' })
        || canvas.getContext('experimental-webgl', { antialias: false, alpha: false });
    } catch (e) { gl = null; }

    var api = {
      ok: false,
      setProg: function () {},
      setDim: function () {},
      pause: function () {},
      resume: function () {},
      dispose: function () {}
    };

    if (!gl) {
      canvas.classList.add('nogl');
      return api;
    }

    var vs = compile(gl, gl.VERTEX_SHADER, VERT);
    var fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.classList.add('nogl');
      return api;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.classList.add('nogl');
      return api;
    }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    var U = {
      res: gl.getUniformLocation(prog, 'uRes'),
      time: gl.getUniformLocation(prog, 'uTime'),
      prog: gl.getUniformLocation(prog, 'uProg'),
      rot: gl.getUniformLocation(prog, 'uRot'),
      intro: gl.getUniformLocation(prog, 'uIntro'),
      dim: gl.getUniformLocation(prog, 'uDim'),
      shift: gl.getUniformLocation(prog, 'uShift'),
      zoom: gl.getUniformLocation(prog, 'uZoom')
    };

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var maxDpr = opts.dpr || 1.75;
    var scale = opts.scale || 1;
    var state = {
      t0: performance.now(),
      prog: 0, progTarget: 0, dim: 0, dimTarget: 0,
      rx: 0.26, ry: 0.55, vx: 0, vy: 0,
      dragging: false, lx: 0, ly: 0, idle: 0,
      running: false, raf: 0, frames: 0, acc: 0, slow: 0
    };

    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, maxDpr) * scale;
      var w = Math.max(1, Math.round(r.width * dpr));
      var h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function draw(now) {
      resize();
      var t = (now - state.t0) / 1000;
      state.prog += (state.progTarget - state.prog) * 0.075;
      state.dim += (state.dimTarget - state.dim) * 0.08;
      if (!state.dragging) {
        state.ry += state.vy; state.rx += state.vx;
        state.vy *= 0.94; state.vx *= 0.94;
        state.idle += 1;
        if (state.idle > 60) state.ry += 0.0022;
      }
      state.rx = Math.max(-0.85, Math.min(0.85, state.rx));
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.prog, state.prog);
      gl.uniform2f(U.rot, state.rx, state.ry);
      gl.uniform1f(U.intro, opts.intro ? Math.min(1, t / 1.6) : 1.0);
      gl.uniform1f(U.dim, state.dim);
      gl.uniform1f(U.shift, opts.shift || 0);
      gl.uniform1f(U.zoom, opts.zoom || 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(now) {
      state.raf = requestAnimationFrame(loop);
      var before = performance.now();
      draw(now);
      var cost = performance.now() - before;
      state.frames++; state.acc += cost;
      if (state.frames === 30) {
        var avg = state.acc / 30;
        if (avg > 26 && scale > 0.55) { scale = 0.55; state.frames = 0; state.acc = 0; }
        else { state.frames = 0; state.acc = 0; }
      }
    }

    function start() {
      if (state.running || reduce) return;
      state.running = true;
      state.raf = requestAnimationFrame(loop);
    }
    function stop() {
      state.running = false;
      if (state.raf) cancelAnimationFrame(state.raf);
      state.raf = 0;
    }

    /* drag to spin */
    function down(e) {
      state.dragging = true; state.idle = 0;
      var p = e.touches ? e.touches[0] : e;
      state.lx = p.clientX; state.ly = p.clientY;
      canvas.classList.add('grabbing');
    }
    function move(e) {
      if (!state.dragging) return;
      var p = e.touches ? e.touches[0] : e;
      var dx = p.clientX - state.lx, dy = p.clientY - state.ly;
      state.lx = p.clientX; state.ly = p.clientY;
      state.ry += dx * 0.0075; state.rx -= dy * 0.0055;
      state.vy = dx * 0.0022; state.vx = -dy * 0.0016;
      state.idle = 0;
      if (e.cancelable && e.touches) e.preventDefault();
    }
    function up() { state.dragging = false; canvas.classList.remove('grabbing'); }

    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', up);

    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); }, false);
    canvas.addEventListener('webglcontextrestored', function () { start(); }, false);

    api.ok = true;
    api.setProg = function (v) { state.progTarget = v; };
    api.setDim = function (v) { state.dimTarget = v; };
    api.pause = stop;
    api.resume = start;
    api.dispose = function () {
      stop();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('pointerleave', up);
    };

    if (reduce) { draw(performance.now()); } else { start(); }
    return api;
  }

  window.NAWA_GL = { mount: mount };
})();
