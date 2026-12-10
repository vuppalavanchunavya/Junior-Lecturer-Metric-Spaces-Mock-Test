/* Junior Lecturer – Metric Spaces mock CBT. Plain JavaScript, no dependencies.
 * State lives in localStorage so a refresh never loses answers; the timer is a stored deadline, so it keeps running. */
(function () {
  'use strict';
  var T = window.TOPICS, LV = window.LEVELS, C = window.CONTENT;
  /* Each paper has its own question bank and its own saved attempt (Paper 1 keeps its original storage keys). */
  var PAPERS = {
    1: { qs: window.QUESTIONS, key: 'jl-metric-spaces-mock-v1', planKey: 'jl-metric-spaces-plan-v1', name: 'Paper 1 · Full syllabus' },
    2: { qs: window.QUESTIONS2, key: 'jl-metric-spaces-mock-p2-v1', planKey: 'jl-metric-spaces-plan-p2-v1', name: 'Paper 2 · Weak-area practice' },
    3: { qs: window.QUESTIONS3, key: 'jl-metric-spaces-mock-p3-v1', planKey: 'jl-metric-spaces-plan-p3-v1', name: 'Paper 3 · Previous-year questions' },
    4: { qs: window.QUESTIONS4, key: 'jl-metric-spaces-mock-p4-v1', planKey: 'jl-metric-spaces-plan-p4-v1', name: 'Paper 4 · Mixed practice' }
  };
  var ACTIVE_KEY = 'jl-metric-spaces-active-paper';
  var DURATION_MS = 60 * 60 * 1000;
  var NEGATIVE = 1 / 3;
  var LETTERS = ['A', 'B', 'C', 'D'];

  var $ = function (id) { return document.getElementById(id); };
  var paper, Q, N, KEY, PLAN_KEY, st;
  var tickHandle = null;

  function initialPaper() {
    var m = /[?&]paper=(\d)/.exec(window.location.search);
    var p = m ? m[1] : null;
    if (!PAPERS[p]) { try { p = localStorage.getItem(ACTIVE_KEY); } catch (e) { p = null; } }
    return PAPERS[p] ? p : '1';
  }
  function selectPaper(p) {
    paper = String(p);
    var P = PAPERS[paper];
    Q = P.qs; N = Q.length; KEY = P.key; PLAN_KEY = P.planKey;
    st = load();
    try { localStorage.setItem(ACTIVE_KEY, paper); } catch (e) { /* ignore */ }
    $('brandSub').textContent = 'Mock CBT · Metric Spaces & Topology · ' + P.name + ' · 50 Questions';
    document.title = 'Junior Lecturer Mathematics – Metric Spaces CBT Mock Test – ' + P.name;
  }

  /* ------------------------------------------------------------------ state */
  function fresh() {
    var now = Date.now();
    return { v: 1, startedAt: now, deadline: now + DURATION_MS, cur: 0,
      ans: fill(null), mark: fill(false), seen: fill(false), submitted: false, submittedAt: null, auto: false,
      pausedAt: null, pausedMs: 0, pauses: 0 };
  }
  /* time left on the clock; frozen while the test is paused */
  function remaining() { return st.deadline - (st.pausedAt || Date.now()); }
  function fill(v) { var a = []; for (var i = 0; i < N; i++) a.push(v); return a; }
  function load() {
    try {
      var x = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (x && x.v === 1 && Array.isArray(x.ans) && x.ans.length === N && typeof x.deadline === 'number') return x;
    } catch (e) { /* corrupted storage: start clean */ }
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage full or disabled */ } }

  function status(i) {
    var a = st.ans[i] !== null, m = st.mark[i];
    if (a && m) return 'amr';
    if (m) return 'mr';
    if (a) return 'ans';
    if (st.seen[i]) return 'na';
    return 'nv';
  }
  function counts() {
    var c = { nv: 0, na: 0, ans: 0, mr: 0, amr: 0 };
    for (var i = 0; i < N; i++) c[status(i)]++;
    return c;
  }

  function show(id) {
    ['intro', 'exam', 'results'].forEach(function (s) { $(s).classList.toggle('hidden', s !== id); });
    $('timerBox').classList.toggle('hidden', id !== 'exam');
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ intro */
  function initIntro() {
    stopTimer();
    $('pauseOverlay').classList.add('hidden');
    $('agree').checked = false;
    $('startBtn').disabled = true;
    $('agree').onchange = function () { $('startBtn').disabled = !$('agree').checked; };
    $('startBtn').onclick = function () {
      if (st && !st.submitted && !window.confirm('You have an unfinished attempt of ' + PAPERS[paper].name + '. Discard it and start again?')) return;
      st = fresh(); save(); clearPlan(); startExam();
    };
    $('resumeBtn').onclick = startExam;
    $('viewResultBtn').onclick = showResults;
    Array.prototype.forEach.call(document.querySelectorAll('input[name="paper"]'), function (r) {
      r.checked = r.value === paper;
      r.onchange = function () { if (r.checked) { selectPaper(r.value); initIntro(); } };
    });
    Object.keys(PAPERS).forEach(function (p) { $('pstat' + p).textContent = paperStatus(p); });
    $('resumeBtn').textContent = st && st.pausedAt ? 'Resume Paused Test' : 'Resume Saved Test';
    $('resumeBtn').classList.toggle('hidden', !(st && !st.submitted));
    $('viewResultBtn').classList.toggle('hidden', !(st && st.submitted));
    show('intro');
  }
  function paperStatus(p) {
    var x = null;
    try { x = JSON.parse(localStorage.getItem(PAPERS[p].key) || 'null'); } catch (e) { /* ignore */ }
    if (!x || !Array.isArray(x.ans)) return 'Not attempted';
    if (x.submitted) {
      var qs = PAPERS[p].qs, c = 0, w = 0;
      qs.forEach(function (q, i) { if (x.ans[i] === q.a) c++; else if (x.ans[i] !== null) w++; });
      return 'Completed · ' + fmtNum(c - w * NEGATIVE) + ' / ' + qs.length;
    }
    return x.pausedAt ? 'Paused' : 'In progress';
  }

  /* ------------------------------------------------------------------ exam */
  function startExam() {
    if (!st) { initIntro(); return; }
    if (!st.pausedAt && Date.now() >= st.deadline) { submit(true); return; }
    show('exam');
    goTo(st.cur || 0);
    if (st.pausedAt) showPause();
    else startTimer();
  }

  /* ------------------------------------------------------------------ pause */
  function pause() {
    if (!st || st.submitted || st.pausedAt) return;
    st.pausedAt = Date.now();
    save();
    stopTimer();
    closePalette();
    $('confirmModal').classList.add('hidden');
    showPause();
  }
  function showPause() {
    stopTimer();
    $('timer').textContent = fmt(remaining());
    $('pauseLeft').textContent = fmt(remaining());
    $('pauseOverlay').classList.remove('hidden');
    $('resumePauseBtn').focus();
  }
  function resumeFromPause() {
    if (!st || !st.pausedAt) return;
    var gap = Math.max(0, Date.now() - st.pausedAt);
    st.deadline += gap;
    st.pausedMs = (st.pausedMs || 0) + gap;
    st.pauses = (st.pauses || 0) + 1;
    st.pausedAt = null;
    save();
    $('pauseOverlay').classList.add('hidden');
    startTimer();
  }

  function goTo(i) {
    st.cur = Math.max(0, Math.min(N - 1, i));
    st.seen[st.cur] = true;
    save();
    renderQuestion();
    renderPalette();
  }

  function renderQuestion() {
    var i = st.cur, q = Q[i];
    $('qno').textContent = 'Question ' + (i + 1) + ' of ' + N;
    $('qlevel').textContent = LV[q.level];
    $('qtext').innerHTML = q.q;
    var form = $('options');
    form.innerHTML = '';
    q.o.forEach(function (text, k) {
      var label = document.createElement('label');
      label.className = 'opt' + (st.ans[i] === k ? ' sel' : '');
      label.setAttribute('data-testid', 'opt-' + k);
      label.innerHTML = '<input type="radio" name="opt" value="' + k + '"' + (st.ans[i] === k ? ' checked' : '') + '>' +
        '<span class="ol">' + LETTERS[k] + '.</span><span class="ot">' + text + '</span>';
      label.querySelector('input').addEventListener('change', function () { choose(k); });
      form.appendChild(label);
    });
    $('prevBtn').disabled = i === 0;
    $('nextBtn').textContent = i === N - 1 ? 'Save' : 'Save & Next ▸';
    $('markBtn').textContent = st.mark[i] ? 'Remove Review Mark' : (i === N - 1 ? 'Mark for Review' : 'Mark for Review & Next');
  }

  function choose(k) {
    st.ans[st.cur] = k;
    save();
    Array.prototype.forEach.call($('options').children, function (el, j) { el.classList.toggle('sel', j === k); });
    renderPalette();
  }

  function renderPalette() {
    var c = counts();
    var rows = [['nv', 'Not Visited'], ['na', 'Not Answered'], ['ans', 'Answered'], ['mr', 'Marked for Review'], ['amr', 'Answered & Marked']];
    $('counts').innerHTML = rows.map(function (r) {
      return '<li data-testid="count-' + r[0] + '"><span class="st st-' + r[0] + '">' + c[r[0]] + '</span>' + r[1] + '</li>';
    }).join('');
    var grid = $('pgrid');
    if (grid.children.length !== N) {
      grid.innerHTML = '';
      for (var i = 0; i < N; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(i + 1);
        b.setAttribute('data-testid', 'pal-' + (i + 1));
        b.addEventListener('click', (function (n) { return function () { goTo(n); closePalette(); }; })(i));
        grid.appendChild(b);
      }
    }
    for (var j = 0; j < N; j++) {
      var s = status(j);
      var btn = grid.children[j];
      btn.className = 'pbtn st st-' + s + (j === st.cur ? ' cur' : '');
      btn.setAttribute('data-status', s);
      btn.setAttribute('aria-label', 'Question ' + (j + 1) + ': ' + statusName(s));
    }
    $('paletteToggle').textContent = 'Questions (' + (c.ans + c.amr) + '/' + N + ') ▸';
  }
  function statusName(s) {
    return { nv: 'not visited', na: 'not answered', ans: 'answered', mr: 'marked for review', amr: 'answered and marked for review' }[s];
  }

  function bindExamButtons() {
    $('prevBtn').onclick = function () { goTo(st.cur - 1); };
    $('nextBtn').onclick = function () { if (st.cur < N - 1) goTo(st.cur + 1); else { renderPalette(); openPalette(); } };
    $('markBtn').onclick = function () {
      if (st.mark[st.cur]) { st.mark[st.cur] = false; save(); renderQuestion(); renderPalette(); return; }
      st.mark[st.cur] = true; save();
      if (st.cur < N - 1) goTo(st.cur + 1); else { renderQuestion(); renderPalette(); }
    };
    $('clearBtn').onclick = function () { st.ans[st.cur] = null; save(); renderQuestion(); renderPalette(); };
    $('submitBtn').onclick = openConfirm;
    $('paletteToggle').onclick = openPalette;
    $('paletteClose').onclick = closePalette;
    $('scrim').onclick = closePalette;
    $('cancelSubmit').onclick = function () { $('confirmModal').classList.add('hidden'); };
    $('pauseBtn').onclick = pause;
    $('resumePauseBtn').onclick = resumeFromPause;
    $('pauseHomeBtn').onclick = initIntro;
    $('homeBtn').onclick = initIntro;
    $('confirmSubmit').onclick = function () { $('confirmModal').classList.add('hidden'); submit(false); };
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { $('confirmModal').classList.add('hidden'); closePalette(); }
    });
  }
  function isDrawer() { return window.matchMedia('(max-width: 900px)').matches; }
  function openPalette() {
    if (!isDrawer()) { $('submitBtn').focus(); return; } // desktop: the palette is always visible beside the question
    $('palette').classList.add('open');
    $('scrim').classList.remove('hidden');
  }
  function closePalette() { $('palette').classList.remove('open'); $('scrim').classList.add('hidden'); }

  function openConfirm() {
    closePalette();
    var c = counts();
    var left = Math.max(0, remaining());
    $('confirmTable').innerHTML =
      row('Answered (including answered & marked)', c.ans + c.amr) +
      row('Not answered', c.na + c.mr + c.nv) +
      row('Marked for review', c.mr + c.amr) +
      row('Not visited', c.nv) +
      row('Time remaining', fmt(left));
    $('confirmModal').classList.remove('hidden');
    $('cancelSubmit').focus();
    function row(k, v) { return '<tr><td>' + k + '</td><td>' + v + '</td></tr>'; }
  }

  /* ------------------------------------------------------------------ timer */
  function startTimer() {
    stopTimer();
    tick();
    tickHandle = setInterval(tick, 250);
  }
  function stopTimer() { if (tickHandle) { clearInterval(tickHandle); tickHandle = null; } }
  function tick() {
    if (!st || st.submitted || st.pausedAt) { stopTimer(); return; }
    var left = remaining();
    if (left <= 0) { $('timer').textContent = '00:00'; submit(true); return; }
    $('timer').textContent = fmt(left);
    $('timerBox').classList.toggle('warn', left <= 5 * 60 * 1000 && left > 60 * 1000);
    $('timerBox').classList.toggle('danger', left <= 60 * 1000);
  }
  function fmt(ms) {
    var s = Math.ceil(ms / 1000), m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  /* ------------------------------------------------------------------ submit & results */
  function submit(auto) {
    if (!st || st.submitted) { showResults(); return; }
    if (st.pausedAt) return; // a paused test cannot be submitted (the overlay hides the exam)
    stopTimer();
    st.submitted = true;
    st.auto = !!auto;
    st.submittedAt = Math.min(Date.now(), st.deadline);
    save();
    $('confirmModal').classList.add('hidden');
    closePalette();
    showResults();
  }

  function evaluate() {
    var per = {}, rows = [], c = 0, w = 0, u = 0;
    Object.keys(T).forEach(function (t) { per[t] = { n: 0, c: 0, w: 0, u: 0, wrongQs: [], unQs: [] }; });
    Q.forEach(function (q, i) {
      var a = st.ans[i], res = a === null ? 'unanswered' : a === q.a ? 'correct' : 'wrong';
      var p = per[q.topic];
      p.n++;
      if (res === 'correct') { c++; p.c++; }
      else if (res === 'wrong') { w++; p.w++; p.wrongQs.push(i + 1); }
      else { u++; p.u++; p.unQs.push(i + 1); }
      rows.push({ q: q, i: i, res: res, mine: a, marked: st.mark[i] });
    });
    var score = Math.round((c - w * NEGATIVE) * 100) / 100;
    return { c: c, w: w, u: u, score: score, per: per, rows: rows };
  }

  function showResults() {
    if (!st || !st.submitted) { initIntro(); return; }
    stopTimer();
    var r = evaluate();
    show('results');

    var taken = Math.max(0, (st.submittedAt || Date.now()) - st.startedAt - (st.pausedMs || 0));
    $('resTitle').textContent = 'Your Result – ' + PAPERS[paper].name;
    $('resMeta').textContent = 'Submitted ' + new Date(st.submittedAt).toLocaleString() + ' · time taken ' + fmt(taken) +
      (st.pauses ? ' (paused ' + st.pauses + (st.pauses === 1 ? ' time' : ' times') + ', ' + fmt(st.pausedMs) + ' not counted)' : '') +
      ' · marking +1 / −⅓ (assumed scheme)';
    $('autoNotice').classList.toggle('hidden', !st.auto);

    var acc = r.c + r.w ? Math.round((r.c / (r.c + r.w)) * 100) : 0;
    $('scoreCards').innerHTML =
      card('main', fmtNum(r.score) + ' / ' + N, 'Score (with −⅓ negative marking)', 'score') +
      card('', r.c + ' / ' + N, 'Score without negative marking', 'raw') +
      card('good', r.c, 'Correct', 'correct') +
      card('bad', r.w, 'Incorrect', 'wrong') +
      card('', r.u, 'Unanswered', 'unanswered') +
      card('', acc + '%', 'Accuracy (of attempted)', 'accuracy') +
      card('', fmt(taken), 'Time taken', 'time');

    renderTopics(r);
    renderRevise(r);
    renderReview(r);
    renderPlan(r);
    renderRevision(r);
    $('printBtn').onclick = function () { setFilter('all'); window.print(); };
    $('retakeBtn').onclick = retake;

    function card(cls, v, k, id) { return '<div class="sc ' + cls + '" data-testid="sc-' + id + '"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
  }
  function fmtNum(x) { return (Math.round(x * 100) / 100).toString(); }
  function pct(p) { return p.n ? Math.round((p.c / p.n) * 100) : 0; }
  function isWeak(p) { return pct(p) < 60 || p.w >= 2; }

  function renderTopics(r) {
    var html = '<thead><tr><th>Topic</th><th class="hide-sm">Syllabus unit</th><th class="num">Qs</th><th class="num">✔</th><th class="num">✘</th><th class="num">–</th><th class="num">%</th><th>Performance</th></tr></thead><tbody>';
    Object.keys(T).forEach(function (t) {
      var p = r.per[t], v = pct(p), lvl = v >= 75 ? '' : v >= 50 ? 'mid' : 'low';
      html += '<tr data-topic="' + t + '"><td>' + T[t].name + '</td><td class="hide-sm">' + T[t].unit + '</td><td class="num">' + p.n + '</td><td class="num">' + p.c +
        '</td><td class="num">' + p.w + '</td><td class="num">' + p.u + '</td><td class="num"><b>' + v + '%</b></td><td><div class="bar ' + lvl + '"><span style="width:' + v + '%"></span></div></td></tr>';
    });
    $('topicTable').innerHTML = html + '</tbody>';
    var weak = Object.keys(T).filter(function (t) { return isWeak(r.per[t]); });
    $('weakBox').innerHTML = weak.length
      ? '<div class="weak"><b>Weak topics – revise these first:</b> ' + weak.map(function (t) { return T[t].name + ' (' + pct(r.per[t]) + '%)'; }).join('; ') + '.</div>'
      : '<div class="strong"><b>No weak topic.</b> You scored at least 60% in every topic with at most one mistake. Keep revising the advanced questions.</div>';
  }

  function renderRevise(r) {
    var wrongSubs = [], unSubs = [];
    r.rows.forEach(function (x) {
      if (x.res === 'wrong' && wrongSubs.indexOf(x.q.sub) < 0) wrongSubs.push(x.q.sub);
      if (x.res === 'unanswered' && unSubs.indexOf(x.q.sub) < 0) unSubs.push(x.q.sub);
    });
    var html = wrongSubs.length
      ? wrongSubs.map(function (s) { return '<span class="chip">' + s + '</span>'; }).join('')
      : '<span class="chip ok">No incorrect answers – excellent!</span>';
    if (unSubs.length) html += '<p class="small muted" style="width:100%;margin:.6rem 0 .2rem">Not attempted (learn these too):</p>' +
      unSubs.map(function (s) { return '<span class="chip" style="background:#f1f3f6;border-color:#cfd5de;color:#3d4554">' + s + '</span>'; }).join('');
    $('reviseChips').innerHTML = html;

    var wrong = r.rows.filter(function (x) { return x.res === 'wrong'; });
    $('wrongList').innerHTML = wrong.length
      ? wrong.map(function (x) {
          return '<a class="wrong-link" href="#rq-' + (x.i + 1) + '" data-q="' + (x.i + 1) + '">Q' + (x.i + 1) + ' · ' + x.q.sub +
            ' (you: ' + LETTERS[x.mine] + ', correct: ' + LETTERS[x.q.a] + ')</a>';
        }).join('')
      : '<p class="muted">None.</p>';
    Array.prototype.forEach.call($('wrongList').querySelectorAll('a'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        setFilter('all');
        var el = $('rq-' + a.getAttribute('data-q'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function renderReview(r) {
    $('review').innerHTML = r.rows.map(function (x) {
      var q = x.q, n = x.i + 1;
      var resTag = x.res === 'correct' ? '<span class="tag res-correct">✔ Correct</span>'
        : x.res === 'wrong' ? '<span class="tag res-wrong">✘ Incorrect</span>' : '<span class="tag res-un">– Not answered</span>';
      var opts = q.o.map(function (o, k) {
        var cls = k === q.a ? 'ok' : (k === x.mine ? 'bad' : '');
        var mk = (k === q.a ? '<span class="mk">✔ correct answer</span>' : '') + (k === x.mine ? '<span class="mk">← your answer</span>' : '');
        return '<li class="' + cls + '"><b>' + LETTERS[k] + '.</b> ' + o + mk + '</li>';
      }).join('');
      var wrongs = Object.keys(q.wrong).map(Number).sort().map(function (k) {
        return '<li><b>' + LETTERS[k] + '</b> is wrong: ' + q.wrong[k] + '</li>';
      }).join('');
      var steps = q.steps ? '<p><b>Step-by-step solution</b></p><ol>' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '';
      return '<article class="rq ' + x.res + '" id="rq-' + n + '" data-res="' + x.res + '" data-marked="' + (x.marked ? 1 : 0) + '" data-testid="rq-' + n + '">' +
        '<div class="rq-head"><b>Q' + n + '.</b>' + resTag + '<span class="tag">' + LV[q.level] + '</span><span class="tag">' + T[q.topic].name + '</span>' +
        '<span class="tag">' + q.sub + '</span>' + (q.src ? '<span class="tag src">Source: ' + q.src + '</span>' : '') + (x.marked ? '<span class="tag">Marked for review</span>' : '') + '</div>' +
        '<div class="qtext">' + q.q + '</div><ul class="rq-opts">' + opts + '</ul>' +
        '<div class="ex"><p><b>Correct answer: ' + LETTERS[q.a] + '</b></p>' +
        '<p><b>Key idea.</b> ' + q.concept + '</p>' +
        '<p><b>Why ' + LETTERS[q.a] + ' is correct.</b> ' + q.why + '</p>' + steps +
        '<p><b>Why the other options are wrong</b></p><ul>' + wrongs + '</ul></div></article>';
    }).join('');
    Array.prototype.forEach.call($('filters').querySelectorAll('.chip-btn'), function (b) {
      b.onclick = function () { setFilter(b.getAttribute('data-f')); };
    });
    setFilter('all');
  }
  function setFilter(f) {
    Array.prototype.forEach.call($('filters').querySelectorAll('.chip-btn'), function (b) { b.classList.toggle('active', b.getAttribute('data-f') === f); });
    Array.prototype.forEach.call($('review').children, function (el) {
      var res = el.getAttribute('data-res'), marked = el.getAttribute('data-marked') === '1';
      var showIt = f === 'all' || (f === 'marked' ? marked : res === f);
      el.classList.toggle('hidden', !showIt);
    });
  }

  /* ------------------------------------------------------------------ 10-day plan */
  function renderPlan(r) {
    var order = Object.keys(T).map(function (t, idx) { return { t: t, idx: idx, p: r.per[t] }; });
    order.sort(function (a, b) { return pct(a.p) - pct(b.p) || b.p.w - a.p.w || a.idx - b.idx; });
    var days = [];
    function note(o) {
      var miss = o.p.wrongQs.concat(o.p.unQs).sort(function (a, b) { return a - b; });
      return ' <span class="muted">(your score ' + o.p.c + '/' + o.p.n + (miss.length ? '; re-read the explanations of Q' + miss.join(', Q') : '') + ')</span>';
    }
    for (var d = 0; d < 5; d++) {
      var o = order[d];
      days.push('<b>' + T[o.t].name + '</b>' + (isWeak(o.p) ? ' <span class="tag res-wrong">weak</span>' : '') + ' — ' + C.plan.blocks[o.t] + note(o));
    }
    days.push('<b>' + T[order[5].t].name + '</b> and <b>' + T[order[6].t].name + '</b> — ' + C.plan.blocks[order[5].t] + ' ' + C.plan.blocks[order[6].t] + note(order[5]) + note(order[6]));
    days = days.concat(C.plan.practice, C.plan.final);
    var done = loadPlan();
    $('plan').innerHTML = days.map(function (txt, i) {
      return '<li><label><input type="checkbox" data-day="' + i + '"' + (done[i] ? ' checked' : '') + '><span><span class="d">Day ' + (i + 1) + ':</span> ' + txt + '</span></label></li>';
    }).join('');
    Array.prototype.forEach.call($('plan').querySelectorAll('input'), function (cb) {
      cb.addEventListener('change', function () { var x = loadPlan(); x[+cb.getAttribute('data-day')] = cb.checked; try { localStorage.setItem(PLAN_KEY, JSON.stringify(x)); } catch (e) { /* ignore */ } });
    });
  }
  function loadPlan() { try { return JSON.parse(localStorage.getItem(PLAN_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function clearPlan() { try { localStorage.removeItem(PLAN_KEY); } catch (e) { /* ignore */ } }

  function renderRevision(r) {
    var focus = C.focus && C.focus[paper];
    $('revision').innerHTML = (focus ? '<div class="rev-sec focus-sec"><h3>Focus notes for ' + PAPERS[paper].name + ' <span class="tag res-wrong">read first</span></h3><ul>' +
      focus.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></div>' : '') + C.revision.map(function (sec) {
      var weak = isWeak(r.per[sec.topic]);
      return '<div class="rev-sec"><h3>' + sec.title + (weak ? ' <span class="tag res-wrong">focus</span>' : '') + '</h3><ul>' +
        sec.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    $('pyq').innerHTML = C.pyq.map(function (p) { return '<li>' + p + '</li>'; }).join('');
  }

  function retake() {
    if (!window.confirm('Start a fresh attempt? Your current answers and result will be cleared.')) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    clearPlan();
    st = null;
    initIntro();
  }

  /* ------------------------------------------------------------------ boot */
  bindExamButtons();
  selectPaper(initialPaper());
  if (!st) initIntro();
  else if (st.submitted) showResults();
  else startExam(); // handles the paused state and an expired deadline
})();
