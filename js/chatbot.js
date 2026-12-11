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

  // Arabic clitics people attach to words: و/ف/ب/ل + ال, and the "ال" article itself.
  function stem(w){
    w = w.replace(/^(وال|بال|فال|كال|لل|ال)/, '').replace(/^(و|ف|ب|ل)(?=[^ ]{3,})/, '');
    return w;
  }

  // capped edit distance, enough to forgive a typo or two
  function editDist(a, b){
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 3;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++){
      cur[0] = i;
      for (j = 1; j <= b.length; j++){
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[b.length];
  }

  var byId = {};
  var courseIds = {};
  cfg.intents.forEach(function(it){
    it.kn = it.k.map(norm).filter(Boolean);
    if (it.q) it.kn.push(norm(it.q));          // the suggested question always finds its own answer
    it.qn = it.q ? norm(it.q) : null;
    it.st = it.kn.map(function(k){ return k.split(' ').map(stem).join(' '); });
    byId[it.id] = it;
    if (it.grp === 'courses') courseIds[it.id] = true;
  });

  // ---------- matching: score every topic, not just one phrase ----------
  var ANSWER_MIN = 9;     // confident enough to answer
  var SUGGEST_MIN = 3;     // close enough to offer as a suggestion

  function tokensOf(t){
    return t.split(' ').filter(Boolean).map(stem);
  }

  function scoreOne(it, t, toks){
    var s = 0, hits = 0;
    for (var n = 0; n < it.kn.length; n++){
      var k = it.kn[n], sk = it.st[n];
      var parts = sk.split(' ');
      var got = 0;
      if (t === k) got = 40;
      else if (t.indexOf(k) > -1) got = Math.min(k.length, 14) + 8 + (parts.length > 1 ? 10 : 0);
      else if (parts.length === 1) {
        // one word: match it as a whole word, and forgive a typo or two
        var w0 = parts[0], bw = 0;
        for (var ti = 0; ti < toks.length; ti++){
          var q0 = toks[ti];
          if (q0 === w0){ bw = Math.max(bw, Math.min(w0.length, 14) + 4); continue; }
          if (w0.length >= 4 && q0.length >= 4){
            var d0 = editDist(w0, q0);
            if (d0 === 1) bw = Math.max(bw, Math.min(w0.length, 14) + (w0.length <= 5 ? 7 : 0));
            else if (d0 === 2 && w0.length >= 7) bw = Math.max(bw, 5);
          }
        }
        got = bw;
      }
      else {
        // every word of the keyword somewhere in the question, in any order
        var all = parts.length > 1;
        for (var p = 0; p < parts.length && all; p++){
          var w = parts[p], found = false;
          for (var i = 0; i < toks.length; i++){
            var q = toks[i];
            if (q === w || q.indexOf(w) === 0 || w.indexOf(q) === 0){ found = true; break; }
            if (w.length >= 4 && q.length >= 4){
              var d = editDist(w, q);
              if (d === 1 || (d === 2 && w.length >= 7)){ found = true; break; }
            }
          }
          if (!found) all = false;
        }
        if (all) got = Math.min(k.length, 14) + 3 + (parts.length > 1 ? 9 : 0);
      }
      if (got){ s += got; hits++; }
    }
    // a question that shares most of the words with the topic's own suggested question
    if (it.qn){
      var qw = tokensOf(it.qn), shared = 0;
      qw.forEach(function(w){ if (w.length > 2 && toks.indexOf(w) > -1) shared++; });
      if (qw.length && shared / qw.length >= 0.6) s += 6 + shared;
    }
    return { s: s, hits: hits };
  }

  function ranked(text){
    var t = norm(text);
    if (!t) return [];
    var toks = tokensOf(t);
    var out = [];
    cfg.intents.forEach(function(it){
      var r = scoreOne(it, t, toks);
      if (r.s > 0) out.push({ it: it, s: r.s, hits: r.hits });
    });
    out.sort(function(a, b){ return b.s - a.s; });
    return out;
  }

  function best(text){
    var r = ranked(text);
    if (!r.length) return null;
    var top = r[0];
    if (top.s < ANSWER_MIN) return null;
    var second = r[1] ? r[1].s : 0;
    if (top.s < second * 1.25 && top.s < 22) return null;     // too close to call, offer choices
    if (top.s < 15 && top.s < second * 1.6) return null;      // a weak, ambiguous match: offer choices instead of guessing
    return top.it;
  }

  function nearMisses(text){
    var r = ranked(text);
    var out = [];
    for (var i = 0; i < r.length && out.length < 3; i++){
      if (r[i].s >= SUGGEST_MIN && r[i].it.q) out.push(r[i].it.id);
    }
    if (out.length && out.length < 3){
      (cfg.chips || []).forEach(function(id){
        if (out.length < 3 && out.indexOf(id) < 0 && byId[id] && byId[id].q) out.push(id);
      });
    }
    return out;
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

  // ---------- "I do not get it": walk the same topic down a level ----------
  var deepIdx = {};

  function sequenceOf(it){
    // first answer, then the plainest explanation, then the example, then the fuller text
    var s = [];
    if (it.a && it.a.length) s.push(it.a[0]);
    if (it.ex && it.ex.length) s.push.apply(s, it.ex);
    if (it.a && it.a[1]) s.push(it.a[1]);
    var out = [];
    s.forEach(function(t){ if (t && out.indexOf(t) < 0) out.push(t); });
    return out;
  }

  function deeper(text){
    if (!lastId) return false;
    var last = byId[lastId];
    if (!last) return false;
    var seq = sequenceOf(last);
    var i = (deepIdx[lastId] || 0) + 1;
    if (i >= seq.length) return null;      // nothing deeper to give
    deepIdx[lastId] = i;
    return { it: last, text: seq[i] };
  }

  function resolve(text){
    // "I do not get it" always deepens the answer that just came, before anything else
    if (cfg.follow && cfg.follow.deeper && followType(norm(text)) === 'deeper' && lastId){
      var d = deeper(text);
      return d || { deeper: true };
    }
    var hit = best(text);
    if (hit) return { it: hit };
    var t = norm(text);
    var type = followType(t);
    if (!type || !lastId) return null;
    var last = byId[lastId];
    if (!last) return null;
    // a follow-up is a short question; a full sentence that merely contains "who" or "why" is not
    var nWords = t.split(' ').length;
    if (nWords > 3 && !(last.fu && last.fu[type])) return null;
    if (type === 'more') return { it: last };                // "tell me more" -> same topic, another wording
    if (last.fu && last.fu[type]) return { it: byId[last.fu[type]] || last };
    if (type === 'cost') return { it: byId['free'] || last };
    if (type === 'time' && courseIds[lastId]) return { it: byId['courseswhen'] || last };
    return { it: last };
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

    var res = resolve(text);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var delay = reduce ? 120 : Math.min(1200, 420 + text.length * 12);

    setTimeout(function(){
      var t = document.getElementById('botTyping');
      if (t) t.remove();
      if (res && res.it && res.text) {
        addBubble('bot', res.text, res.it.link);
        renderChips(res.it.next);
      } else if (res && res.it) {
        lastId = res.it.id;
        deepIdx[res.it.id] = 0;
        addBubble('bot', pick(res.it), res.it.link);
        renderChips(res.it.next);
      } else if (res && res.deeper) {
        addBubble('bot', (cfg.ui && cfg.ui.noDeeper) || '', cfg.fallback.link);
        renderChips(cfg.chips);
      } else {
        var near = nearMisses(text);
        if (near.length) {
          // not sure what was meant: offer the closest topics instead of a dead end
          addBubble('bot', (cfg.ui && cfg.ui.suggest) || 'Did you mean one of these?');
          renderChips(near);
        } else {
          addBubble('bot', pick(cfg.fallback), cfg.fallback.link);
          renderChips(cfg.chips);
        }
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
