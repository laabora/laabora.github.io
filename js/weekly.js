/* LAABORA — تحدي الأسبوع: اختيار لعبة الأسبوع بشكل ثابت من غير سيرفر */
window.WEEKLY = (function(){
  var GAMES = ["akwab", "algham", "alwan", "amn", "batt", "bawling", "borg", "daera", "damag", "edrab", "egri", "fadaa", "fakaha", "foaqea", "furn", "gawhara", "halawa", "halawani", "haraf", "hattab", "kobari", "koraa", "koshary", "madfaa", "maghnatees", "mahshi", "masoura", "mawgif", "mayya", "nemra", "orbit", "piano", "qahwa", "qawarib", "qitar", "rally3d", "sada", "sahm", "sakakin", "salla", "sayarat", "taba", "tawseel", "tayara", "timsah", "tobb", "toto", "zigzag"];
  var NAMES = {"akwab": "فين الكورة؟", "algham": "كنز الألغام", "alwan": "ألوان", "amn": "أمن المطار", "batt": "صيد البط", "bawling": "بولينج", "borg": "بُرج", "daera": "الدائرة الملونة", "damag": "دمج الفاكهة", "edrab": "اضرب واكسب", "egri": "اجري واقفز", "fadaa": "حارس الفضاء", "fakaha": "صيد الفاكهة", "foaqea": "فقاعات المدفع", "furn": "فرن البلدي", "gawhara": "منجم الجواهر", "halawa": "حلوى بلدي", "halawani": "الحلواني", "haraf": "اصطاد الحروف", "hattab": "الحطّاب", "kobari": "الكوبري", "koraa": "كورة الألوان", "koshary": "صانع الكشري", "madfaa": "مدفع البالونات", "maghnatees": "صيد بالمغناطيس", "mahshi": "المحشي", "masoura": "وصّل المواسير", "mawgif": "موقف العربيات", "mayya": "صبّ المية", "nemra": "النمرة", "orbit": "قفزة النجمة", "piano": "بلاط البيانو", "qahwa": "صبّ القهوة", "qawarib": "سباق القوارب", "qitar": "قطار السكة", "rally3d": "رالي مصر 3D", "sada": "صدى الألوان", "sahm": "رمي السهام", "sakakin": "رمي السكاكين", "salla": "سلة المحترفين", "sayarat": "سباق التفادي", "taba": "طابة وحيطة", "tawseel": "عامل التوصيل", "tayara": "الطيارة", "timsah": "أسنان التمساح", "tobb": "كسر الطوب", "toto": "توتو لاند", "zigzag": "زجزاج"};
  function monday(d){
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = (d.getDay() + 6) % 7; // 0 = الاتنين
    d.setDate(d.getDate() - day);
    return d;
  }
  function fmt(d){
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function info(offset){
    var m = monday(new Date());
    m.setDate(m.getDate() + (offset || 0) * 7);
    var index = Math.floor(m.getTime() / 604800000);
    var gid = GAMES[((index % GAMES.length) + GAMES.length) % GAMES.length];
    return { id: 'wk-' + fmt(m), game: gid, name: NAMES[gid] || gid, monday: m };
  }
  function daysLeft(){
    var n = monday(new Date());
    n.setDate(n.getDate() + 7);
    return Math.ceil((n - new Date()) / 86400000);
  }
  var REWARDS = [100, 50, 25];
  return { current: function(){ return info(0); }, prev: function(){ return info(-1); }, daysLeft: daysLeft, rewards: REWARDS };
})();
