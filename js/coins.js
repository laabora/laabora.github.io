var _sk = localStorage.getItem('skin'); if (_sk) document.documentElement.dataset.skin = _sk;
var _fr = localStorage.getItem('frame'); if (_fr) document.documentElement.dataset.frame = _fr;
window.COINS = (function(){
  var KEY = 'coins_total';
  function get(){ return +localStorage.getItem(KEY) || 0; }
  function paint(){
    var el = document.getElementById('coin-balance');
    if (el) el.textContent = '🪙 ' + get();
  }
  var _t = null;
  function push(){
    if (!window.LB) return;
    var val = get();
    LB.setCoins(val).then(function(ok){
      if (ok) localStorage.setItem('coins_pushed', String(val));
    });
  }
  function syncSoon(){
    clearTimeout(_t);
    _t = setTimeout(push, 1500);
  }
  function set(n){
    localStorage.setItem(KEY, Math.max(0, Math.floor(n)));
    paint();
    syncSoon();
    return get();
  }
  function add(n){ return set(get() + n); }
  function pull(){
    if (!window.LB) return;
    LB.getCoins().then(function(v){
      if (v === null) return;
      var local = get();
      var pushed = +localStorage.getItem('coins_pushed') || 0;
      if (v > local && v > pushed){
        // قروش اتكسبت من جهاز تاني — اعتمد رصيد السيرفر
        localStorage.setItem(KEY, v);
        localStorage.setItem('coins_pushed', String(v));
        paint();
      } else if (local > v){
        // قروش اتكسبت أوفلاين — ارفعها للسيرفر
        push();
      }
    });
  }
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ paint(); pull(); });
  } else { paint(); pull(); }
  return { get: get, set: set, add: add, paint: paint };
})();
