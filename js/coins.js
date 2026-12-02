window.COINS = (function(){
  var KEY = 'coins_total';
  function get(){ return +localStorage.getItem(KEY) || 0; }
  function paint(){
    var el = document.getElementById('coin-balance');
    if (el) el.textContent = '🪙 ' + get();
  }
  function add(n){
    localStorage.setItem(KEY, get() + n);
    paint();
    return get();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
  return { get: get, add: add, paint: paint };
})();
