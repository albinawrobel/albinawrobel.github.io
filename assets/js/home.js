/* Home page: situation picker, adoption curve, tabs. Runs in the browser only; nothing is saved or sent. */
(function () {
  // ---- "What are you trying to grow?" ----
  var pills = document.querySelectorAll('.pill');
  var panels = document.querySelectorAll('.answer .panel');
  pills.forEach(function (b) {
    b.addEventListener('click', function () {
      pills.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.id !== 'panel-' + b.getAttribute('data-k'); });
    });
  });

  // ---- How an idea catches on (the Bass curve, as an illustration) ----
  var sp = document.getElementById('sl-p'), sq = document.getElementById('sl-q');
  if (sp && sq) {
    var path = document.getElementById('curve-path'), dot = document.getElementById('curve-dot');
    var label = document.getElementById('curve-label'), read = document.getElementById('curve-read');
    var svg = document.getElementById('curve-svg');
    var T = 40, X0 = 56, X1 = 616, Y0 = 350, Y1 = 36, N = 80;
    var F = function (t, p, q) { var e = Math.exp(-(p + q) * t); return (1 - e) / (1 + (q / p) * e); };
    var draw = function () {
      var p = +sp.value, q = +sq.value, d = '', i, t, x, y;
      for (i = 0; i <= N; i++) {
        t = T * i / N; x = X0 + (X1 - X0) * i / N; y = Y0 - (Y0 - Y1) * F(t, p, q);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      path.setAttribute('d', d);
      var text;
      if (q > p) {
        var ts = Math.log(q / p) / (p + q), fs = (q - p) / (2 * q), pct = Math.round(fs * 100);
        if (ts <= T) {
          var cx = X0 + (X1 - X0) * ts / T, cy = Y0 - (Y0 - Y1) * fs;
          dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('visibility', 'visible');
          label.setAttribute('x', Math.min(cx + 16, X1 - 110)); label.setAttribute('y', cy + 28);
          label.setAttribute('visibility', 'visible');
          text = 'Growth is fastest once about ' + pct + '% of the eventual audience has joined.';
        } else {
          dot.setAttribute('visibility', 'hidden'); label.setAttribute('visibility', 'hidden');
          text = 'Growth is fastest once about ' + pct + '% have joined, but in this setup that moment comes later than the chart shows.';
        }
      } else {
        dot.setAttribute('visibility', 'hidden'); label.setAttribute('visibility', 'hidden');
        text = 'With little word of mouth, growth stays steady and never takes off on its own.';
      }
      read.textContent = text;
      svg.setAttribute('aria-label', 'An S-shaped curve showing how many people have joined over time. ' + text);
    };
    sp.addEventListener('input', draw); sq.addEventListener('input', draw);
    document.querySelectorAll('.preset').forEach(function (b) {
      b.addEventListener('click', function () {
        sp.value = b.getAttribute('data-p'); sq.value = b.getAttribute('data-q'); draw();
      });
    });
    draw();
  }

  // ---- Tabs: How I work / My story ----
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  var select = function (tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n); n.focus();
      }
    });
  });
})();
