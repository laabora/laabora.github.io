(function(){
  var chips = document.querySelectorAll('.chip');
  var grid = document.getElementById('all-games');
  var cards = grid ? [].slice.call(grid.querySelectorAll('.game')) : [];
  var search = document.getElementById('gsearch');
  var cat = 'all';
  var list = window.GAMES || [];
  function idOf(cd){ var a = cd.querySelector('a'); var m = a && a.getAttribute('href').match(/game\/([a-z0-9]+)\//); return m ? m[1] : ''; }
  function apply(){
    var q = (search && search.value || '').trim();
    cards.forEach(function(cd){
      var ok = (cat === 'all' || cd.dataset.cat === cat) && (!q || (cd.dataset.name||'').indexOf(q) >= 0);
      cd.style.display = ok ? '' : 'none';
    });
  }
  chips.forEach(function(ch){
    ch.addEventListener('click', function(){
      chips.forEach(function(c2){ c2.classList.remove('on'); });
      ch.classList.add('on');
      if (ch.dataset.cat === 'pop'){
        cat = 'all';
        var cs = cards.slice();
        cs.sort(function(a, b){ return (+localStorage.getItem('plays_' + idOf(b)) || 0) - (+localStorage.getItem('plays_' + idOf(a)) || 0); });
        cs.forEach(function(c2){ grid.appendChild(c2); });
      } else cat = ch.dataset.cat;
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  var d = new Date();
  var gotd = null;
  if (list.length){
    var idx = (d.getFullYear()*372 + d.getMonth()*31 + d.getDate()) % list.length;
    gotd = list[idx];
    localStorage.setItem('gotd_id', gotd.id);
    var el = document.getElementById('gotd');
    if (el) el.innerHTML = '<a class="cover" href="game/' + gotd.id + '/"><img class="thumb" src="img/' + gotd.id + '.jpg" alt="' + gotd.name + '"><h3>' + gotd.name + '</h3></a>';
  }
  var cont = [];
  list.forEach(function(g){ var t = +localStorage.getItem('last_' + g.id) || 0; if (t) cont.push([t, g]); });
  cont.sort(function(a, b){ return b[0] - a[0]; });
  cont = cont.slice(0, 6);
  var cs2 = document.getElementById('continue-sec');
  if (cs2 && cont.length){
    document.getElementById('continue-row').innerHTML = cont.map(function(p){
      return '<div class="game"><a class="cover" href="game/' + p[1].id + '/"><img class="thumb" src="img/' + p[1].id + '.jpg" alt="' + p[1].name + '" loading="lazy"><h3>' + p[1].name + '</h3></a></div>';
    }).join('');
    cs2.style.display = 'block';
  }
  var key = 'chal_' + d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
  var stars = +localStorage.getItem('stars_total') || 0;
  var cd = document.getElementById('challenge');
  if (cd && gotd){
    cd.innerHTML = localStorage.getItem(key)
      ? '⭐ تحدي النهاردة مكتمل! مجموع نجومك: ' + stars
      : '🎯 تحدي اليوم: العب <a href="game/' + gotd.id + '/">لعبة اليوم</a> واكسب نجمة! نجومك: ' + stars;
  }
  var rb = document.getElementById('randbtn');
  if (rb) rb.addEventListener('click', function(){
    if (!list.length) return;
    var g = list[Math.floor(Math.random()*list.length)];
    location.href = 'game/' + g.id + '/';
  });
  if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark');
  var tb = document.getElementById('darkbtn');
  if (tb) tb.addEventListener('click', function(){
    var on = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', on ? 'dark' : 'light');
    tb.textContent = on ? '☀️' : '🌙';
  });
  if (tb && localStorage.getItem('theme') === 'dark') tb.textContent = '☀️';
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); deferred = e;
    var b = document.getElementById('installbtn');
    if (b) b.style.display = 'inline-block';
  });
  var ib = document.getElementById('installbtn');
  if (ib) ib.addEventListener('click', function(){
    if (deferred){ deferred.prompt(); deferred = null; }
    else { var st = document.getElementById('install-steps'); if (st) st.scrollIntoView({behavior:'smooth'}); }
  });
})();
