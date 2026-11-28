(function () {
  var $ = function (i) { return document.getElementById(i); };
  var max = 10, TOTAL = 10;
  var EMOJI = ['🍎', '🐟', '⭐', '🎈', '🐥', '🍓', '🚗', '🌼'];
  var PRAISE = ['Barakalla!', 'Zoʻr!', 'Ofarin!', 'Juda yaxshi!', 'Aʼlo!'];
  var st, locked;

  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  $('lvls').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    this.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    b.setAttribute('aria-pressed', 'true');
    max = parseInt(b.dataset.v, 10);
  });

  function show(id) {
    ['start', 'game', 'end'].forEach(function (x) { $(x).classList.toggle('hide', x !== id); });
  }

  function rep(e, n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<span>' + e + '</span>';
    return s;
  }

  function make() {
    var e = EMOJI[r(0, EMOJI.length - 1)];
    var a = r(1, max - 1), b = r(1, max - a), ans = a + b;
    return {
      ans: ans,
      expr: a + ' + ' + b + ' = ?',
      pics: max <= 10
        ? '<span class="grp">' + rep(e, a) + '</span><span class="op">+</span><span class="grp">' + rep(e, b) + '</span>'
        : ''
    };
  }

  function options(ans) {
    var s = {}; s[ans] = 1; var t = 0;
    while (Object.keys(s).length < 3 && t++ < 100) {
      var v = ans + r(1, 3) * (Math.random() < 0.5 ? -1 : 1);
      if (v >= 0) s[v] = 1;
    }
    var k = Object.keys(s).map(Number);
    for (var i = k.length - 1; i > 0; i--) { var j = r(0, i), x = k[i]; k[i] = k[j]; k[j] = x; }
    return k;
  }

  function drawStars() {
    var h = '';
    for (var i = 0; i < TOTAL; i++) {
      h += '<span class="' + (i < st.done ? (st.res[i] ? 'on' : '') : (i === st.done ? 'now' : '')) + '">⭐</span>';
    }
    $('stars').innerHTML = h;
  }

  function start() {
    st = { done: 0, stars: 0, res: [], tried: false };
    show('game'); next();
  }

  function next() {
    if (st.done >= TOTAL) return finish();
    locked = false; st.tried = false;
    var q = make(); st.q = q;
    drawStars();
    $('pics').innerHTML = q.pics;
    $('expr').textContent = q.expr;
    $('msg').className = 'msg'; $('msg').innerHTML = '&nbsp;';
    var box = $('opts'); box.innerHTML = '';
    options(q.ans).forEach(function (v) {
      var b = document.createElement('button');
      b.className = 'opt'; b.textContent = v;
      b.addEventListener('click', function () { answer(v, b); });
      box.appendChild(b);
    });
  }

  function answer(v, btn) {
    if (locked) return;
    if (v === st.q.ans) {
      locked = true;
      btn.classList.add('right', 'pop');
      document.querySelectorAll('.opt').forEach(function (b) { b.disabled = true; });
      $('msg').className = 'msg good';
      $('msg').textContent = PRAISE[r(0, PRAISE.length - 1)];
      st.res[st.done] = !st.tried;
      if (!st.tried) st.stars++;
      st.done++;
      setTimeout(next, 900);
    } else {
      st.tried = true;
      btn.classList.add('wrong'); btn.disabled = true;
      $('opts').classList.remove('shake'); void $('opts').offsetWidth; $('opts').classList.add('shake');
      $('msg').className = 'msg bad';
      $('msg').textContent = 'Yana bir urinib koʻring!';
    }
  }

  function finish() {
    show('end');
    $('final').textContent = st.stars;
    var h = '';
    for (var i = 0; i < TOTAL; i++) h += '<span class="' + (st.res[i] ? 'on' : '') + '">⭐</span>';
    $('endstars').innerHTML = h;
    $('endface').textContent = st.stars >= 8 ? '🥳' : (st.stars >= 5 ? '😊' : '🐻');
    $('endt').textContent = st.stars >= 8 ? 'Ajoyib!' : (st.stars >= 5 ? 'Barakalla!' : 'Yaxshi urinish!');
  }

  $('play').addEventListener('click', start);
  $('again').addEventListener('click', function () { show('start'); });
})();