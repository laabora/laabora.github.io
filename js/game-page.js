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
    if (window.COINS) COINS.add(2);
    localStorage.setItem('last_' + id, Date.now());
    if (window.LB) LB.bumpPlay(id);
    var d = new Date();
    var key = 'chal_' + d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
    if (localStorage.getItem('gotd_id') === id && !localStorage.getItem(key)){
      localStorage.setItem(key, '1');
      localStorage.setItem('stars_total', (+localStorage.getItem('stars_total') || 0) + 1);
      if (window.COINS) COINS.add(10);
    }
  });
  var stars = document.querySelectorAll('#rate span');
  var my = +(localStorage.getItem('rate_' + id) || 0);
  function paint(){ stars.forEach(function(st, i){ st.textContent = (i < my) ? '★' : '☆'; }); }
  paint();
  stars.forEach(function(st, i){
    st.addEventListener('click', function(){
      my = i + 1;
      if (!(+localStorage.getItem('rate_' + id) || 0) && window.COINS) COINS.add(2);
      localStorage.setItem('rate_' + id, my);
      if (window.LB) LB.rate(id, my);
      if (window.LB && window.WEEKLY) LB.rate(id + '@' + WEEKLY.current().id, my);
      paint();
      var ty = document.getElementById('ratety');
      if (ty) ty.textContent = 'شكرًا! تقييمك ' + my + ' من 5';
    });
  });

  var sb = document.getElementById('share-score');
  if (sb) sb.addEventListener('click', function(){
    var best = +localStorage.getItem(id + '_best') || 0;
    var img = new Image();
    img.onload = function(){
      var cv = document.createElement('canvas');
      cv.width = 1080; cv.height = 1080;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#251f21'; ctx.fillRect(0, 0, 1080, 1080);
      ctx.drawImage(img, 290, 120, 500, 500);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
      ctx.font = '800 76px Tajawal, Arial';
      ctx.fillText(name, 540, 720);
      ctx.fillStyle = '#ffd75e';
      ctx.font = '800 110px Tajawal, Arial';
      ctx.fillText(String(best), 540, 860);
      ctx.fillStyle = '#bdb7b4';
      ctx.font = '400 44px Tajawal, Arial';
      ctx.fillText('أحسن نتيجتي على LAABORA', 540, 930);
      ctx.font = '400 36px Arial';
      ctx.fillText('laabora.github.io', 540, 1000);
      cv.toBlob(function(blob){
        var file = new File([blob], 'laabora-' + id + '.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })){
          navigator.share({ files: [file], title: name }).catch(function(){});
        } else {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'laabora-' + id + '.png';
          a.click();
        }
        var ty = document.getElementById('ratety');
        if (ty) ty.textContent = 'الصورة جاهزة — شاركها براحتك!';
      }, 'image/png');
    };
    img.onerror = function(){
      var ty = document.getElementById('ratety');
      if (ty) ty.textContent = 'مش قادر أجهز الصورة دلوقتي';
    };
    img.src = '/img/' + id + '.jpg';
  });
  // إحصائيات عالمية من السيرفر (بتظهر لو فيه نت بس)
  if (window.LB) {
    LB.counters([id]).then(function(rows){
      var c = rows && rows.filter(function(r){ return r.game_id === id; })[0];
      var pe = document.getElementById('plays');
      if (!c || !pe) return;
      var g = document.createElement('div');
      g.className = 'metasub';
      var avg = c.rating_count ? (c.rating_sum / c.rating_count).toFixed(1) : null;
      var txt = 'كل اللاعبين لعبوها ' + c.plays + ' مرة';
      if (avg) txt += ' — تقييمهم ' + avg + '⭐ (' + c.rating_count + ')';
      g.textContent = txt;
      pe.parentNode.insertBefore(g, pe.nextSibling);
    });
  }
  // لوحة السكور العالمية (للصفحات اللي فيها #gboard)
  var gb = document.getElementById('gboard');
  if (gb && window.LB) {
    var gbList = document.getElementById('gboard-list');
    var gbMsg = document.getElementById('gboard-msg');
    function paintBoard(rows){
      if (!gbList) return;
      if (!rows || !rows.length){ gbList.innerHTML = '<li>لسه مفيش نتائج — كن أول واحد!</li>'; return; }
      gbList.innerHTML = rows.map(function(r, i){
        var nm = (r.nick || 'لاعب').replace(/[<>&]/g, '');
        return '<li><span class="gb-nick">' + (i + 1) + '. ' + nm + '</span><span class="gb-score">' + r.best + '</span></li>';
      }).join('');
    }
    LB.topScores(id, 10).then(paintBoard);
    var gbBtn = document.getElementById('gboard-btn');
    if (gbBtn) gbBtn.addEventListener('click', function(){
      var best = +localStorage.getItem(id + '_best') || 0;
      if (!best){ if (gbMsg) gbMsg.textContent = 'العب الأول وبعدين سجّل نتيجتك!'; return; }
      var nickIn = document.getElementById('gboard-nick');
      var nick = nickIn ? nickIn.value.trim().slice(0, 20) : '';
      gbBtn.disabled = true;
      if (gbMsg) gbMsg.textContent = 'بيسجّل...';
      LB.submitScore(id, nick, best).then(function(ok){
        gbBtn.disabled = false;
        if (ok === null){ if (gbMsg) gbMsg.textContent = 'مفيش نت — نتيجتك محفوظة على موبايلك'; return; }
        if (gbMsg) gbMsg.textContent = 'اتسجلت! نتيجتك ' + best;
        LB.topScores(id, 10).then(paintBoard);
      });
    });
  }
  var wa = document.getElementById('share-wa');
  if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent('جرب لعبة ' + name + ' على LAABORA: ' + url);
  var fb = document.getElementById('share-fb');
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
})();
