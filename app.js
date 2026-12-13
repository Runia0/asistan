/*
 * Runia0 Asistan — arayüz ve arama motoru
 * ES5 ile yazıldı: iOS 9 (iPhone 4S) dahil eski tarayıcılarda çalışır.
 * Gerçek bir yapay zekâ değildir: yazılanı Türkçe'ye uygun şekilde sadeleştirip
 * bilgi bankasındaki (data.js) konularla puanlayarak eşleştirir.
 */
(function () {
  'use strict';

  var KB = window.KB;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function hasClass(e, c) { return (' ' + e.className + ' ').indexOf(' ' + c + ' ') >= 0; }
  function addClass(e, c) { if (!hasClass(e, c)) e.className = (e.className + ' ' + c).replace(/^\s+/, ''); }
  function removeClass(e, c) { e.className = (' ' + e.className + ' ').replace(' ' + c + ' ', ' ').replace(/^\s+|\s+$/g, ''); }

  // ================= ARAMA MOTORU =================

  var FOLD = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function norm(s) {
    s = String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
    s = s.replace(/[çğıöşüâîû]/g, function (c) { return FOLD[c]; });
    return s.replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').replace(/^ | $/g, '');
  }

  var STOP = {};
  KB.stop.forEach(function (w) { STOP[norm(w)] = true; });

  function tokens(q) {
    return norm(q).split(' ').filter(function (t) { return t.length >= 2 && !STOP[t]; });
  }

  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev.push(j);
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  // Bir kelime kökünün bir kullanıcı kelimesiyle ne kadar eşleştiği
  function wordScore(w, t) {
    if (t.indexOf(w) === 0) return w.length >= 4 ? 3 : 2;                   // yaktım ← yak
    if (w.length >= 4 && t.length >= 4 && w.indexOf(t) === 0) return 2;     // kısaltılmış yazım
    if (w.length >= 5 && t.length >= 5 && lev(t.slice(0, w.length), w) <= 1) return 1.5; // yazım hatası
    return 0;
  }

  // Konuların anahtar kelimelerini bir kez hazırla
  KB.topics.forEach(function (tp) {
    tp._kw = tp.kw.map(function (k) { return norm(k).split(' '); });
    norm(tp.title).split(' ').forEach(function (w) {
      if (w.length >= 4 && !STOP[w]) tp._kw.push([w, '*title']);
    });
  });
  KB.talk.forEach(function (t) { t._kw = t.kw.map(function (k) { return norm(k).split(' '); }); });

  function scoreItem(kws, toks) {
    var total = 0;
    for (var i = 0; i < kws.length; i++) {
      var words = kws[i], isTitle = words[1] === '*title';
      if (isTitle) words = [words[0]];
      if (words.length === 1) {
        var best = 0;
        for (var j = 0; j < toks.length; j++) best = Math.max(best, wordScore(words[0], toks[j]));
        total += isTitle ? Math.min(best, 1) : best;
      } else {
        // ifade: tüm kelimeleri bulunmalı
        var ok = true, sum = 0;
        for (var k = 0; k < words.length && ok; k++) {
          var b2 = 0;
          for (var m = 0; m < toks.length; m++) b2 = Math.max(b2, wordScore(words[k], toks[m]));
          if (!b2) ok = false; else sum += b2;
        }
        if (ok) total += sum + 2;
      }
    }
    return total;
  }

  var URGENT_WORDS = ['nefes', 'bilinc', 'kan', 'acil', 'oluyor', 'morar', 'bayil', 'carp', 'dustu', 'yardim'];

  function search(q) {
    var toks = tokens(q);
    if (!toks.length) return { toks: toks, list: [] };
    var urgent = toks.some(function (t) { return URGENT_WORDS.some(function (u) { return t.indexOf(u) === 0; }); });
    var list = KB.topics.map(function (tp) {
      var s = scoreItem(tp._kw, toks);
      if (s > 0 && urgent && tp.urgent) s += 0.5;
      return { tp: tp, s: s };
    }).filter(function (r) { return r.s >= 2; });
    list.sort(function (a, b) { return b.s - a.s; });
    return { toks: toks, list: list };
  }

  function talkMatch(q) {
    var toks = tokens(q);
    var raw = norm(q).split(' ');
    var best = null, bs = 0;
    KB.talk.forEach(function (t) {
      var s = scoreItem(t._kw, toks.length ? toks : raw);
      if (s > bs) { bs = s; best = t; }
    });
    return bs >= 2 ? { t: best, s: bs } : null;
  }

  // ================= ARAYÜZ =================

  var catById = {}, topicById = {};
  KB.cats.forEach(function (c) { catById[c.id] = c; });
  KB.topics.forEach(function (t) { topicById[t.id] = t; });

  var chat = $('chat'), form = $('form'), input = $('q'), chipsEl = $('chips');
  var catList = $('cat-list');

  function scrollDown() {
    setTimeout(function () { chat.scrollTop = chat.scrollHeight; }, 30);
  }

  function addUser(text) {
    var m = el('div', 'msg me');
    var b = el('div', 'bubble');
    b.appendChild(document.createTextNode(text));
    m.appendChild(b);
    chat.appendChild(m);
    scrollDown();
  }

  function botShell() {
    var m = el('div', 'msg bot');
    m.appendChild(el('img', 'av'));
    m.firstChild.src = 'logo.png';
    m.firstChild.alt = '';
    var b = el('div', 'bubble');
    m.appendChild(b);
    return { m: m, b: b };
  }

  var busy = false;
  function addBot(build, delay) {
    var s = botShell();
    var dots = el('div', 'typing', '<i></i><i></i><i></i>');
    s.b.appendChild(dots);
    chat.appendChild(s.m);
    scrollDown();
    busy = true;
    setTimeout(function () {
      s.b.removeChild(dots);
      build(s.b);
      addClass(s.m, 'in');
      busy = false;
      // uzun cevaplarda baştan okunabilsin diye mesajın başına kaydır
      setTimeout(function () {
        if (s.m.offsetHeight > chat.clientHeight * 0.8) chat.scrollTop = s.m.offsetTop - 8;
        else chat.scrollTop = chat.scrollHeight;
      }, 30);
    }, delay === undefined ? 650 : delay);
  }

  function topicBtn(tp) {
    var b = el('button', 'tbtn' + (tp.urgent ? ' urg' : ''), '<span>' + tp.icon + '</span>' + tp.title);
    b.setAttribute('data-topic', tp.id);
    return b;
  }

  function renderTopic(b, tp) {
    var h = '<div class="ans-h"><span class="ic">' + tp.icon + '</span><span>' + tp.title + '</span></div>';
    if (tp.urgent) h += '<a class="callbar" href="tel:112">📞 Durum ciddiyse hemen <b>112</b>\'yi ara</a>';
    if (tp.call === '114') h += '<a class="callbar alt" href="tel:114">☎️ <b>114</b> Ulusal Zehir Danışma Merkezi</a>';
    if (tp.call === '187') h += '<a class="callbar alt" href="tel:187">☎️ <b>187</b> Doğalgaz Acil (binanın dışından ara)</a>';
    if (tp.intro) h += '<p class="intro">' + tp.intro + '</p>';
    h += '<ol class="steps">';
    tp.steps.forEach(function (s, i) {
      h += '<li style="-webkit-animation-delay:' + (0.08 * i) + 's;animation-delay:' + (0.08 * i) + 's">' + s + '</li>';
    });
    h += '</ol>';
    if (tp.when && tp.when.length) {
      h += '<div class="box warn"><div class="box-h">🚑 Şu durumlarda 112\'yi ara</div><ul>';
      tp.when.forEach(function (w) { h += '<li>' + w + '</li>'; });
      h += '</ul></div>';
    }
    if (tp.dont && tp.dont.length) {
      h += '<div class="box no"><div class="box-h">❌ Yapma</div><ul>';
      tp.dont.forEach(function (w) { h += '<li>' + w + '</li>'; });
      h += '</ul></div>';
    }
    if (tp.note) h += '<div class="note">💡 ' + tp.note + '</div>';
    b.innerHTML = h;
    if (tp.rel && tp.rel.length) {
      var r = el('div', 'rel');
      r.appendChild(el('div', 'rel-h', 'İlgili konular'));
      tp.rel.forEach(function (id) { if (topicById[id]) r.appendChild(topicBtn(topicById[id])); });
      b.appendChild(r);
    }
  }

  function showTopic(tp, delay) {
    addBot(function (b) { renderTopic(b, tp); }, delay);
  }

  function showCats(text) {
    addBot(function (b) {
      b.innerHTML = '<p>' + text + '</p>';
      var w = el('div', 'catgrid');
      KB.cats.forEach(function (c) {
        var x = el('button', 'cbtn', '<span>' + c.icon + '</span>' + c.name);
        x.setAttribute('data-cat', c.id);
        w.appendChild(x);
      });
      b.appendChild(w);
    });
  }

  function showCategory(id) {
    var c = catById[id];
    if (!c) return;
    addUser(c.icon + ' ' + c.name);
    addBot(function (b) {
      b.innerHTML = '<p><b>' + c.icon + ' ' + c.name + '</b> ile ilgili konular:</p>';
      var w = el('div', 'tlist');
      KB.topics.forEach(function (tp) { if (tp.cat === id) w.appendChild(topicBtn(tp)); });
      b.appendChild(w);
    }, 450);
  }

  function ask(text) {
    text = String(text).replace(/^\s+|\s+$/g, '');
    if (!text || busy) return;
    addUser(text);
    var res = search(text);
    var talk = talkMatch(text);
    // sohbet kalıbı, konu eşleşmesinden güçlüyse
    if (talk && (!res.list.length || talk.s >= res.list[0].s)) {
      addBot(function (b) {
        b.innerHTML = '<p>' + talk.t.say + '</p>';
        if (talk.t.cats) {
          var w = el('div', 'catgrid');
          KB.cats.forEach(function (c) {
            var x = el('button', 'cbtn', '<span>' + c.icon + '</span>' + c.name);
            x.setAttribute('data-cat', c.id);
            w.appendChild(x);
          });
          b.appendChild(w);
        }
      });
      return;
    }
    if (!res.list.length) {
      addBot(function (b) {
        b.innerHTML = '<p>Bunu tam anlayamadım. 🤔 Biraz daha farklı anlatabilir misin? Örneğin: <i>"elimi sıcak su haşladı"</i> ya da <i>"burnum kanıyor"</i>.</p>' +
          '<p class="small">Acil bir durumdaysan beklemeden <a href="tel:112"><b>112</b></a>\'yi ara.</p>';
        var w = el('div', 'catgrid');
        KB.cats.forEach(function (c) {
          var x = el('button', 'cbtn', '<span>' + c.icon + '</span>' + c.name);
          x.setAttribute('data-cat', c.id);
          w.appendChild(x);
        });
        b.appendChild(w);
      });
      return;
    }
    var top = res.list[0];
    showTopic(top.tp);
    // yakın puanlı başka konular varsa öner
    var alts = res.list.slice(1, 4).filter(function (r) { return r.s >= top.s * 0.6 && (top.tp.rel || []).indexOf(r.tp.id) < 0; });
    if (alts.length) {
      setTimeout(function () {
        addBot(function (b) {
          b.innerHTML = '<p class="small">Bunları da kastetmiş olabilirsin:</p>';
          var w = el('div', 'tlist');
          alts.forEach(function (r) { w.appendChild(topicBtn(r.tp)); });
          b.appendChild(w);
        }, 300);
      }, 800);
    }
  }

  // Sohbet içindeki düğmeler
  chat.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== chat) {
      if (t.getAttribute) {
        var tid = t.getAttribute('data-topic');
        if (tid && topicById[tid] && !busy) {
          addUser(topicById[tid].icon + ' ' + topicById[tid].title);
          showTopic(topicById[tid], 450);
          return;
        }
        var cid = t.getAttribute('data-cat');
        if (cid && !busy) { showCategory(cid); return; }
      }
      t = t.parentNode;
    }
  }, false);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = '';
    input.blur();
    ask(v);
  }, false);

  // Hızlı öneriler
  var QUICK = [
    ['🔥', 'Yanık', 'yanik'], ['🩸', 'Kanama', 'kanama'], ['❤️', 'Kalp masajı', 'cpr'], ['🫁', 'Boğulma', 'bogulma'],
    ['😵', 'Bayılma', 'bayilma'], ['🦴', 'Kırık', 'kirik'], ['☠️', 'Zehirlenme', 'zehir'], ['🏚️', 'Depremde ne yapılır?', 'deprem'],
    ['🎒', 'Deprem çantası', 'canta'], ['📞', 'Acil numaralar', 'numaralar']
  ];
  QUICK.forEach(function (q) {
    var b = el('button', 'chip', '<span>' + q[0] + '</span>' + q[1]);
    b.setAttribute('data-topic', q[2]);
    chipsEl.appendChild(b);
  });
  chipsEl.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== chipsEl && !t.getAttribute('data-topic')) t = t.parentNode;
    if (!t || t === chipsEl || busy) return;
    var tp = topicById[t.getAttribute('data-topic')];
    addUser(tp.icon + ' ' + tp.title);
    showTopic(tp, 450);
  }, false);

  // Kategori listesi (geniş ekranda sol panel, telefonda çekmece)
  KB.cats.forEach(function (c) {
    var li = el('button', 'catrow', '<span class="ci">' + c.icon + '</span><span class="cn">' + c.name + '</span><span class="ca">›</span>');
    li.setAttribute('data-cat', c.id);
    catList.appendChild(li);
  });
  catList.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== catList && !t.getAttribute('data-cat')) t = t.parentNode;
    if (!t || t === catList || busy) return;
    closePanels();
    showCategory(t.getAttribute('data-cat'));
  }, false);

  // Telefonda paneller
  var app = $('app'), shade = $('shade');
  function closePanels() { removeClass(app, 'cats-open'); removeClass(app, 'info-open'); }
  $('menu-btn').addEventListener('click', function () { closePanels(); addClass(app, 'cats-open'); }, false);
  $('info-btn').addEventListener('click', function () { closePanels(); addClass(app, 'info-open'); }, false);
  shade.addEventListener('click', closePanels, false);
  var closers = document.querySelectorAll('.panel-close');
  for (var i = 0; i < closers.length; i++) closers[i].addEventListener('click', closePanels, false);

  // ================= AÇILIŞ ANİMASYONU =================

  var splash = $('splash'), opened = false;
  function openApp() {
    if (opened) return;
    opened = true;
    addClass(splash, 'go');
    beat();
    setTimeout(function () {
      app.style.display = '';
      setTimeout(function () { addClass(app, 'show'); }, 30);
    }, 600);
    setTimeout(function () {
      splash.style.display = 'none';
      if (!chat.children.length) greet();
    }, 1300);
  }
  function greet() {
    addBot(function (b) {
      b.innerHTML = '<p>Merhaba! 👋</p><p>Ben <b>Runia0 Asistan</b>. Acil durumlarda sana doğru ve pratik bilgiler vermek için buradayım.</p>' +
        '<p>Sorununu kendi kelimelerinle yazabilir ya da aşağıdaki önerilerden birini seçebilirsin.</p>';
    }, 900);
  }
  function replay() {
    closePanels();
    opened = false;
    removeClass(splash, 'go');
    splash.style.display = '';
    removeClass(app, 'show');
  }
  $('logo-btn').addEventListener('click', openApp, false);
  $('brand').addEventListener('click', replay, false);
  document.addEventListener('keydown', function (e) {
    if (!opened && (e.keyCode === 13 || e.keyCode === 32)) { e.preventDefault(); openApp(); }
  }, false);

  // Kalp atışı sesi (ses kilidi açılırsa)
  function beat() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      var ctx = new AC();
      [0, 0.22].forEach(function (t0, k) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = k ? 55 : 65;
        o.connect(g); g.connect(ctx.destination);
        var t = ctx.currentTime + t0;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        if (o.start) { o.start(t); o.stop(t + 0.22); } else { o.noteOn(t); o.noteOff(t + 0.22); }
      });
    } catch (e) { /* ses yoksa sorun değil */ }
  }

  // Yıldızlar
  (function () {
    var sky = $('stars');
    for (var k = 0; k < 40; k++) {
      var s = el('i');
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 45) + '%';
      var d = (2 + Math.random() * 4).toFixed(1) + 's', dl = (Math.random() * 4).toFixed(1) + 's';
      s.style.webkitAnimationDuration = d; s.style.animationDuration = d;
      s.style.webkitAnimationDelay = dl; s.style.animationDelay = dl;
      if (Math.random() < 0.25) s.className = 'big';
      sky.appendChild(s);
    }
  })();

  // Ana ekrana eklenen uygulamada sayfanın lastik gibi esnemesini engelle
  document.addEventListener('touchmove', function (e) {
    var t = e.target;
    while (t && t !== document.body) {
      if (t.id === 'chat' || t.id === 'chips' || t.id === 'cats' || t.id === 'info') return;
      t = t.parentNode;
    }
    e.preventDefault();
  }, false);

  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* yoksay */ });
  }

  // Test ve hata ayıklama için
  window.R0 = { search: search, ask: ask, open: openApp };
})();
