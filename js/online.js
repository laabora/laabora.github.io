/* LAABORA online — اتصال Supabase بالـ REST مباشرة من غير مكتبات.
   كل الدوال بترجع Promise وبتفشل بهدوء (null / []) لو مفيش نت أو السيرفر مش متاح. */
window.LB = (function(){
  var URL = 'https://gwjdhundoyqhulitwren.supabase.co';
  var KEY = 'sb_publishable_ThgXhxtjimFapi9_rrxFyQ_r0oEmwqP';

  function device(){
    var d = localStorage.getItem('device_id');
    if (!d){
      d = 'd-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
      try { localStorage.setItem('device_id', d); } catch (e) {}
    }
    return d;
  }

  function rpc(name, params){
    return fetch(URL + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: {
        'apikey': KEY,
        'Authorization': 'Bearer ' + KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params || {})
    }).then(function(r){
      if (!r.ok) throw new Error('rpc ' + r.status);
      return r.text();
    }).then(function(t){
      if (!t) return null;
      try { return JSON.parse(t); } catch (e) { return t; }
    });
  }

  function query(path){
    return fetch(URL + '/rest/v1/' + path, {
      headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY }
    }).then(function(r){
      if (!r.ok) throw new Error('query ' + r.status);
      return r.json();
    });
  }

  return {
    device: device,
    bumpPlay: function(game){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('bump_play', { p_game: game }).catch(function(){ return null; });
    },
    rate: function(game, stars){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('rate_game', { p_game: game, p_device: device(), p_stars: stars }).catch(function(){ return null; });
    },
    counters: function(ids){
      if (!navigator.onLine) return Promise.resolve([]);
      var q = ids.map(function(x){ return encodeURIComponent(x); }).join(',');
      return query('counters?select=game_id,plays,rating_sum,rating_count&game_id=in.(' + q + ')')
        .catch(function(){ return []; });
    },
    topScores: function(game, limit){
      if (!navigator.onLine) return Promise.resolve([]);
      return query('scores?select=nick,best,device_id&game_id=eq.' + encodeURIComponent(game) +
        '&order=best.desc&limit=' + (limit || 10)).catch(function(){ return []; });
    },
    submitScore: function(game, nick, score){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('submit_score', { p_game: game, p_device: device(), p_nick: nick, p_score: score })
        .catch(function(){ return null; });
    },
    topRated: function(wkId){
      if (!navigator.onLine) return Promise.resolve([]);
      var q = wkId
        ? 'counters?select=game_id,rating_sum,rating_count&game_id=like.*' + wkId + '&rating_count=gte.1'
        : 'counters?select=game_id,rating_sum,rating_count&rating_count=gte.3&game_id=not.like.*@*';
      return query(q).catch(function(){ return []; });
    },
    getCoins: function(){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('get_coins', { p_device: device() })
        .then(function(v){ return typeof v === 'number' ? v : null; })
        .catch(function(){ return null; });
    },
    setCoins: function(n){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('set_coins', { p_device: device(), p_coins: n })
        .then(function(){ return true; })
        .catch(function(){ return null; });
    },
    createRoom: function(nick){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('create_room', { p_device: device(), p_nick: nick }).catch(function(){ return null; });
    },
    joinRoom: function(code, nick){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('join_room', { p_device: device(), p_code: code, p_nick: nick }).catch(function(){ return null; });
    },
    getRoom: function(code){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('get_room', { p_code: code }).catch(function(){ return null; });
    },
    playMove: function(code, cell){
      if (!navigator.onLine) return Promise.resolve('مفيش نت');
      return rpc('play_move', { p_device: device(), p_code: code, p_cell: cell }).catch(function(){ return 'مفيش نت'; });
    },
    resetRoom: function(code){
      if (!navigator.onLine) return Promise.resolve(null);
      return rpc('reset_room', { p_device: device(), p_code: code }).catch(function(){ return null; });
    },
    sendSuggestion: function(body){
      if (!navigator.onLine) return Promise.resolve('مفيش نت دلوقتي — جرّب تاني لما النت يرجع');
      return rpc('send_suggestion', { p_device: device(), p_body: body })
        .catch(function(){ return 'حصلت مشكلة في الإرسال — جرّب تاني كمان شوية'; });
    },
    listSuggestions: function(pass){
      return rpc('list_suggestions', { p_pass: pass }).catch(function(){ return null; });
    }
  };
})();
