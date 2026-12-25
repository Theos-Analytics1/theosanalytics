/* Theos Analytics — site behaviour. Vanilla JS, no build step. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'hello@theosanalytics.co';
  /* Paste a Formspree (or similar) endpoint here, e.g. 'https://formspree.io/f/xxxxxxxx', so enquiries are delivered straight to the inbox. While empty, the form opens the visitor's email app instead. */
  var FORM_ENDPOINT = '';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>';

  /* ---------- theme ---------- */
  var root = document.documentElement, themeBtn = $('#themeBtn');
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  function paintThemeIcon() { if (!themeBtn) return; themeBtn.innerHTML = isDark()
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'); }
  if (themeBtn) { paintThemeIcon(); themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark'; root.setAttribute('data-theme', next);
    try { localStorage.setItem('theos-theme', next); } catch (e) {} paintThemeIcon(); }); }

  /* ---------- nav ---------- */
  var nav = $('.nav'), menuBtn = $('#menuBtn'), links = $('#navLinks');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  if (menuBtn && links) {
    menuBtn.addEventListener('click', function () { var o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
    $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });
  }

  /* ---------- scroll reveal ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (n) {
      var sibs = $$('.rv', n.parentElement); n.style.setProperty('--rd', Math.min(sibs.indexOf(n), 5) * 80 + 'ms'); io.observe(n); });
  } else { rv.forEach(function (n) { n.classList.add('seen'); }); }

  /* ---------- counters ---------- */
  function fmt(v, dec) { return Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
  function count(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-dec') || '0', 10),
        pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '';
    function paint(v) { el.firstChild.nodeValue = pre + fmt(v, dec) + suf; }
    if (reduce) { paint(to); return; }
    var t0 = null, dur = 1500;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); paint(to * e); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  $$('[data-count]').forEach(function (el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    el.insertBefore(document.createTextNode((el.getAttribute('data-pre') || '') + fmt(to, dec) + (el.getAttribute('data-suf') || '')), el.firstChild);
    if (el.hasAttribute('data-now')) { setTimeout(function () { count(el); }, 900); return; }
    if ('IntersectionObserver' in window && !reduce) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { count(el); o.disconnect(); } }, { threshold: .6 }); o.observe(el);
    }
  });

  /* ---------- card spotlight ---------- */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.spot'); if (!c) return;
    var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive: true });

  /* ---------- hero dashboard ---------- */
  var chartBox = $('#dchart');
  if (chartBox) {
    var svgOpen = function (w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="'; };
    var views = {
      position: function () {
        var rows = [['Competitor A', 88], ['You', 84], ['Competitor B', 79], ['Competitor C', 66], ['Competitor D', 58]], W = 460, H = 214, x0 = 112, x1 = 410;
        var s = svgOpen(W, H) + 'Competitive position index. Competitor A 88, You 84, Competitor B 79, Competitor C 66, Competitor D 58.">';
        [0, 25, 50, 75, 100].forEach(function (t) { var x = x0 + (x1 - x0) * t / 100; s += '<line class="grid" x1="' + x + '" x2="' + x + '" y1="4" y2="186"/><text x="' + x + '" y="206" text-anchor="middle">' + t + '</text>'; });
        rows.forEach(function (r, i) {
          var y = 14 + i * 36, w = (x1 - x0) * r[1] / 100, me = r[0] === 'You';
          s += '<text x="0" y="' + (y + 13) + '" style="' + (me ? 'fill:var(--ink);font-weight:600' : '') + '">' + r[0] + '</text>' +
               '<rect class="grow" style="--i:' + i + '" x="' + x0 + '" y="' + y + '" width="' + w + '" height="20" rx="5" fill="' + (me ? 'var(--accent)' : 'var(--rule)') + '"/>' +
               '<text class="val fade" style="animation-delay:' + (.5 + i * .07) + 's" x="' + (x0 + w + 8) + '" y="' + (y + 14) + '">' + r[1] + '</text>';
        });
        return { title: 'Competitive position index', sub: 'Composite of pricing, digital, product and acquisition scores (0 to 100)', svg: s + '</svg>' };
      },
      market: function () {
        var you = [14.2, 14.9, 15.1, 15.8, 16.4, 16.9, 17.7, 18.4], b = [19.4, 19.6, 19.2, 19.0, 18.9, 18.6, 18.5, 18.1],
            lab = ['', "Q2 '25", '', "Q4 '25", '', "Q2 '26", '', "Q4 '26"], W = 460, H = 214, L = 34, R = 66, T = 12, B = 30, mn = 12, mx = 20;
        var X = function (i) { return L + (W - L - R) * i / 7; }, Y = function (v) { return T + (H - T - B) * (1 - (v - mn) / (mx - mn)); };
        var path = function (a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' '); };
        var s = svgOpen(W, H) + 'Market share over eight quarters. You rise from 14.2 percent to 18.4 percent and pass Competitor B, which falls from 19.4 to 18.1 percent.">' +
          '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".22"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>';
        [12, 14, 16, 18, 20].forEach(function (t) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/><text x="0" y="' + (Y(t) + 4) + '">' + t + '%</text>'; });
        lab.forEach(function (t, i) { if (t) s += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + t + '</text>'; });
        s += '<path class="fade" d="' + path(you) + ' L' + X(7) + ' ' + Y(mn) + ' L' + X(0) + ' ' + Y(mn) + 'Z" fill="url(#ga)" style="animation-delay:.9s"/>' +
             '<path class="draw" pathLength="1" d="' + path(b) + '" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 4" style="stroke-dasharray:.02 .02"/>' +
             '<path class="draw" pathLength="1" d="' + path(you) + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
             '<circle class="fade" style="animation-delay:1.5s" cx="' + X(7) + '" cy="' + Y(you[7]) + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>' +
             '<text class="val fade" style="animation-delay:1.5s" x="' + (X(7) + 10) + '" y="' + (Y(you[7]) - 2) + '">You 18.4%</text>' +
             '<text class="fade" style="animation-delay:1.5s" x="' + (X(7) + 10) + '" y="' + (Y(b[7]) + 14) + '">B 18.1%</text></svg>';
        return { title: 'Market share, last eight quarters', sub: 'You pass Competitor B in Q4 after seven quarters behind', svg: s };
      },
      opps: function () {
        var W = 460, H = 214, L = 30, T = 8, R = 8, B = 26, iw = W - L - R, ih = H - T - B;
        var pts = [['Segment A', .78, .84, 24, true], ['Segment B', .46, .72, 17, false], ['Channel D', .72, .46, 15, false], ['Region C', .3, .42, 13, false], ['Segment E', .18, .16, 10, false]];
        var s = svgOpen(W, H) + 'Opportunity matrix. Segment A has the highest attractiveness and entry ease and is the priority.">' +
          '<rect x="' + L + '" y="' + T + '" width="' + iw + '" height="' + ih + '" rx="8" fill="none" stroke="var(--rule)"/>' +
          '<line class="grid" x1="' + (L + iw / 2) + '" x2="' + (L + iw / 2) + '" y1="' + T + '" y2="' + (T + ih) + '"/><line class="grid" x1="' + L + '" x2="' + (L + iw) + '" y1="' + (T + ih / 2) + '" y2="' + (T + ih / 2) + '"/>' +
          '<text x="' + (L + iw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">Entry ease</text>' +
          '<text transform="translate(10 ' + (T + ih / 2) + ') rotate(-90)" text-anchor="middle">Attractiveness</text>';
        pts.forEach(function (p, i) {
          var cx = L + iw * p[1], cy = T + ih * (1 - p[2]);
          s += '<g class="fade" style="animation-delay:' + (.2 + i * .12) + 's"><circle cx="' + cx + '" cy="' + cy + '" r="' + p[3] + '" fill="' + (p[4] ? 'var(--accent)' : 'var(--accent-soft)') + '" stroke="var(--accent)" stroke-width="1.5"/>' +
               '<text x="' + cx + '" y="' + (cy + p[3] + 13) + '" text-anchor="middle" style="' + (p[4] ? 'fill:var(--ink);font-weight:600' : '') + '">' + p[0] + (p[4] ? ' · priority' : '') + '</text></g>';
        });
        return { title: 'Opportunity matrix', sub: 'Five opportunities scored on market attractiveness and entry ease', svg: s + '</svg>' };
      }
    };
    var tabs = $$('.d-tabs button');
    var show = function (k) {
      var v = views[k](); chartBox.innerHTML = '<h4>' + v.title + '</h4><div class="sub-l">' + v.sub + '</div><div class="chart">' + v.svg + '</div>';
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.getAttribute('data-view') === k); }); };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.getAttribute('data-view')); stopAuto(); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); } });
    });
    var order = ['position', 'market', 'opps'], idx = 0, timer = null;
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
    show('position');
    if (!reduce) { setTimeout(function () { timer = setInterval(function () { idx = (idx + 1) % order.length; show(order[idx]); }, 6500); }, 4500); }
    /* gentle tilt that follows the pointer */
    var frame = $('#frame');
    if (frame && !reduce && matchMedia('(hover: hover)').matches) {
      window.addEventListener('pointermove', function (e) {
        var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        frame.style.transform = 'perspective(1400px) rotateX(' + (-y * 2).toFixed(2) + 'deg) rotateY(' + (x * 2.6).toFixed(2) + 'deg)'; }, { passive: true });
    }
  }

  /* ---------- process progress ---------- */
  var steps = $('.steps');
  if (steps) {
    var items = $$('.step', steps);
    var upd = function () {
      var r = steps.getBoundingClientRect(), vh = window.innerHeight, vertical = getComputedStyle(steps).gridTemplateColumns.split(' ').length === 1;
      var p = vertical ? (vh * .62 - r.top) / r.height : (vh * .8 - r.top) / (vh * .45);
      p = Math.max(0, Math.min(1, p)); steps.style.setProperty('--p', p.toFixed(3));
      items.forEach(function (s, i) { s.classList.toggle('on', p >= i / items.length + (i ? .02 : 0) - .001 || (reduce && true)); });
    };
    upd(); window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
  }

  /* ---------- report anatomy ---------- */
  var anat = $('#anat');
  if (anat) {
    var data = [
      ['Executive summary', 'Decision-first. One page that says what we found, what it means and what to do next.', ['Headline findings in plain language', 'Ranked next actions', 'The risks to watch']],
      ['Competitive landscape', 'Who you really compete with, and how they win.', ['3 to 10 direct competitors profiled', 'Positioning, pricing, digital, product and acquisition', 'Threat scoring matrix']],
      ['Framework analysis', 'The right frameworks, calibrated to your context rather than dropped in from a template.', ['SWOT, PESTLE and Porter\'s Five Forces', 'Ansoff, BCG and the Value Chain where they fit', 'Each framework tied to a decision']],
      ['Opportunity map', 'Where the gaps are, and how big they are.', ['TAM, SAM and SOM with sources cited', 'Underserved segments and persona mapping', 'Entry feasibility with a go or no-go view']],
      ['Recommendations', 'Ranked actions with the reasoning, the risk and the expected outcome.', ['Five prioritised strategic actions', 'Implementation risk for each', 'A 12 to 24 month roadmap']],
      ['Sources and appendix', 'Every claim can be traced back.', ['Annual reports, Statista, IBISWorld', 'SimilarWeb, SEMrush and industry journals', 'Data tables and method notes']]
    ];
    var list = $('.anat-list', anat), pane = $('.anat-pane', anat);
    list.innerHTML = data.map(function (d, i) { return '<button role="tab" id="at' + i + '" aria-selected="' + (i === 0) + '" aria-controls="anatPane" data-i="' + i + '">' + d[0] + '<span>0' + (i + 1) + '</span></button>'; }).join('');
    var sel = function (i) { var d = data[i]; pane.setAttribute('aria-labelledby', 'at' + i);
      pane.innerHTML = '<h3>' + d[0] + '</h3><p>' + d[1] + '</p><ul>' + d[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      $$('button', list).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-i') == i); }); };
    list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) sel(+b.getAttribute('data-i')); });
    sel(0);
  }

  /* ---------- portfolio ---------- */
  var W = window.THEOS_WORK || [];
  function card(w, i) {
    return '<button class="wcard spot" type="button" data-id="' + w.id + '" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
      '<div class="meta"><span>' + w.sectorLabel + '</span><span>' + w.region + '</span></div>' +
      '<h3>' + w.name + '</h3><p class="scope">' + w.scope + '</p>' +
      '<div class="tags">' + w.frameworks.map(function (f) { return '<span class="tag">' + f + '</span>'; }).join('') + '</div>' +
      '<div class="finding"><b>' + w.stat + '</b><span>' + w.statLabel + '</span></div>' +
      '<span class="open">Read the analysis <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button>';
  }
  function viz(v) {
    if (!v) return '';
    var h = '<div class="viz"><h4>' + v.title + '</h4>';
    if (v.type === 'bars') h += v.items.map(function (it) { return '<div class="hbar' + (it[0] === v.hl ? ' hl' : '') + '"><span>' + it[0] + '</span><span class="tr"><span class="fl" data-w="' + (it[1] / v.max * 100) + '"></span></span><b>' + it[1] + (v.suffix || '') + '</b></div>'; }).join('');
    if (v.type === 'levels') h += v.items.map(function (it) { return '<div class="hbar" style="grid-template-columns:1fr auto"><span>' + it[0] + '</span><span class="lvl ' + it[2] + '">' + it[1] + '</span></div>'; }).join('');
    if (v.type === 'leaders') h += v.items.map(function (it) { return '<div class="hbar" style="grid-template-columns:1fr auto"><span>' + it[0] + '</span><b style="color:var(--accent)">' + it[1] + ' leads</b></div>'; }).join('');
    if (v.type === 'segments') { var cols = ['var(--accent)', 'var(--teal)', 'var(--gold)'];
      h += '<div class="seg">' + v.items.map(function (it, i) { return '<i style="width:' + it[1] + '%;background:' + cols[i] + '"></i>'; }).join('') + '</div><div class="legend">' +
        v.items.map(function (it, i) { return '<div><span style="--c:' + cols[i] + '">' + it[0] + '</span><b class="mono">' + it[1] + '%</b></div>'; }).join('') + '</div>'; }
    if (v.type === 'matrix') h += '<div class="matrix" style="aspect-ratio:1.4"><span style="left:8px;bottom:6px">Low ease</span><span style="right:8px;bottom:6px">High ease</span><span style="left:8px;top:6px">High value</span>' +
      v.items.map(function (it) { var r = it[3] ? 30 : 22; return '<i class="' + (it[3] ? 'star' : '') + '" style="left:' + it[1] * 100 + '%;bottom:' + it[2] * 100 + '%;width:' + r * 2 + 'px;height:' + r * 2 + 'px;font-size:' + (it[3] ? '.6rem' : '.55rem') + '">' + it[0] + '</i>'; }).join('') + '</div>';
    return h + '</div>';
  }
  var grid = $('#work');
  if (grid) {
    var state = { s: 'all', f: 'all' };
    var chips = $('#sectorChips'), fsel = $('#fwSelect'), cnt = $('#workCount');
    chips.innerHTML = window.THEOS_SECTORS.map(function (s) { return '<button type="button" data-s="' + s[0] + '" aria-pressed="' + (s[0] === 'all') + '">' + s[1] + '</button>'; }).join('');
    var fws = {}; W.forEach(function (w) { w.frameworks.forEach(function (f) { fws[f] = 1; }); });
    fsel.innerHTML = '<option value="all">All frameworks</option>' + Object.keys(fws).sort().map(function (f) { return '<option>' + f + '</option>'; }).join('');
    var render = function () {
      var list = W.filter(function (w) { return (state.s === 'all' || w.sector === state.s) && (state.f === 'all' || w.frameworks.indexOf(state.f) > -1); });
      grid.innerHTML = list.map(card).join('') || '<p class="muted">No analyses match this filter.</p>';
      cnt.textContent = list.length + (list.length === 1 ? ' analysis' : ' analyses'); };
    chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; state.s = b.getAttribute('data-s');
      $$('button', chips).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); });
    fsel.addEventListener('change', function () { state.f = fsel.value; render(); });
    render();
    var dlg = $('#dlg');
    var open = function (id) {
      var w = W.filter(function (x) { return x.id === id; })[0]; if (!w) return;
      dlg.innerHTML = '<div class="sheet"><button class="icon-btn x" type="button" aria-label="Close" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '<div class="eyebrow">' + w.kind + ' · ' + w.region + '</div><h2>' + w.name + '</h2><p class="lead">' + w.scope + '</p>' +
        '<div class="grid2"><div><h4>What the analysis found</h4><ul>' + w.findings.map(function (f) { return '<li>' + ICON_CHECK + '<span>' + f + '</span></li>'; }).join('') + '</ul>' +
        '<h4 style="margin-top:24px">Frameworks applied</h4><div class="tags">' + w.frameworks.map(function (f) { return '<span class="tag">' + f + '</span>'; }).join('') + '</div></div><div>' + (viz(w.viz) || '<div class="viz"><h4>Format</h4><p class="muted" style="font-size:.93rem">Delivered as an executive PDF report with a supporting deck. Ask for the full brief on the discovery call.</p></div>') + '</div></div>' +
        '<div class="src">Independent analysis based on published sources. Company names and marks belong to their owners and are used for identification only; no affiliation or endorsement is implied.</div>' +
        '<div class="btn-row" style="margin-top:22px"><a class="btn accent" href="contact.html">Ask for a similar analysis</a><button class="btn ghost" type="button" data-close>Close</button></div></div>';
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      requestAnimationFrame(function () { $$('.fl', dlg).forEach(function (f) { f.style.width = f.getAttribute('data-w') + '%'; }); });
      history.replaceState(null, '', '#' + id);
    };
    var close = function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); history.replaceState(null, '', location.pathname + location.search); };
    grid.addEventListener('click', function (e) { var c = e.target.closest('.wcard'); if (c) open(c.getAttribute('data-id')); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
    if (location.hash.length > 1) open(location.hash.slice(1));
  }

  /* home: featured work */
  var feat = $('#featured');
  if (feat) {
    var ids = ['asos', 'sainsburys-tesco', 'godrej'];
    feat.innerHTML = ids.map(function (id, i) { var w = W.filter(function (x) { return x.id === id; })[0]; return w ? card(w, i).replace('<button class="wcard spot" type="button"', '<a class="wcard spot" href="portfolio.html#' + id + '"').replace(/<\/button>$/, '</a>') : ''; }).join('');
  }

  /* ---------- contact form ---------- */
  var form = $('#enquiry');
  if (form) {
    var status = $('#formStatus');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return (form.elements[n].value || '').trim(); };
      var body = 'Name: ' + g('first') + ' ' + g('last') + '\nCompany: ' + g('company') + '\nEmail: ' + g('email') + '\nService of interest: ' + g('service') + '\n\nBrief:\n' + g('brief') + '\n';
      var subject = 'Enquiry: ' + g('service') + (g('company') ? ' (' + g('company') + ')' : '');
      if (FORM_ENDPOINT) {
        status.textContent = 'Sending...';
        fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ name: g('first') + ' ' + g('last'), company: g('company'), email: g('email'), service: g('service'), message: g('brief'), _subject: subject, _replyto: g('email') }) })
          .then(function (r) { if (!r.ok) throw new Error(); status.textContent = 'Thank you. Your enquiry has been sent and we will reply by email within 24 hours on weekdays.'; form.reset(); })
          .catch(function () { status.textContent = 'We could not send that. Please email ' + EMAIL + ' directly.'; });
        return;
      }
      status.textContent = 'Your email app should open with the brief filled in. If it does not, copy the address above and paste the brief into a new message.';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
  $$('.copy').forEach(function (b) { b.addEventListener('click', function () {
    var t = b.getAttribute('data-copy'), done = function () { var o = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () {}); }); });
})();
