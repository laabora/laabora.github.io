(function(){
  var chips = document.querySelectorAll('.chip');
  var cards = [].slice.call(document.querySelectorAll('#all-games .game'));
  var search = document.getElementById('gsearch');
  var cat = 'all';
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
      cat = ch.dataset.cat;
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  var list = window.GAMES || [];
  if (list.length){
    var d = new Date();
    var idx = (d.getFullYear()*372 + d.getMonth()*31 + d.getDate()) % list.length;
    var g = list[idx];
    var el = document.getElementById('gotd');
    if (el) el.innerHTML = '<a class="cover" href="game/' + g.id + '/"><img class="thumb" src="img/' + g.id + '.jpg" alt="' + g.name + '"><h3>' + g.name + '</h3></a>';
  }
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
