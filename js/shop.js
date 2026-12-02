(function(){
  var ITEMS = [
    { id:'skin-nili',    type:'skin',  val:'nili',    name:'ثيم نيلي',    price:50,  demo:'#2a9d8f' },
    { id:'skin-sahrawi', type:'skin',  val:'sahrawi', name:'ثيم صحراوي', price:100, demo:'#d98e32' },
    { id:'skin-lailaki', type:'skin',  val:'lailaki', name:'ثيم ليلكي',  price:200, demo:'#8a4ad6' },
    { id:'skin-neon',    type:'skin',  val:'neon',    name:'ثيم نيون',   price:300, demo:'#39d0d8' },
    { id:'frame-teal',   type:'frame', val:'teal',    name:'إطار كروت ملون', price:80,  demo:'#73a89a' },
    { id:'frame-gold',   type:'frame', val:'gold',    name:'إطار كروت ذهبي', price:150, demo:'#ffd75e' }
  ];
  function owned(){ return (localStorage.getItem('owned_skins')||'').split(',').filter(Boolean); }
  function own(id){ return owned().indexOf(id) >= 0; }
  function msg(t){ var m = document.getElementById('shop-msg'); if (m) m.textContent = t; }
  function paint(){
    var row = document.getElementById('shop-row');
    if (!row) return;
    row.innerHTML = '';
    ITEMS.forEach(function(it){
      var d = document.createElement('div');
      d.className = 'shop-item';
      var state;
      var activeSkin = localStorage.getItem('skin') || '';
      var activeFrame = localStorage.getItem('frame') || '';
      var isActive = (it.type === 'skin' && activeSkin === it.val) || (it.type === 'frame' && activeFrame === it.val);
      if (isActive) state = 'مفعّل ✓';
      else if (own(it.id)) state = 'تفعيل';
      else state = it.price + ' 🪙';
      d.innerHTML = '<span class="demo" style="background:' + it.demo + '"></span><b>' + it.name + '</b><button>' + state + '</button>';
      d.querySelector('button').addEventListener('click', function(){
        if (isActive){
          if (it.type === 'skin'){ localStorage.setItem('skin', ''); document.documentElement.dataset.skin = ''; }
          else { localStorage.setItem('frame', ''); document.documentElement.dataset.frame = ''; }
          paint(); return;
        }
        if (!own(it.id)){
          var bal = COINS.get();
          if (bal < it.price){ msg('محتاج ' + it.price + ' قرش — رصيدك ' + bal + '. العب واكسب!'); return; }
          localStorage.setItem('coins_total', bal - it.price);
          COINS.paint();
          localStorage.setItem('owned_skins', owned().concat([it.id]).join(','));
          msg('مبروك! اشتريت ' + it.name);
        }
        if (it.type === 'skin'){ localStorage.setItem('skin', it.val); document.documentElement.dataset.skin = it.val; }
        else { localStorage.setItem('frame', it.val); document.documentElement.dataset.frame = it.val; }
        paint();
      });
      row.appendChild(d);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
})();
