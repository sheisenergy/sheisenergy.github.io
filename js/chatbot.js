// هي طاقة — She Is Energy | scripted chatbot engine
// Pure client-side: no API, no key, nothing leaves the browser.
// The answers live in js/chatbot-ar.js and js/chatbot-en.js, which set window.SIE_BOT.
(function(){
  'use strict';

  var cfg = window.SIE_BOT;
  if (!cfg || !cfg.intents || !cfg.intents.length) return;

  // ---------- normalisation: Arabic spelling variants, digits, punctuation ----------
  function norm(s){
    s = String(s || '').toLowerCase();
    s = s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');       // tashkeel + tatweel
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[٠-٩]/g, function(d){ return String(d.charCodeAt(0) - 1632); });
    s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  var byId = {};
  var courseIds = {};
  cfg.intents.forEach(function(it){
    it.kn = it.k.map(norm);
    if (it.q) it.kn.push(norm(it.q));          // the suggested question always finds its own answer
    byId[it.id] = it;
    if (it.grp === 'courses') courseIds[it.id] = true;
  });

  // ---------- matching ----------
  function best(raw){
    var t = norm(raw);
    if (!t) return null;
    var found = null, top = 0;
    cfg.intents.forEach(function(it){
      var s = 0;
      it.kn.forEach(function(k){
        if (!k) return;
        if (t === k) { s += 40; return; }
        if (t.indexOf(k) > -1) s += Math.min(k.length, 10) + 2 + (k.indexOf(' ') > -1 ? 8 : 0);
      });
      if (s > top) { top = s; found = it; }
    });
    return top >= 6 ? found : null;
  }

  function followType(t){
    var f = cfg.follow || {};
    for (var type in f){
      if (!f.hasOwnProperty(type)) continue;
      var words = f[type];
      for (var i = 0; i < words.length; i++){
        if (t.indexOf(norm(words[i])) > -1) return type;
      }
    }
    return null;
  }

  // ---------- answer choice ----------
  var lastId = null;
  var lastVariant = {};

  function pick(it){
    var a = it.a;
    if (!a || !a.length) return '';
    if (a.length === 1) return a[0];
    var i = Math.floor(Math.random() * a.length);
    if (i === lastVariant[it.id]) i = (i + 1) % a.length;
    lastVariant[it.id] = i;
    return a[i];
  }

  // ---------- UI ----------
  var log = document.getElementById('botLog');
  var chipsEl = document.getElementById('botChips');
  var form = document.getElementById('botForm');
  var input = document.getElementById('botInput');
  var send = document.getElementById('botSend');
  if (!log || !form || !input) return;

  if (cfg.ui) {
    if (cfg.ui.placeholder) input.setAttribute('placeholder', cfg.ui.placeholder);
    if (send && cfg.ui.send) { send.textContent = cfg.ui.send; send.setAttribute('aria-label', cfg.ui.send); }
  }
  if (chipsEl && cfg.ui && cfg.ui.chipHead) chipsEl.setAttribute('aria-label', cfg.ui.chipHead);

  function scrollDown(){ log.scrollTop = log.scrollHeight; }

  function addBubble(who, text, link){
    var row = document.createElement('div');
    row.className = 'msg is-' + who;
    var bub = document.createElement('div');
    bub.className = 'bub';
    bub.appendChild(document.createTextNode(text));
    if (link) {
      var line = document.createElement('div');
      line.className = 'bub-link';
      if (link.lead) line.appendChild(document.createTextNode(link.lead + ' '));
      var a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.t;
      line.appendChild(a);
      line.appendChild(document.createTextNode('.'));
      bub.appendChild(line);
    }
    row.appendChild(bub);
    log.appendChild(row);
    scrollDown();
  }

  function showTyping(){
    var row = document.createElement('div');
    row.className = 'msg is-bot';
    row.id = 'botTyping';
    var bub = document.createElement('div');
    bub.className = 'bub';
    bub.innerHTML = '<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>';
    row.appendChild(bub);
    log.appendChild(row);
    scrollDown();
  }

  function renderChips(ids){
    if (!chipsEl) return;
    chipsEl.innerHTML = '';
    (ids && ids.length ? ids : cfg.chips).forEach(function(id){
      var it = byId[id];
      if (!it || !it.q) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bot-chip';
      b.textContent = it.q;
      b.addEventListener('click', function(){ ask(it.q); });
      chipsEl.appendChild(b);
    });
  }

  var busy = false;

  function resolve(text){
    var hit = best(text);
    if (hit) return hit;
    var t = norm(text);
    var type = followType(t);
    if (!type || !lastId) return null;
    var last = byId[lastId];
    if (!last) return null;
    if (type === 'more') return last;                       // "tell me more" -> same topic, another wording
    if (last.fu && last.fu[type]) return byId[last.fu[type]] || last;
    if (type === 'cost') return byId['free'] || last;       // the only money answer we have
    if (type === 'time' && courseIds[lastId]) return byId['courseswhen'] || last;
    return last;                                            // short follow-up on the last topic
  }

  function ask(text){
    text = String(text || '').trim();
    if (!text || busy) return;
    busy = true;
    if (send) send.disabled = true;
    input.value = '';
    if (chipsEl) chipsEl.innerHTML = '';
    addBubble('me', text);
    showTyping();

    var it = resolve(text);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var delay = reduce ? 120 : Math.min(1400, 460 + text.length * 16);

    setTimeout(function(){
      var t = document.getElementById('botTyping');
      if (t) t.remove();
      if (it) {
        lastId = it.id;
        addBubble('bot', pick(it), it.link);
        renderChips(it.next);
      } else {
        addBubble('bot', pick(cfg.fallback), cfg.fallback.link);
        renderChips(cfg.chips);
      }
      busy = false;
      if (send) send.disabled = false;
      try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
    }, delay);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    ask(input.value);
  });

  // first message
  var greet = byId['greet'];
  addBubble('bot', greet ? pick(greet) : pick(cfg.fallback));
  renderChips(cfg.chips);
})();
