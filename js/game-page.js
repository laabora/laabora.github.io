(function(){
  var s = document.currentScript;
  var id = s.dataset.game, name = s.dataset.name;
  if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark');
  var url = 'https://laabora.github.io/game/' + id + '/';
  var plays = +(localStorage.getItem('plays_' + id) || 0);
  function paintPlays(){
    var pe = document.getElementById('plays');
    if (pe) pe.textContent = plays ? ('لعبتها ' + plays + ' مرة') : 'لسه ما لعبهاش — جرّبها!';
  }
  paintPlays();
  var play = document.getElementById('playbtn');
  if (play) play.addEventListener('click', function(){
    plays++;
    localStorage.setItem('plays_' + id, plays);
    localStorage.setItem('last_' + id, Date.now());
    var d = new Date();
    var key = 'chal_' + d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
    if (localStorage.getItem('gotd_id') === id && !localStorage.getItem(key)){
      localStorage.setItem(key, '1');
      localStorage.setItem('stars_total', (+localStorage.getItem('stars_total') || 0) + 1);
    }
  });
  var stars = document.querySelectorAll('#rate span');
  var my = +(localStorage.getItem('rate_' + id) || 0);
  function paint(){ stars.forEach(function(st, i){ st.textContent = (i < my) ? '★' : '☆'; }); }
  paint();
  stars.forEach(function(st, i){
    st.addEventListener('click', function(){
      my = i + 1;
      localStorage.setItem('rate_' + id, my);
      paint();
      var ty = document.getElementById('ratety');
      if (ty) ty.textContent = 'شكرًا! تقييمك ' + my + ' من 5';
    });
  });
  var wa = document.getElementById('share-wa');
  if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent('جرب لعبة ' + name + ' على LAABORA: ' + url);
  var fb = document.getElementById('share-fb');
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
})();
