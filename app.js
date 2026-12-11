/* تنظيم — NAWA */
(function () {
  'use strict';

  var KEY = 'nawa.o3';
  var OLD = 'nawa.o2';
  var WIP = 3;

  var MODES = {
    '15': { w: 15, b: 3, label: '١٥ / ٣' },
    '25': { w: 25, b: 5, label: '٢٥ / ٥' },
    '50': { w: 50, b: 10, label: '٥٠ / ١٠' },
    '90': { w: 90, b: 15, label: '٩٠ / ١٥' }
  };

  var QUAD = [
    ['m1', 'مهم ومستعجل'],
    ['m2', 'مهم ومش مستعجل'],
    ['m3', 'مستعجل ومش مهم'],
    ['m4', 'لا الاتنين']
  ];

  var METHODS = {
    gtd: {
      ar: 'التقاط وتفريغ', en: 'Getting Things Done', src: 'ديفيد ألن، ٢٠٠١',
      why: 'المشكلة مش إنك مش منظّمة. المشكلة إن حاجات كتير عايشة في دماغك وبتاخد مساحة طول اليوم. لما تكتبيها كلها في مكان واحد، وتحددي لكل واحدة خطوة واحدة واضحة، الدماغ بيسيبها ويرتاح.',
      steps: [
        'اكتبي كل حاجة في دماغك في قايمة واحدة، من غير ترتيب ومن غير حكم على أي حاجة.',
        'لكل حاجة اكتبي «الخطوة الجاية» بالفعل: مش «الشغل»، لأ «أبعت الإيميل لفلان».',
        'أي حاجة بتاخد أقل من دقيقتين، اعمليها على طول. دي قاعدة الدقيقتين من نفس الطريقة.'
      ],
      tab: '#/tasks'
    },
    kanban: {
      ar: 'كانبان شخصي', en: 'Personal Kanban', src: 'جيم بنسون وتونيان دي ماريا باري، ٢٠١١',
      why: 'لما بتفتحي ثمان حاجات في نفس الوقت، كل واحدة بتاخد جزء من انتباهك، ومفيش واحدة بتخلص. كانبان بيقول اعرضي الشغل قدامك، وحددي كام حاجة مسموح تكون شغال عليها في نفس الوقت.',
      steps: [
        'حطي كل المهام في «المهام» — كلها، حتى اللي مش هتعمليها النهارده.',
        'اختاري ٣ مهام بس للنهارده. مش هتضيفي رابعة غير لما واحدة تخلص أو تشيليها.',
        'اللي خلص بيتعلّم خلص، واللي وقفتِ عنده يرجع للمهام بدل ما يفضل معلّق في النص.'
      ],
      tab: '#/today'
    },
    eisenhower: {
      ar: 'مصفوفة أيزنهاور', en: 'Eisenhower Matrix', src: 'نُسبت لدوايت أيزنهاور، وانتشرت عبر ستيفن كوفي، ١٩٨٩',
      why: 'الإلحاح مش دليل على الأهمية. المصفوفة بتفصل الاتنين، واللي مهم ومش مستعجل هو اللي بيتبني عليه أي حاجة — وهو دايمًا أول اللي بيتأجل.',
      steps: [
        'حددي لكل مهمة مربعها: مهم ومستعجل، مهم ومش مستعجل، مستعجل ومش مهم، ولا الاتنين.',
        'ابدئي بالمهم ومش المستعجل (خطة، تعلّم، صحة) قبل أي حاجة مستعجلة. دي اللي بتفرق بعد شهر.',
        '«مستعجل ومش مهم» اعمليه في وقت واحد محدد في اليوم، أو قولي لأ. وابدئي يومك بأصعب مهمة — دي فكرة «اكل الضفدع» من برايان تريسي.'
      ],
      tab: '#/tasks'
    },
    ifthen: {
      ar: 'خطة «لو… يبقى»', en: 'Implementation Intentions', src: 'بيتر جولفيتزر، ١٩٩٩ — ومعاها بومودورو لفرانشيسكو تشيريللو',
      why: 'التأجيل مش كسل. هو غياب لحظة قرار. «لو حصل كذا، هعمل كذا» بتحدد القرار قبل ما اللحظة تيجي، فمش بتحتاجي إرادة وقتها. وبومودورو بيقسّم الشغل لدورات قصيرة فيها راحة، لأن البدء هو أصعب جزء.',
      steps: [
        'اكتبي جملة واحدة: «لو الساعة ٧، هفتح الملف وأكتب أول سطر.» حدث محدد + فعل محدد.',
        'اختاري طول الدورة اللي يناسبك: ٢٥ دقيقة شغل و٥ راحة، أو ٥٠ و١٠.',
        'لو الفرصة رجعت تاني، استخدمي نفس الجملة من غير ما تفكري — القرار اتاخد خلاص.'
      ],
      tab: '#/focus'
    }
  };

  var QS = [
    ['كل حاجة في دماغي ومش عارفة أبدأ منين', 'gtd'],
    ['بعمل حاجات كتير في نفس الوقت ومش بخلّص حاجة', 'kanban'],
    ['مش عارفة إيه المهم فعلًا', 'eisenhower'],
    ['بأجّل لحد آخر لحظة', 'ifthen']
  ];

  /* ---------- digits ---------- */
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clockText(sec) {
    sec = Math.max(0, Math.round(sec));
    return ar(pad(Math.floor(sec / 60)) + ':' + pad(sec % 60));
  }

  /* ---------- storage ---------- */
  function def() {
    return {
      v: 3, tasks: [], review: { win: '', stop: '', next: '' },
      sessions: 0, mode: '25', custom: 40, current: '', lastSeen: 0,
      filter: 'open', introAt: 0, timer: null
    };
  }
  var mem = null, canStore = true;
  function readRaw(k) { try { return localStorage.getItem(k); } catch (e) { canStore = false; return null; } }
  function load() {
    var raw = readRaw(KEY);
    if (!raw) {
      var old = readRaw(OLD);
      if (old) {
        try {
          var o = JSON.parse(old) || {}, d = def();
          if (Array.isArray(o.tasks)) {
            d.tasks = o.tasks.map(function (t) {
              return {
                id: t.id || uid(), text: t.text || '', quad: t.quad || 'm2',
                next: t.next || '', done: !!t.done, today: !!t.today, time: t.time || ''
              };
            });
          }
          d.review = o.review || d.review;
          d.sessions = o.sessions || 0;
          d.mode = MODES[o.mode] ? o.mode : '25';
          d.custom = o.custom || 40;
          d.current = o.current || '';
          d.lastSeen = o.lastSeen || 0;
          return d;
        } catch (e) { /* fall through */ }
      }
      return def();
    }
    try {
      var s = JSON.parse(raw) || {}, base = def();
      base.tasks = Array.isArray(s.tasks) ? s.tasks : [];
      base.review = s.review || base.review;
      base.sessions = s.sessions || 0;
      base.mode = MODES[s.mode] || s.mode === 'custom' ? s.mode : '25';
      base.custom = s.custom || 40;
      base.current = s.current || '';
      base.lastSeen = s.lastSeen || 0;
      base.filter = s.filter || 'open';
      base.introAt = s.introAt || 0;
      base.timer = s.timer || null;
      return base;
    } catch (e) { return def(); }
  }
  var S = load();
  function save() {
    S.lastSeen = Date.now();
    if (canStore) {
      try { localStorage.setItem(KEY, JSON.stringify(S)); return; } catch (e) { canStore = false; }
    }
    mem = S;
  }
  function uid() { return 't' + Math.random().toString(36).slice(2, 8); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function openTasks() { return S.tasks.filter(function (t) { return !t.done; }); }
  function todayList() { return S.tasks.filter(function (t) { return !t.done && t.today; }); }
  function doneCount() { return S.tasks.filter(function (t) { return t.done; }).length; }
  function find(id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks[i]; return null; }
  function daysAway() {
    if (!S.lastSeen) return 0;
    var h = (Date.now() - S.lastSeen) / 3600000;
    return h >= 24 ? Math.floor(h / 24) : 0;
  }
  function todayLabel() {
    try {
      return new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) { return ''; }
  }
  function modeWork() { return S.mode === 'custom' ? Math.max(5, Math.min(120, S.custom || 40)) : MODES[S.mode].w; }
  function modeBreak() { return S.mode === 'custom' ? Math.max(3, Math.round((S.custom || 40) / 5)) : MODES[S.mode].b; }

  /* ---------- dom ---------- */
  var app = document.getElementById('app');
  var view = document.getElementById('view');
  var introEl = document.getElementById('intro');
  var toastEl = document.getElementById('toast');
  var sheetEl = document.getElementById('sheet');
  var dateEl = document.getElementById('datechip');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toastT = 0;

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }

  /* ---------- timer ---------- */
  var timer = { phase: 'work', left: modeWork() * 60, endsAt: 0, running: false, id: 0 };
  if (S.timer && S.timer.running && S.timer.endsAt > Date.now()) {
    timer.phase = S.timer.phase || 'work';
    timer.endsAt = S.timer.endsAt;
    timer.left = Math.round((S.timer.endsAt - Date.now()) / 1000);
    timer.running = true;
  } else if (S.timer && !S.timer.running && S.timer.left > 0) {
    timer.phase = S.timer.phase || 'work';
    timer.left = S.timer.left;
  }
  function timerTotal() { return (timer.phase === 'work' ? modeWork() : modeBreak()) * 60; }

  var actx = null, lock = null;
  function chime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      var now = actx.currentTime;
      [0, 0.18].forEach(function (off, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine';
        o.frequency.value = i ? 660 : 523.25;
        g.gain.setValueAtTime(0.0001, now + off);
        g.gain.exponentialRampToValueAtTime(0.16, now + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.5);
        o.connect(g); g.connect(actx.destination);
        o.start(now + off); o.stop(now + off + 0.55);
      });
    } catch (e) { /* silent */ }
  }
  function buzz(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } }
  async function lockScreen() {
    try {
      if ('wakeLock' in navigator && !lock) {
        lock = await navigator.wakeLock.request('screen');
        lock.addEventListener('release', function () { lock = null; });
      }
    } catch (e) { /* not allowed */ }
  }
  function unlockScreen() { if (lock) { try { lock.release(); } catch (e) {} lock = null; } }

  function persistTimer() {
    S.timer = { phase: timer.phase, left: timer.left, endsAt: timer.endsAt, running: timer.running };
    save();
  }
  function tick() {
    var left = Math.round((timer.endsAt - Date.now()) / 1000);
    timer.left = Math.max(0, left);
    if (left <= 0) {
      if (timer.phase === 'work') {
        S.sessions++; timer.phase = 'break'; timer.left = modeBreak() * 60;
        timer.endsAt = Date.now() + timer.left * 1000;
        toast('خلصت الدورة. راحة ' + ar(modeBreak()) + ' دقايق');
      } else {
        timer.phase = 'work'; timer.left = modeWork() * 60;
        timer.endsAt = Date.now() + timer.left * 1000;
        toast('خلصت الراحة. دورة جديدة');
      }
      chime(); buzz([120, 80, 120]);
      persistTimer();
      paintTimer();
      return;
    }
    paintTimer();
  }
  function startTimer() {
    if (timer.running) return;
    timer.running = true;
    timer.endsAt = Date.now() + timer.left * 1000;
    timer.id = setInterval(tick, 500);
    lockScreen();
    persistTimer();
    paintTimer();
  }
  function stopTimer() {
    timer.running = false;
    clearInterval(timer.id); timer.id = 0;
    timer.left = Math.max(0, Math.round((timer.endsAt - Date.now()) / 1000));
    unlockScreen();
    persistTimer();
    paintTimer();
  }
  function resetTimer() {
    stopTimer();
    timer.phase = 'work';
    timer.left = modeWork() * 60;
    persistTimer();
    paintTimer();
    render();
  }
  function paintTimer() {
    var digits = document.getElementById('digits');
    var bar = document.getElementById('ringbar');
    var card = document.getElementById('timer-card');
    var st = document.getElementById('tstate');
    var toggle = document.getElementById('toggle-btn');
    var total = timerTotal() || 1;
    var frac = Math.max(0, Math.min(1, timer.left / total));
    if (digits) digits.textContent = clockText(timer.left);
    if (bar) {
      var C = 2 * Math.PI * 116;
      bar.style.strokeDasharray = C.toFixed(1);
      bar.style.strokeDashoffset = (C * (1 - frac)).toFixed(1);
    }
    if (card) card.classList.toggle('running', timer.running);
    if (st) st.textContent = 'من ' + ar(total / 60) + ' دقيقة';
    if (toggle) toggle.textContent = timer.running ? 'وقّفي' : 'ابدئي';
  }

  /* ---------- intro ---------- */
  var scene = null, heroScene = null;
  function mountIntro() {
    var c = document.getElementById('gl');
    if (!c) return;
    scene = window.NAWA_GL ? window.NAWA_GL.mount(c, { intro: true, dpr: 1.8, shift: -0.52, zoom: 1.24 }) : null;
  }
  function leaveIntro(instant) {
    if (!introEl || introEl.classList.contains('leaving')) return;
    var done = function () {
      introEl.classList.add('leaving');
      app.hidden = false;
      setTimeout(function () {
        introEl.style.display = 'none';
        if (scene) { scene.dispose(); scene = null; }
        document.body.style.overflow = '';
        render();
      }, reduce || instant ? 30 : 760);
    };
    if (scene) scene.setProg(1);
    if (scene) scene.setDim(0.35);
    document.body.style.overflow = '';
    setTimeout(done, instant ? 0 : 380);
    S.introAt = Date.now();
    save();
    if (daysAway() >= 2) setTimeout(function () { location.hash = '#/return'; }, 200);
  }

  /* ---------- router ---------- */
  function currentRoute() {
    var h = (location.hash || '#/').replace(/^#/, '');
    if (!h || h === '/') return '/';
    return h;
  }
  function navKey(route) {
    if (route.indexOf('/method/') === 0) return 'methods';
    return route.replace(/^\//, '') || 'home';
  }
  function setNav(route) {
    var k = navKey(route);
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (a) {
      if (a.getAttribute('data-nav') === k) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  function render() {
    var route = currentRoute();
    var html;
    if (route.indexOf('/method/') === 0) html = methodView(route.split('/')[2]);
    else if (route.indexOf('/today') === 0) html = todayView();
    else if (route.indexOf('/tasks') === 0) html = tasksView();
    else if (route.indexOf('/focus') === 0) html = focusView();
    else if (route.indexOf('/review') === 0) html = reviewView();
    else if (route.indexOf('/methods') === 0) html = methodsView();
    else if (route.indexOf('/return') === 0) html = returnView();
    else html = homeView();
    view.innerHTML = html;
    view.classList.add('enter');
    setNav(route);
    if (dateEl) dateEl.textContent = todayLabel();
    paintTimer();
    afterRender(route);
  }
  function afterRender(route) {
    if (route === '/' || route === '') {
      var c = document.getElementById('hero');
      if (c && window.NAWA_GL) {
        if (heroScene) heroScene.dispose();
        heroScene = window.NAWA_GL.mount(c, { dpr: 1.5, scale: 0.9, shift: 0.06, zoom: 0.88 });
      }
    } else if (heroScene) { heroScene.dispose(); heroScene = null; }
  }
  function go(route, replace) {
    if (replace) history.replaceState(null, '', '#' + route);
    else location.hash = route;
    if (replace) render();
  }
  var navLock = false;
  function releaseNav() { setTimeout(function () { navLock = false; }, 620); }
  function navigate(route) {
    if (!('startViewTransition' in document) || reduce) { go(route); return; }
    navLock = true;
    var vt = document.startViewTransition(function () {
      location.hash = route;
      render();
    });
    if (vt && vt.finished && vt.finished.catch) vt.finished.catch(function () {});
    releaseNav();
  }
  window.addEventListener('hashchange', function () {
    if (navLock) return;
    if (!('startViewTransition' in document) || reduce) { render(); return; }
    navLock = true;
    try { document.startViewTransition(function () { render(); }); } catch (e) { render(); }
    releaseNav();
  });

  /* ---------- shared bits ---------- */
  function foot() {
    return '<p class="tiny" style="margin-top:22px">مفيش ذكاء اصطناعي هنا. مفيش تحليل لبياناتك. الطرق مش من عندنا، ومصادرها مكتوبة في صفحة كل واحدة.</p>';
  }
  function statBox(v, label) {
    return '<div class="stat"><b class="num">' + ar(v) + '</b><span>' + label + '</span></div>';
  }
  function comebackCard() {
    var d = daysAway();
    if (!d || todayList().length) return '';
    return '<div class="card" style="margin-top:14px">' +
      '<h2 class="sec">بقالك ' + ar(d) + ' يوم من غير ما تفتحي</h2>' +
      '<p class="muted" style="margin-top:6px">مفيش حاجة ضاعت. المهام لسه موجودة، والمراجعة لسه فيها كلامك. مش لازم تبدأي من الأول، ومش لازم تعوّضي.</p>' +
      '<div class="row" style="margin-top:12px"><button class="btn accent" data-act="resume">ابدئي بمهمة واحدة</button>' +
      '<a class="btn ghost" href="#/tasks">شوفي المهام</a></div></div>';
  }

  /* ---------- home ---------- */
  function homeView() {
    var picks = QS.map(function (q, i) {
      var m = METHODS[q[1]];
      return '<a class="pick rise" style="--i:' + (i + 3) + '" href="#/method/' + q[1] + '">' +
        '<span class="grow"><span class="q">' + esc(q[0]) + '</span>' +
        '<span class="m">الطريقة: ' + m.ar + '</span></span>' +
        '<span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>';
    }).join('');

    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">ORGANIZE</p>' +
        '<h1 class="display">يومك مش محتاج خطة.<br>محتاج ٣ حاجات بس.</h1>' +
      '</section>' +
      '<section class="hero rise" style="--i:1">' +
        '<canvas id="hero" aria-label="مكعب ثلاثي الأبعاد — اسحبه بإيدك"></canvas>' +
        '<div class="hero-cap"><span><b>٣</b> بلوكات · ده كل اللي يومك مسموح يشيله</span><span class="dot"></span></div>' +
      '</section>' +
      '<div class="stat-strip rise" style="--i:2">' +
        statBox(todayList().length + ' / ٣', 'في النهارده') +
        statBox(openTasks().length, 'مفتوحة') +
        statBox(S.sessions, 'دورات خلصت') +
      '</div>' +
      '<section class="rise" style="--i:3;margin-top:18px">' +
        '<p class="lead">الموقع ده مش بيدّيكِ خطة جاهزة. بيسأل سؤال واحد، وبعدها يختار معاك طريقة تنظيم حقيقية ليها صاحب وسنة، ويقولك ليه هي مناسبة لحالتك.</p>' +
      '</section>' +
      '<p class="tiny" style="margin:18px 0 8px">اختاري اللي بيشبهك:</p>' +
      '<div class="picks">' + picks + '</div>' +
      '<div class="row" style="margin-top:18px;gap:8px">' +
        '<a class="btn accent grow" href="#/today">النهارده</a>' +
        '<a class="btn ghost grow" href="#/focus">دورة تركيز</a>' +
      '</div>' + foot();
  }

  /* ---------- today ---------- */
  function slotHTML(t, i) {
    var active = S.current === t.id;
    return '<li class="slot rise' + (active ? ' is-active' : '') + '" style="--i:' + (i + 3) + '">' +
      '<div class="slot-head">' +
        '<button class="check" data-act="done" data-id="' + t.id + '" aria-pressed="false" aria-label="خلصت المهمة">' +
          '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<span class="slot-text">' + esc(t.text) + (t.next ? '<small>' + esc(t.next) + '</small>' : '') + '</span>' +
      '</div>' +
      '<div class="slot-meta">' +
        '<label class="timechip"><svg viewBox="0 0 24 24" style="width:13px;height:13px;opacity:.55"><circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v4.4l2.8 1.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
          '<input type="time" value="' + esc(t.time || '') + '" data-act="time" data-id="' + t.id + '" aria-label="وقت المهمة">' +
        '</label>' +
        '<button class="mini" data-act="run" data-id="' + t.id + '">شغّلي المؤقت</button>' +
        '<button class="iconx" data-act="untoday" data-id="' + t.id + '" aria-label="شيليها من النهارده" style="margin-inline-start:auto">' +
          '<svg viewBox="0 0 24 24"><path d="M6 12h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '</div></li>';
  }
  function todayView() {
    var list = todayList();
    var pool = openTasks().filter(function (t) { return !t.today; });
    var pct = Math.round((list.length / WIP) * 100);
    var body = list.length
      ? '<ul class="stack" style="gap:10px">' + list.map(slotHTML).join('') + '</ul>'
      : '<div class="empty"><b>النهارده فاضي</b>مش عيب. اختاري حاجة واحدة بس تبدأي بيها.</div>';

    var addBlock = list.length < WIP
      ? '<div class="card rise" style="--i:' + (list.length + 4) + '"><h2 class="sec">ضيفي للنهارده</h2>' +
        (pool.length
          ? '<ul class="stack" style="gap:6px;margin-top:10px">' + pool.slice(0, 6).map(function (t) {
              return '<li><button class="pick" style="width:100%;box-shadow:none;padding:11px 12px" data-act="today" data-id="' + t.id + '">' +
                '<span class="grow q">' + esc(t.text) + '</span><span class="mini ghost">+ النهارده</span></button></li>';
            }).join('') + '</ul>' +
            '<a class="btn ghost block" style="margin-top:10px" href="#/tasks">كل المهام</a>'
          : '<p class="muted" style="margin-top:8px">مفيش مهام مفتوحة. اكتبي واحدة الأول.</p>' +
            '<a class="btn accent block" style="margin-top:10px" href="#/tasks">اكتبي مهمة</a>') +
        '</div>'
      : '<p class="tiny" style="margin-top:14px">وصلتِ الحد: ٣ مهام في النهارده. خلّصي واحدة أو شيليها عشان تضيفي غيرها.</p>';

    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">TODAY</p><h1 class="display">النهارده</h1>' +
        '<p class="tiny" style="margin-top:6px">' + esc(todayLabel()) + ' · الحد ٣ مهام، وهو نفسه حد كانبان للشغل المتوازي.</p>' +
      '</section>' +
      comebackCard() +
      '<div class="row between rise" style="--i:2;margin-top:16px">' +
        '<span class="tiny"><b class="num" style="color:var(--ink);font-size:14px">' + ar(list.length) + '</b> من ٣</span>' +
        '<span class="tiny">' + ar(doneCount()) + ' خلصت قبل كده</span>' +
      '</div>' +
      '<div class="progress-line"><i style="width:' + pct + '%"></i></div>' +
      '<div style="margin-top:14px">' + body + '</div>' +
      addBlock + foot();
  }

  /* ---------- tasks ---------- */
  function quadName(q) { for (var i = 0; i < QUAD.length; i++) if (QUAD[i][0] === q) return QUAD[i][1]; return QUAD[1][1]; }
  function taskRowHTML(t, i) {
    var opts = QUAD.map(function (q) {
      return '<option value="' + q[0] + '"' + (t.quad === q[0] ? ' selected' : '') + '>' + q[1] + '</option>';
    }).join('');
    return '<li class="task-row rise' + (t.done ? ' done' : '') + '" style="--i:' + Math.min(i + 2, 8) + '">' +
      '<button class="check" data-act="done" data-id="' + t.id + '" aria-pressed="' + (t.done ? 'true' : 'false') + '" aria-label="' + (t.done ? 'إرجاع المهمة' : 'خلصت المهمة') + '">' +
        '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="body">' +
        '<div class="txt">' + esc(t.text) + '</div>' +
        '<div class="sub">' +
          '<select class="quadtag" data-act="quad" data-id="' + t.id + '" data-q="' + t.quad + '" aria-label="مربع المهمة">' + opts + '</select>' +
          (t.today ? '<span class="quadtag" data-q="m1">في النهارده</span>' : '') +
          (t.done ? '' : '<button class="mini ghost" data-act="' + (t.today ? 'untoday' : 'today') + '" data-id="' + t.id + '">' + (t.today ? 'شيليها' : 'للنهارده') + '</button>') +
          '<button class="iconx" data-act="del" data-id="' + t.id + '" aria-label="امسحي المهمة" style="margin-inline-start:auto">' +
            '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></button>' +
        '</div>' +
        (t.done ? '' : '<input class="nextline" data-act="next" data-id="' + t.id + '" value="' + esc(t.next) + '" placeholder="الخطوة الجاية: إيه أول فعل ملموس؟">') +
      '</div></li>';
  }
  function tasksView() {
    var f = S.filter || 'open';
    var list = S.tasks.filter(function (t) {
      if (f === 'open') return !t.done;
      if (f === 'done') return t.done;
      return true;
    });
    var filters = [['open', 'مفتوحة'], ['done', 'خلصت'], ['all', 'الكل']].map(function (x) {
      return '<button class="chip" data-act="filter" data-v="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + '</button>';
    }).join('');
    var rows = list.length
      ? '<ul class="stack" style="gap:8px;margin-top:14px">' + list.map(taskRowHTML).join('') + '</ul>'
      : '<div class="empty"><b>' + (f === 'done' ? 'مفيش حاجة خلصت لسه' : 'مفيش مهام هنا') + '</b>' +
        (f === 'done' ? 'لما تخلّصي مهمة هتلاقيها هنا.' : 'اكتبي أول حاجة في دماغك فوق.') + '</div>';

    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">TASKS</p><h1 class="display">المهام</h1>' +
        '<p class="tiny" style="margin-top:6px">اكتبيها زي ما هي في دماغك. الترتيب بعدين.</p>' +
      '</section>' +
      '<div class="capture rise" style="--i:1;margin-top:14px">' +
        '<input id="cap" placeholder="إيه اللي في دماغك دلوقتي؟" aria-label="مهمة جديدة" autocomplete="off">' +
        '<button data-act="add" aria-label="ضيفي المهمة"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>' +
      '</div>' +
      '<div class="chips rise" style="--i:2;margin-top:12px">' + filters + '</div>' +
      rows +
      '<p class="tiny" style="margin-top:18px">المربعات من مصفوفة أيزنهاور: مهم/مستعجل. مش لازم تختاري صح من أول مرة.</p>';
  }

  /* ---------- focus ---------- */
  function focusView() {
    var list = todayList();
    var modes = Object.keys(MODES).map(function (k) {
      var on = S.mode === k;
      return '<button class="chip" data-act="mode" data-v="' + k + '" aria-pressed="' + on + '"><span dir="ltr">' + MODES[k].label + '</span></button>';
    }).join('') + '<button class="chip" data-act="mode" data-v="custom" aria-pressed="' + (S.mode === 'custom') + '">من عندك</button>';

    var custom = S.mode === 'custom'
      ? '<div class="row" style="margin-top:10px;gap:10px"><label class="tiny" for="cm">دقايق الشغل (٥ إلى ١٢٠)</label>' +
        '<input class="field" id="cm" type="number" min="5" max="120" value="' + modeWork() + '" data-act="custom" style="width:96px;padding:8px 10px;text-align:center">' +
        '</div><p class="tiny" style="margin-top:6px">الراحة بتبقى خُمس المدة، بحد أدنى ٣ دقايق.</p>'
      : '';

    var opts = list.map(function (t) {
      return '<option value="' + t.id + '"' + (S.current === t.id ? ' selected' : '') + '>' + esc(t.text) + '</option>';
    }).join('');

    var total = timerTotal();
    var frac = Math.max(0, Math.min(1, timer.left / (total || 1)));
    var C = 2 * Math.PI * 116;
    var current = S.current ? find(S.current) : null;

    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">FOCUS</p><h1 class="display">دورة تركيز</h1>' +
        '<p class="lead">بومودورو: دورة شغل وراحة بعدها. ٢٥/٥ أو ٥٠/١٠ — و٥٠/١٠ هي دورتين ٢٥ ورا بعض وبعدهم راحة ١٠.</p>' +
      '</section>' +
      '<div class="card rise" style="--i:1;margin-top:14px"><span class="label">طول الدورة</span>' +
        '<div class="chips">' + modes + '</div>' + custom + '</div>' +
      '<div class="timer-card rise" style="--i:2" id="timer-card">' +
        '<div class="ring">' +
          '<svg viewBox="0 0 240 240" aria-hidden="true">' +
            '<defs><linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0" stop-color="#f0b57c"/><stop offset="1" stop-color="#b4552f"/>' +
            '</linearGradient></defs>' +
            '<circle class="track" cx="120" cy="120" r="116"/>' +
            '<circle class="bar" id="ringbar" cx="120" cy="120" r="116" style="stroke-dasharray:' + C.toFixed(1) + ';stroke-dashoffset:' + (C * (1 - frac)).toFixed(1) + '"/>' +
          '</svg>' +
          '<div class="ring-face">' +
            '<div class="phase" id="phase">' + (timer.phase === 'work' ? 'شغل' : 'راحة') + '</div>' +
            '<div class="digits num" id="digits">' + clockText(timer.left) + '</div>' +
            '<div class="of" id="tstate">من ' + ar(timerTotal() / 60) + ' دقيقة</div>' +
          '</div>' +
        '</div>' +
        '<div class="timer-actions">' +
          '<button class="btn dark" id="toggle-btn" data-act="toggle">' + (timer.running ? 'وقّفي' : 'ابدئي') + '</button>' +
          '<button class="btn outline" data-act="reset-timer">من الأول</button>' +
        '</div>' +
        '<p class="timer-foot">' + ar(S.sessions) + ' دورة خلصت · الشاشة بتفضل صاحية والمؤقت بيكمل لو تنقلتِ بين الصفحات</p>' +
      '</div>' +
      '<div class="card rise" style="--i:3">' +
        '<label class="label" for="pick">بتشتغلي على إيه؟</label>' +
        (list.length
          ? '<select class="field" id="pick" data-act="pick">' + opts + '</select>' +
            '<p class="tiny" style="margin-top:8px">' + (current ? 'شغالة على: ' + esc(current.text) : 'مفيش مهمة مختارة') + '</p>'
          : '<p class="muted">مفيش مهمة في النهارده. اختاري واحدة من صفحة النهارده الأول.</p>' +
            '<a class="btn ghost" style="margin-top:10px" href="#/today">افتحي النهارده</a>') +
      '</div>' +
      '<p class="tiny" style="margin-top:16px">المؤقت بيحسب من الساعة مش من العدّ، فلو سبتِ الصفحة ورجعتِ هيلاقي وقته الصح.</p>';
  }

  /* ---------- review ---------- */
  function reviewView() {
    var d = daysAway();
    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">REVIEW</p><h1 class="display">المراجعة</h1>' +
        '<p class="lead">المراجعة الأسبوعية جزء أساسي من طريقة ديفيد ألن: من غيرها القوايم بتبقى أرشيف مش خطة.</p>' +
      '</section>' +
      '<div class="stats rise" style="--i:1">' +
        statBox(openTasks().length, 'مفتوحة') +
        statBox(todayList().length, 'في النهارده') +
        statBox(doneCount(), 'خلصت') +
        statBox(S.sessions, 'دورات') +
      '</div>' +
      '<div class="card rise" style="--i:2">' +
        '<h2 class="sec">اللي فات</h2>' +
        '<p class="muted" style="margin-top:6px">' + (d ? 'آخر مرة فتحتِ الموقع كانت قبل ' + ar(d) + ' يوم.' : 'آخر مرة فتحتِ الموقع كانت النهارده أو إمبارح.') + '</p>' +
        '<p class="tiny" style="margin-top:8px">مفيش عدّاد أيام ولا سلسلة بتتكسر. اللي فات مش محسوب عليك، والمهام لسه في مكانها.</p>' +
        (todayList().length ? '<a class="btn ghost" style="margin-top:12px" href="#/today">افتحي النهارده</a>'
          : '<button class="btn accent" style="margin-top:12px" data-act="resume">ابدئي بمهمة واحدة</button>') +
      '</div>' +
      '<div class="card rise" style="--i:3"><label class="label" for="r1">إيه اللي اشتغل؟</label>' +
        '<textarea class="field" id="r1" data-act="rv" data-k="win">' + esc(S.review.win) + '</textarea></div>' +
      '<div class="card rise" style="--i:4"><label class="label" for="r2">إيه اللي وقفك؟</label>' +
        '<textarea class="field" id="r2" data-act="rv" data-k="stop">' + esc(S.review.stop) + '</textarea></div>' +
      '<div class="card rise" style="--i:5"><label class="label" for="r3">هتعملي إيه الأسبوع الجاي؟</label>' +
        '<textarea class="field" id="r3" data-act="rv" data-k="next">' + esc(S.review.next) + '</textarea></div>' +
      '<div class="card rise" style="--i:6"><h2 class="sec">من الأول</h2>' +
        '<p class="muted" style="margin-top:6px">بيمسح المهام والمراجعة من المتصفح ده بس. درايف ونوشن مش متأثرين.</p>' +
        '<button class="btn ghost" style="margin-top:10px" data-act="reset">' + (confirmReset ? 'تأكيد المسح' : 'امسحي كل حاجة') + '</button></div>' + foot();
  }

  /* ---------- methods ---------- */
  function methodsView() {
    var cards = Object.keys(METHODS).map(function (k, i) {
      var m = METHODS[k];
      return '<a class="mcard rise" style="--i:' + (i + 1) + '" href="#/method/' + k + '">' +
        '<h3>' + m.ar + '</h3>' +
        '<p class="src">' + esc(m.en) + ' · ' + esc(m.src) + '</p></a>';
    }).join('');
    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">METHODS</p><h1 class="display">أربع طرق، ومصادرها</h1>' +
        '<p class="lead">كل طريقة هنا اتعملت قبلنا بسنين، وليها صاحب معروف. إحنا مش بنخترع تنظيم، إحنا بنختار الطريقة اللي تناسب حالتك ونقولك مصدرها.</p>' +
      '</section>' +
      '<div class="stack" style="margin-top:14px">' + cards + '</div>' + foot();
  }
  function methodView(key) {
    var m = METHODS[key] || METHODS.gtd;
    var steps = m.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    var tabLabel = m.tab === '#/focus' ? 'التركيز' : (m.tab === '#/today' ? 'النهارده' : 'المهام');
    return '<section class="rise" style="--i:0">' +
        '<p class="eyebrow">METHOD</p><h1 class="display">' + m.ar + '</h1>' +
        '<p class="src" style="margin-top:6px;font-size:12px;color:var(--ink-3)">' + esc(m.en) + ' · ' + esc(m.src) + '</p>' +
      '</section>' +
      '<div class="card rise" style="--i:1;margin-top:14px"><h2 class="sec">ليه دي</h2>' +
        '<p class="muted" style="margin-top:8px">' + m.why + '</p></div>' +
      '<div class="card rise" style="--i:2"><h2 class="sec">خطتك في ٣ خطوات</h2>' +
        '<ol class="steps" style="margin-top:12px">' + steps + '</ol>' +
        '<a class="btn accent block" style="margin-top:16px" href="' + m.tab + '">افتحي ' + tabLabel + '</a></div>' +
      '<div class="row" style="margin-top:12px;gap:8px">' +
        '<a class="btn ghost grow" href="#/methods">كل الطرق</a>' +
        '<a class="btn ghost grow" href="#/today">النهارده</a>' +
      '</div>';
  }

  /* ---------- return after a gap ---------- */
  function returnView() {
    var d = daysAway() || 1;
    var first = openTasks()[0];
    return '<div class="return-hero rise" style="--i:0">' +
        '<p class="eyebrow" style="justify-content:center">WELCOME BACK</p>' +
        '<p class="big" style="margin-top:12px">بقالك <em>' + ar(d) + '</em> يوم<br>مفيش حاجة ضاعت</p>' +
        '<p>المهام اللي كتبتيها لسه في مكانها، والمراجعة لسه فيها كلامك. مفيش سلسلة اتكسرت، ومفيش حاجة محتاجة تعويض.</p>' +
        '<p class="tiny" style="margin-top:10px">مش محتاجة تبدأي يوم كامل. مهمة واحدة كفاية.</p>' +
      '</div>' +
      '<div class="stack rise" style="--i:1;margin-top:14px">' +
        '<button class="btn accent block" data-act="resume">ابدئي بمهمة واحدة' + (first ? ' — ' + esc(first.text.slice(0, 34)) : '') + '</button>' +
        '<a class="btn ghost block" href="#/tasks">شوفي كل المهام (' + ar(openTasks().length) + ')</a>' +
        '<a class="btn ghost block" href="#/today">افتحي النهارده على طول</a>' +
      '</div>' +
      '<p class="tiny" style="margin-top:16px">لو مش عارفة تبدأي منين، خدي دقيقة في «الطرق» واختاري الطريقة اللي بتشبهك.</p>';
  }

  /* ---------- events ---------- */
  var confirmReset = false;

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    if (t.tagName === 'SELECT') return;
    var act = t.getAttribute('data-act');
    var id = t.getAttribute('data-id');

    if (act === 'add') {
      var inp = document.getElementById('cap');
      var v = inp ? inp.value.trim() : '';
      if (!v) { toast('اكتبي المهمة الأول'); if (inp) inp.focus(); return; }
      S.tasks.unshift({ id: uid(), text: v, quad: 'm2', next: '', done: false, today: false, time: '' });
      save(); render(); toast('اتضافت');
      var n = document.getElementById('cap'); if (n) n.focus();
      return;
    }
    if (act === 'done') {
      var tk = find(id);
      if (tk) { tk.done = !tk.done; if (tk.done) { tk.today = false; if (S.current === id) S.current = ''; } save(); render(); }
      return;
    }
    if (act === 'today') {
      var t2 = find(id); if (!t2) return;
      if (todayList().length >= WIP) { toast('الحد ٣ في النهارده. خلّصي واحدة أو شيليها'); return; }
      t2.today = true; save(); render(); toast('دخلت النهارده');
      return;
    }
    if (act === 'untoday') {
      var t3 = find(id); if (!t3) return;
      t3.today = false; if (S.current === id) S.current = '';
      save(); render(); return;
    }
    if (act === 'del') {
      S.tasks = S.tasks.filter(function (x) { return x.id !== id; });
      if (S.current === id) S.current = '';
      save(); render(); toast('اتمسحت'); return;
    }
    if (act === 'run') {
      var t4 = find(id); if (!t4) return;
      S.current = id; save();
      navigate('/focus');
      startTimer();
      toast('المؤقت شغال على: ' + t4.text);
      return;
    }
    if (act === 'resume') {
      var first = openTasks()[0];
      if (!first) { toast('مفيش مهام. اكتبي واحدة في المهام'); navigate('/tasks'); return; }
      first.today = true; S.current = first.id; save();
      navigate('/today');
      toast('مهمة واحدة في النهارده، خلاص');
      return;
    }
    if (act === 'filter') { S.filter = t.getAttribute('data-v'); save(); render(); return; }
    if (act === 'mode') {
      S.mode = t.getAttribute('data-v'); save();
      stopTimer(); timer.phase = 'work'; timer.left = modeWork() * 60; persistTimer();
      render(); return;
    }
    if (act === 'toggle') { timer.running ? stopTimer() : startTimer(); return; }
    if (act === 'reset-timer') { resetTimer(); return; }
    if (act === 'reset') {
      if (!confirmReset) { confirmReset = true; render(); toast('دوسي تاني للتأكيد'); return; }
      S = def(); confirmReset = false; save(); stopTimer();
      timer.phase = 'work'; timer.left = modeWork() * 60;
      navigate('/'); toast('مسحنا كل حاجة'); return;
    }
    if (act === 'close-sheet') { closeSheet(); return; }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute('data-act'), id = t.getAttribute('data-id');
    if (act === 'quad') {
      var tk = find(id);
      if (tk) { tk.quad = t.value; t.setAttribute('data-q', t.value); save(); }
      return;
    }
    if (act === 'pick') { S.current = t.value; save(); render(); return; }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute('data-act'), id = t.getAttribute('data-id');
    if (act === 'custom') {
      var n = parseInt(t.value, 10);
      if (!isNaN(n)) { S.custom = Math.max(5, Math.min(120, n)); save(); }
      return;
    }
    if (act === 'next') { var a = find(id); if (a) { a.next = t.value; save(); } return; }
    if (act === 'time') { var b = find(id); if (b) { b.time = t.value; save(); } return; }
    if (act === 'rv') { S.review[t.getAttribute('data-k')] = t.value; save(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target && e.target.id === 'cap') {
      e.preventDefault();
      var btn = document.querySelector('[data-act="add"]');
      if (btn) btn.click();
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (heroScene) heroScene.pause(); if (scene) scene.pause(); }
    else {
      if (heroScene) heroScene.resume();
      if (scene) scene.resume();
      if (timer.running) tick();
      if (lock === null && timer.running) lockScreen();
    }
  });

  function openSheet(html) {
    sheetEl.hidden = false;
    sheetEl.innerHTML = '<div class="sheet-back" data-act="close-sheet"></div><div class="sheet"><div class="sheet-grip"></div>' + html + '</div>';
  }
  function closeSheet() { sheetEl.hidden = true; sheetEl.innerHTML = ''; }

  /* ---------- boot ---------- */
  function boot() {
    document.body.style.overflow = 'hidden';
    var enter = document.getElementById('enter');
    var skip = document.getElementById('skip');
    if (enter) enter.addEventListener('click', function () { leaveIntro(); });
    if (skip) skip.addEventListener('click', function () { leaveIntro(true); });
    if (currentRoute() !== '/') {
      if (introEl) { introEl.style.display = 'none'; introEl.classList.add('leaving'); }
      app.hidden = false;
      document.body.style.overflow = '';
      render();
    } else {
      mountIntro();
      render();
      setTimeout(function () {
        if (introEl && !introEl.classList.contains('leaving')) leaveIntro();
      }, 8200);
    }
    if (timer.running) { timer.id = setInterval(tick, 500); lockScreen(); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
