/* Satz – Trainingslog für E-Ink. Läuft als Seite und in der Android-App (dort über window.Native). */
var N = window.Native || null, KEY = 'satz-v1', S, stack = [], M = null, listFn = null;
var $ = function (id) { return document.getElementById(id); };
var h = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
var num = function (x) { return String(Math.round(x * 100) / 100).replace('.', dec()); };
var norm = function (s) { return s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' '); };

/* ---------- Sprache ---------- */
var EQ_DE = EQ, MU_DE = MU;
function lang() { return S && S.set.lang || 'de'; }
function _(s) { return lang() === 'en' && EN[s] || s; }
function setLang() { var e = lang() === 'en'; EQ = e ? EQ_EN : EQ_DE; MU = e ? MU_EN : MU_DE; document.documentElement.lang = lang(); }
function dec() { return lang() === 'en' ? '.' : ','; }
function addN(n) { return lang() === 'en' ? 'Add ' + n : n + ' hinzufügen'; }
// Vorgegebene Namen werden nur bei der Anzeige übersetzt, gespeichert bleibt das Original
function rn(s) { return ['Beine', 'Freies Training', 'Neue Routine'].indexOf(s) >= 0 ? _(s) : s; }
function sub1(e) { return (lang() === 'en' ? [EQ[e.q], MU[e.p[0]]] : [e.de.split(',')[0], EQ[e.q]]).filter(Boolean).join(' · '); }
function howOf(e) { return lang() === 'en' && HOW_EN[e.n] || e.how; }

/* ---------- Einheit ---------- */
// Gespeichert wird immer in kg, umgerechnet nur bei Anzeige und Eingabe
var LB = 2.2046226218;
function lb() { return S.set.unit === 'lb'; }
function unit(s) { return lb() ? s.replace('kg', 'lb') : s; }
function r2(x) { return Math.round(x * 100) / 100; }
function shown(w) { if (!lb()) return w; var x = r2(w * LB); return x * 4 % 1 ? Math.round(w * LB * 10) / 10 : x; }
function toKg(x) { return lb() ? Math.round(x / LB * 1e5) / 1e5 : x; }
// In der anderen Einheit eingetragen, hier also krumm?
function odd(w) { var x = lb() ? w * LB : w; return Math.abs(x - r2(x)) > 1e-4; }

/* ---------- Daten ---------- */
function fresh() {
  return {
    v: 1, workouts: [], custom: [], pref: {}, active: null,
    set: { rest: 120, sound: true, vib: true, awake: false, auto: false, last: 0, lang: /^de/i.test(navigator.language || 'de') ? 'de' : 'en' },
    routines: SEED.map(function (r) {
      return { id: uid(), name: r[0], items: r[1].map(function (i) { return { ex: i[0], sets: i[1], reps: i[2], rest: i[3] }; }) };
    })
  };
}
function valid(o) { return o && o.v === 1 && Array.isArray(o.workouts) && Array.isArray(o.routines) && Array.isArray(o.custom) && o.set && o.pref; }
function load() {
  var t = null;
  try { t = N ? N.load() : localStorage.getItem(KEY); } catch (e) {}
  var raw = t;
  try { t = JSON.parse(t); } catch (e) { t = null; }
  if (N && raw && !valid(t)) N.corrupt(); // unlesbare Datei beiseitelegen statt überschreiben
  S = valid(t) ? t : window.DEMO ? demo() : fresh();
}
function save() {
  var t = JSON.stringify(S);
  try { if (N) { if (!N.save(t)) toast(_('Speichern fehlgeschlagen')); } else localStorage.setItem(KEY, t); } catch (e) {}
}
function ex(id) {
  var i, l = BASE.concat(S.custom);
  for (i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
  return { id: id, n: _('Gelöschte Übung'), de: '', q: 'MA', t: 'w', p: [], s: [], how: [] };
}
function last(id) {
  for (var i = S.workouts.length - 1; i >= 0; i--)
    for (var j = 0; j < S.workouts[i].items.length; j++)
      if (S.workouts[i].items[j].ex === id) return { at: S.workouts[i].start, sets: S.workouts[i].items[j].sets };
  return null;
}
function sessions(id) {
  var o = [];
  S.workouts.forEach(function (w) { w.items.forEach(function (i) { if (i.ex === id) o.push({ at: w.start, sets: i.sets, w: w.id }); }); });
  return o.reverse();
}
// Ist a besser als b?
function better(t, a, b) {
  if (!b) return true;
  if (t === 't') return a.r > b.r;
  if (a.w !== b.w) return t === 'a' ? a.w < b.w : a.w > b.w;
  return a.r > b.r;
}
function best(t, sets) { return sets.reduce(function (m, s) { return better(t, s, m) ? s : m; }, null); }
function fmt(t, s) {
  if (!s) return '–';
  if (t === 't') return s.r >= 120 ? clock(s.r) + ' min' : s.r + ' s';
  if (t === 'b') return s.w ? '+' + num(shown(s.w)) + ' × ' + s.r : s.r + _(' Wdh.');
  if (t === 'a') return '−' + num(shown(s.w)) + ' × ' + s.r;
  return num(shown(s.w)) + ' × ' + s.r;
}
function clock(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
function day(ts, long) {
  var d = new Date(ts), y = d.getFullYear();
  if (lang() === 'en') return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + (long || y !== new Date().getFullYear() ? ' ' + y : '');
  return ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.' + (long || y !== new Date().getFullYear() ? y : '');
}
function mins(w) { return Math.max(1, Math.round((w.end - w.start) / 60000)); }
function count(w) { return w.items.reduce(function (n, i) { return n + i.sets.length; }, 0); }
function stepOf(e) { var p = S.pref[e.id]; if (lb()) return p && p.stepLb || (e.t === 'a' || e.q === 'MA' || e.q === 'KB' ? 10 : 5); return p && p.step || (e.t === 'a' ? 5 : { LH: 2.5, KH: 2, MA: 5, KA: 2.5, KB: 4 }[e.q] || 2.5); }
function wLabel(e) { return unit(e.t === 'a' ? _('kg Hilfe') : e.t === 'b' ? _('kg Zusatz') : e.q === 'KH' ? _('kg je Hantel') : 'kg'); }

/* ---------- Bildschirme ---------- */
function tp() { return stack[stack.length - 1]; }
function go(v, p) { p = p || {}; p.v = v; stack.push(p); draw(); }
function back() {
  if (M) { M = null; draw(); return 'ok'; }
  if (stack.length < 2) return 'exit';
  stack.pop(); draw(); return 'ok';
}
function tab(v) { stack = [{ v: v }]; draw(); }
function draw() {
  listFn = null;
  var p = tp();
  $('app').innerHTML = M ? modal() : V[p.v](p);
  if (!M && V[p.v].after) V[p.v].after(p);
  if (listFn) fill();
}
function head(t, right, home) {
  return '<header>' + (home ? '' : '<button class="ic" data-a="back" aria-label="' + _('Zurück') + '">‹</button>') + '<h1>' + h(t) + '</h1>' + (right || '') + '</header>';
}
function btn(a, label, cls, x) { return '<button data-a="' + a + '"' + (x != null ? ' data-x="' + h(x) + '"' : '') + ' class="' + (cls || '') + '">' + label + '</button>'; }
function row(a, x, t, sub, right) {
  return '<button class="row" data-a="' + a + '" data-x="' + h(x) + '"><span><b>' + h(t) + '</b>' + (sub ? '<small>' + h(sub) + '</small>' : '') + '</span><i>' + (right == null ? '›' : h(right)) + '</i></button>';
}
function tabs(on) {
  return '<footer class="tabs">' + [['home', _('Training')], ['exs', _('Übungen')], ['hist', _('Verlauf')]].map(function (t) {
    return btn('tab', t[1], on === t[0] ? 'on' : '', t[0]);
  }).join('') + '</footer>';
}
var LIST = '<div class="body"><div class="list" id="list"></div><div class="pager" id="pager" hidden></div></div>';
// Blättern statt Scrollen: so viele Zeilen, wie ganz auf den Schirm passen
function fill() {
  var p = tp(), rows = listFn.rows(), L = $('list'), P = $('pager'), rh = listFn.h || 62, n, k;
  P.hidden = true; L.innerHTML = '';
  n = Math.max(1, Math.floor(L.clientHeight / rh));
  if (rows.length > n) { P.hidden = false; n = Math.max(1, Math.floor(L.clientHeight / rh)); }
  k = Math.ceil(rows.length / n) || 1;
  p.n = n;
  p.pg = Math.min(p.pg || 0, k - 1);
  L.innerHTML = rows.length ? rows.slice(p.pg * n, p.pg * n + n).join('') : '<p class="empty">' + listFn.empty + '</p>';
  P.innerHTML = btn('pg', '‹', '', -1) + '<span>' + (p.pg + 1) + ' / ' + k + '</span>' + btn('pg', '›', '', 1);
  P.firstChild.disabled = !p.pg; P.lastChild.disabled = p.pg === k - 1;
}
function stepper(k, val, label) {
  var f = k === 'w'; // Gewicht im Training: zusätzlich fein in 0,5 kg oder lb
  return '<div class="st' + (f ? ' five' : '') + '">' + btn('st', '−', '', k + ':-1') + (f ? btn('fine', '−' + num(.5), 'fine', -.5) : '') + '<button class="val" data-a="pad" data-x="' + k + '"><b id="v-' + k + '">' + val + '</b><small>' + label + '</small></button>' + (f ? btn('fine', '+' + num(.5), 'fine', .5) : '') + btn('st', '+', '', k + ':1') + '</div>';
}
function toast(t, ms) {
  var e = $('toast'); e.textContent = t; e.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(function () { e.hidden = true; }, ms || 2600);
}

var V = {};
V.home = function () {
  var a = S.active;
  listFn = {
    empty: _('Noch keine Routine. Lege eine an oder starte ein freies Training.'),
    rows: function () {
      return S.routines.map(function (r) {
        var l = null; S.workouts.forEach(function (w) { if (w.rid === r.id) l = w; });
        return row('routine', r.id, rn(r.name), r.items.length + (r.items.length === 1 ? _(' Übung') : _(' Übungen')) + (l ? _(' · zuletzt ') + day(l.start) : ''));
      });
    }
  };
  return head(_('Training'), btn('go', _('Optionen'), 'tx', 'opts'), true) +
    (a ? '<div class="pad">' + btn('resume', _('Weiter: ') + h(rn(a.name)), 'main') + '</div>' : '') + LIST +
    '<div class="duo">' + btn('free', _('Freies Training')) + btn('newr', _('+ Routine')) + '</div>' + tabs('home');
};
function rt(id) { return S.routines.filter(function (r) { return r.id === id; })[0]; }
V.routine = function (p) {
  var r = rt(p.id);
  listFn = {
    empty: _('Noch leer. Über „Ändern“ fügst du Übungen hinzu.'),
    rows: function () {
      return r.items.map(function (i) {
        var e = ex(i.ex), l = last(i.ex);
        return row('exs1', e.id, e.n, i.sets + ' × ' + i.reps + (e.t === 't' ? ' s' : '') + (l ? _(' · zuletzt ') + fmt(e.t, best(e.t, l.sets)) : ''));
      });
    }
  };
  return head(rn(r.name), btn('edit', _('Ändern'), 'tx', r.id)) + LIST + '<div class="pad">' + btn('start', _('Training starten'), 'main', r.id) + '</div>';
};
V.edit = function (p) {
  var r = rt(p.id);
  listFn = {
    empty: _('Füge die erste Übung hinzu.'),
    rows: function () {
      return r.items.map(function (i, k) { var e = ex(i.ex); return '<div class="row ord"><button class="nm" data-a="item" data-x="' + k + '"><b>' + h(e.n) + '</b><small>' + i.sets + ' × ' + i.reps + (e.t === 't' ? ' s' : '') + _(' · Pause ') + clock(i.rest) + '</small></button>' +
        '<button class="ar" data-a="mv" data-x="' + k + ':-1" aria-label="' + _('Nach oben') + '"' + (k ? '' : ' disabled') + '>↑</button><button class="ar" data-a="mv" data-x="' + k + ':1" aria-label="' + _('Nach unten') + '"' + (k < r.items.length - 1 ? '' : ' disabled') + '>↓</button></div>'; });
    }
  };
  return head(_('Routine ändern')) + '<div class="pad inp"><input id="rname" data-i="rname" maxlength="40" placeholder="' + _('Name der Routine') + '" aria-label="' + _('Name der Routine') + '" value="' + h(rn(r.name)) + '"></div>' + LIST +
    '<div class="duo">' + btn('delr', _('Löschen'), '', r.id) + btn('pick', _('+ Übung'), 'main') + '</div>';
};
V.item = function (p) {
  var r = rt(p.id), i = r.items[p.k], e = ex(i.ex);
  return head(e.n) + '<div class="body gap">' + stepper('sets', i.sets, _('Sätze')) + stepper('reps', i.reps, e.t === 't' ? _('Sekunden') : _('Wiederholungen')) + stepper('rest', clock(i.rest), _('Pause')) +
    '</div><div class="duo">' + btn('rmi', _('Entfernen')) + btn('back', _('Fertig'), 'main') + '</div>';
};

/* Übungen */
function found(p) {
  var q = norm(p.q || '').trim().split(' ').filter(Boolean);
  var l = BASE.concat(S.custom).filter(function (e) {
    if (p.eq && e.q !== p.eq) return false;
    if (p.mu && e.p.concat(e.s).indexOf(p.mu) < 0) return false;
    var t = ' ' + norm(e.n + ' ' + e.de);
    return q.every(function (w) { return t.indexOf(w) >= 0; });
  });
  l.sort(function (a, b) {
    var d = p.mu ? (a.p.indexOf(p.mu) < 0) - (b.p.indexOf(p.mu) < 0) : 0;
    return d || (a.n < b.n ? -1 : 1);
  });
  return l;
}
V.exs = function (p) {
  var pick = !!p.pick;
  listFn = {
    empty: _('Nichts gefunden. Du kannst sie als eigene Übung anlegen.'),
    rows: function () {
      return found(p).map(function (e) {
        var on = pick && p.sel.indexOf(e.id) >= 0;
        var sub = sub1(e);
        if (p.mu) sub = (e.p.indexOf(p.mu) < 0 ? _('sekundär') : _('primär')) + ' · ' + sub;
        return row(pick ? 'sel' : 'exs1', e.id, e.n, sub, pick ? (on ? '✓' : '+') : null).replace('class="row"', 'class="row' + (on ? ' sel' : '') + '"');
      });
    }
  };
  return head(pick ? _('Übung wählen') : _('Übungen'), btn('go', _('+ Eigene'), 'tx', 'own'), !pick) +
    '<div class="pad inp"><input id="q" data-i="q" type="search" placeholder="' + _('Suchen, z. B. Latzug') + '" aria-label="' + _('Übung suchen') + '" value="' + h(p.q) + '"></div>' +
    '<div class="duo">' + btn('filt', p.eq ? EQ[p.eq] : _('Alle Geräte'), p.eq ? 'on' : '', 'eq') + btn('filt', p.mu ? MU[p.mu] : _('Alle Muskeln'), p.mu ? 'on' : '', 'mu') + '</div>' + LIST +
    (pick ? '<div class="pad">' + btn('seldone', p.one ? _('Übung antippen') : p.sel.length ? addN(p.sel.length) : _('Übungen antippen'), 'main') + '</div>' : tabs('exs'));
};
V.filt = function (p) {
  var o = p.k === 'eq' ? EQ : MU;
  return head(p.k === 'eq' ? _('Gerät') : _('Muskel')) + '<div class="body"><div class="flow grid" id="flow">' + btn('setf', _('Alle'), 'wide', '') +
    Object.keys(o).map(function (k) { return btn('setf', o[k], '', k); }).join('') + '</div>' + '</div>';
};
V.ex = function (p) {
  var e = ex(p.id), names = function (l) { return l.map(function (m) { return MU[m]; }).join(', ') || '–'; };
  return head(e.n) + '<div class="body"><div class="flow txt" id="flow"><p>' + h(lang() === 'en' ? EQ[e.q] : [e.de, EQ[e.q]].filter(Boolean).join(' · ')) + '</p>' +
    '<dl><dt>' + _('Primär') + '</dt><dd><b>' + names(e.p) + '</b></dd><dt>' + _('Sekundär') + '</dt><dd>' + names(e.s) + '</dd></dl>' +
    (e.how.length ? '<h2>' + _('Ausführung') + '</h2><ol>' + howOf(e).map(function (s) { return '<li>' + h(s) + '</li>'; }).join('') + '</ol>' : '') +
    (e.t === 'a' ? '<p>' + _('Weniger Hilfe bedeutet hier Fortschritt.') + '</p>' : '') +
    '</div>' + '</div>' +
    '<div class="duo">' + (e.id.slice(0, 2) === 'c-' ? btn('go2', _('Bearbeiten'), '', 'own:' + e.id) : '') + btn('exh', _('Verlauf ansehen'), 'main', e.id) + '</div>';
};
V.own = function (p) {
  if (!p.d) { var o = p.id && ex(p.id); p.d = o ? JSON.parse(JSON.stringify(o)) : { n: '', de: '', q: 'MA', t: 'w', p: [], s: [], how: [] }; }
  var d = p.d, T = { w: _('Gewicht × Wdh.'), b: _('Körpergewicht'), a: _('Mit Unterstützung'), t: _('Zeit') };
  return head(p.id ? _('Übung ändern') : _('Eigene Übung')) + '<div class="body gap"><div class="pad inp"><input id="oname" data-i="oname" maxlength="50" placeholder="Name" aria-label="' + _('Name der Übung') + '" value="' + h(d.n) + '"></div>' +
    '<div>' + row('cyc', 'q', _('Gerät'), '', EQ[d.q]) + row('cyc', 't', _('Erfassung'), '', T[d.t]) +
    row('mus', 'p', _('Primäre Muskeln'), d.p.map(function (m) { return MU[m]; }).join(', ') || _('keine gewählt')) + row('mus', 's', _('Sekundäre Muskeln'), d.s.map(function (m) { return MU[m]; }).join(', ') || _('keine gewählt')) + '</div></div>' +
    '<div class="duo">' + (p.id ? btn('delown', _('Löschen')) : '') + btn('saveown', _('Speichern'), 'main') + '</div>';
};
V.mus = function (p) {
  var d = p.d;
  return head(p.k === 'p' ? _('Primäre Muskeln') : _('Sekundäre Muskeln')) + '<div class="body"><div class="flow grid" id="flow">' +
    Object.keys(MU).map(function (k) { return btn('tm', MU[k], d[p.k].indexOf(k) >= 0 ? 'on' : '', k); }).join('') + '</div>' + '</div><div class="pad">' + btn('back', _('Fertig'), 'main') + '</div>';
};

/* Training */
function cur() { return S.active.items[S.active.i]; }
function idx(it) { if (S.active.edit != null) return S.active.edit; for (var i = 0; i < it.sets.length; i++) if (!it.sets[i].done) return i; return -1; }
function left(it) { return it.sets.some(function (s) { return !s.done; }); }
function preset() {
  var a = S.active, it = cur(), k, e, l, pv, d;
  if (!it) return;
  k = idx(it); e = ex(it.ex); l = last(it.ex);
  if (k < 0) { a.draft = null; return; }
  if (it.sets[k].done) { a.draft = { w: it.sets[k].w, r: it.sets[k].r }; return; }
  pv = k ? it.sets[k - 1] : null; l = l ? l.sets : [];
  d = l[k] || pv || l[l.length - 1] || { w: (lb() ? { w: toKg(e.q === 'KH' || e.q === 'KA' ? 20 : 45), a: toKg(65) } : { w: e.q === 'KH' || e.q === 'KA' ? 10 : 20, a: 30 })[e.t] || 0, r: it.reps };
  // Heute anderes Gewicht als beim letzten Mal? Dann damit weitermachen.
  a.draft = { w: pv && l[k - 1] && pv.w !== l[k - 1].w ? pv.w : d.w, r: d.r };
}
function begin(r) {
  S.active = {
    name: r ? r.name : 'Freies Training', rid: r ? r.id : null, start: Date.now(), i: 0, edit: null, restEnd: null,
    items: r ? r.items.map(function (i) { return mk(i.ex, i.sets, i.reps, i.rest); }) : []
  };
  preset(); save(); awake(); stack = [{ v: 'home' }]; go('wo');
  if (!r) go('exs', { pick: 'wo', sel: [] });
}
function mk(id, n, reps, rest) { var s = []; while (n--) s.push({ w: 0, r: 0, done: false }); return { ex: id, reps: reps, rest: rest, sets: s }; }
function awake() { if (N) N.awake(!!(S.active && S.set.awake)); }
V.wo = function () {
  var a = S.active, it = cur(), e, l, k;
  if (!it) return head(rn(a.name)) + '<div class="body"><p class="empty">' + _('Noch keine Übung in diesem Training.') + '</p></div><div class="duo">' + btn('cancelw', _('Verwerfen')) + btn('addw', _('+ Übung'), 'main') + '</div>';
  e = ex(it.ex); l = last(it.ex); k = idx(it);
  return head(rn(a.name) + ' · ' + (a.i + 1) + '/' + a.items.length, '<button class="ic" data-a="go" data-x="wmenu" aria-label="' + _('Übungsmenü') + '">⋯</button>') +
    '<button class="exn" data-a="exs1" data-x="' + h(e.id) + '"><b>' + h(e.n) + '</b><small>' + h(sub1(e)) + '</small></button>' +
    '<div class="sets"><div class="sr hd"><span>' + _('Satz') + '</span><span>' + (l ? _('Zuletzt ') + day(l.at) : _('Zuletzt')) + '</span><span>' + _('Heute') + '</span></div><div id="rows"></div></div>' +
    (k >= 0 ? '<div class="sts">' + (e.t === 't' ? '' : stepper('w', num(shown(a.draft.w)), wLabel(e))) + stepper('r', a.draft.r, e.t === 't' ? _('Sekunden') : _('Wiederholungen')) + '</div>'
      : '<div class="duo">' + btn('adds', _('+ Satz')) + btn('exh', _('Verlauf'), '', e.id) + '</div>') +
    '<div class="pad" id="panel">' + panel() + '</div>' +
    '<footer class="tabs">' + btn('mvx', _('‹ Vorige'), '', -1).replace('<button', '<button' + (a.i ? '' : ' disabled')) + btn('go', _('Übersicht'), '', 'over') + btn('mvx', _('Nächste ›'), '', 1).replace('<button', '<button' + (a.i < a.items.length - 1 ? '' : ' disabled')) + '</footer>';
};
V.wo.after = function () {
  var it = S.active && cur(), R = $('rows');
  if (!it) return;
  var e = ex(it.ex), l = last(it.ex), k = idx(it), box = R.parentNode, n = Math.max(1, Math.floor((box.clientHeight - 26) / 36)), o = '', from, i, s, p;
  from = it.sets.length <= n ? 0 : Math.max(0, Math.min((k < 0 ? it.sets.length : k) - Math.floor(n / 2), it.sets.length - n));
  for (i = from; i < Math.min(it.sets.length, from + n); i++) {
    s = it.sets[i]; p = l && l.sets[i];
    o += '<button class="sr' + (i === k ? ' cur' : '') + '" data-a="eds" data-x="' + i + '"><span>' + (i + 1) + '</span><span>' + (p ? fmt(e.t, p) : '–') + '</span><span>' + (s.done ? '<b>' + fmt(e.t, s) + '</b> ✓' : i === k ? _('jetzt') : '') + '</span></button>';
  }
  R.innerHTML = o;
};
function restLeft() { return S.active && S.active.restEnd ? Math.ceil((S.active.restEnd - Date.now()) / 1000) : 0; }
// Grob in 10er-Schritten, erst zum Schluss sekündlich: weniger Flackern auf E-Ink
function restText() { var r = restLeft(), t = S.active.restTot || r; return clock(r > 10 ? t - Math.floor((t - r) / 10) * 10 : Math.max(0, r)); }
function panel() {
  var a = S.active, it = cur(), k = idx(it);
  if (a.edit != null) return '<div class="duo in">' + btn('undo', _('Löschen')) + btn('log', _('Speichern'), 'main') + '</div>';
  if (restLeft() > 0) return '<div class="rest"><div><small>' + _('Pause') + '</small><b id="cd">' + restText() + '</b></div>' + btn('ra', '−15', '', -15) + btn('ra', '+15', '', 15) + btn('skip', _('Weiter'), '') + '</div>';
  if (k >= 0) return btn('log', _('Satz ') + (k + 1) + _(' fertig'), 'main');
  return a.items.some(left) ? btn('nextx', _('Nächste Übung'), 'main') : btn('go', _('Training beenden'), 'main', 'fin');
}
function repanel() { if (!M && tp().v === 'wo' && $('panel')) $('panel').innerHTML = panel(); }
function rest(s) {
  if (!S.active) return;
  S.active.restEnd = s > 0 ? Date.now() + s * 1000 : null; S.active.restTot = s;
  if (N) { if (s > 0) N.timer(s * 1000, S.set.sound, S.set.vib, _('Pause läuft')); else N.cancel(); }
}
setInterval(function () {
  if (!S || !S.active || !S.active.restEnd) return;
  if (restLeft() <= 0) { S.active.restEnd = null; save(); repanel(); if (N) setTimeout(checkMissed, 4000); else beep(); return; }
  var c = $('cd'), t = restText();
  if (c && c.textContent !== t) c.textContent = t;
}, 250);
// Wurde das Pausensignal vom System unterdrückt, sagen, wo man das behebt
function checkMissed() {
  if (!N || !N.missed()) return;
  N.cancel(); toast(_('Pausensignal wurde vom System blockiert. Siehe Optionen, Timer im Hintergrund.'), 9000);
}
function onShow() { checkMissed(); if (stack.length && !M && tp().v === 'opts') keep(); }
var AC;
function beep() {
  try { if (S.set.vib && navigator.vibrate) navigator.vibrate(300); } catch (e) {}
  if (!S.set.sound || !AC) return;
  var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; // ein tiefer, weicher Ton
  o.frequency.value = 330; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .02); g.gain.linearRampToValueAtTime(0, t + .3);
  o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + .32);
}
V.wmenu = function () {
  var it = cur(), e = ex(it.ex);
  return head(e.n) + '<div class="body gap">' + stepper('wrest', clock(it.rest), _('Pause nach jedem Satz')) + (e.t === 't' ? '' : stepper('wstep', num(stepOf(e)), unit(_('kg pro Schritt')))) +
    '<div class="duo">' + btn('subs', _('− Satz')) + btn('adds', _('+ Satz')) + '</div><div class="duo">' + btn('swap', _('Ersetzen')) + btn('rmx', _('Entfernen')) + '</div><div class="duo">' + btn('exh', _('Verlauf'), '', e.id) + btn('exs1', _('Ausführung'), '', e.id) + '</div></div>' +
    '<div class="pad">' + btn('back', _('Fertig'), 'main') + '</div>';
};
V.over = function () {
  var a = S.active;
  listFn = {
    empty: _('Noch keine Übung.'),
    rows: function () {
      return a.items.map(function (i, k) { var d = i.sets.filter(function (s) { return s.done; }).length; return row('jump', k, ex(i.ex).n, d + _(' von ') + i.sets.length + _(' Sätzen'), d === i.sets.length ? '✓' : '›'); });
    }
  };
  return head(rn(a.name) + ' · ' + Math.max(1, Math.round((Date.now() - a.start) / 60000)) + ' min') + LIST + '<div class="duo">' + btn('addw', _('+ Übung')) + btn('go', _('Beenden'), 'main', 'fin') + '</div>';
};
function doneItems() {
  return S.active.items.map(function (i) { return { ex: i.ex, sets: i.sets.filter(function (s) { return s.done; }).map(function (s) { return { w: s.w, r: s.r }; }) }; }).filter(function (i) { return i.sets.length; });
}
function changed() {
  var a = S.active, r = a.rid && rt(a.rid);
  if (!r) return false;
  var f = function (l) { return l.map(function (i) { return i.ex + ':' + (i.sets.length || i.sets) + ':' + i.rest; }).join(); };
  return f(a.items) !== f(r.items);
}
V.fin = function (p) {
  var a = S.active, it = doneItems(), n = 0;
  it.forEach(function (i) { n += i.sets.length; });
  listFn = {
    empty: _('Noch kein Satz erledigt.'),
    rows: function () {
      return it.map(function (i) {
        var e = ex(i.ex), old = [].concat.apply([], sessions(i.ex).map(function (s) { return s.sets; })), b = best(e.t, i.sets), rec = old.length && better(e.t, b, best(e.t, old));
        return row('none', '', e.n, i.sets.map(function (s) { return fmt(e.t, s); }).join(' · '), rec ? _('Bestwert') : '');
      });
    }
  };
  return head(_('Beenden')) + '<p class="sum"><b>' + Math.max(1, Math.round((Date.now() - a.start) / 60000)) + '</b> min  <b>' + n + '</b>' + (n === 1 ? _(' Satz') : _(' Sätze')) + '  <b>' + it.length + '</b>' + (it.length === 1 ? _(' Übung') : _(' Übungen')) + '</p>' + LIST +
    (changed() ? '<div class="pad">' + btn('upd', (p.upd ? '☑' : '☐') + _(' Änderungen in Routine übernehmen'), '') + '</div>' : '') +
    '<div class="duo">' + btn('cancelw', _('Verwerfen')) + (n ? btn('savew', _('Speichern'), 'main') : '') + '</div>';
};

/* Verlauf */
V.hist = function (p) {
  listFn = {
    empty: _('Hier erscheinen deine Trainings, sobald du das erste gespeichert hast.'),
    rows: function () {
      if (!p.by) return S.workouts.slice().reverse().map(function (w) { return row('wk', w.id, day(w.start) + '  ' + rn(w.name), mins(w) + ' min · ' + count(w) + _(' Sätze')); });
      var seen = {}, l = [];
      S.workouts.slice().reverse().forEach(function (w) { w.items.forEach(function (i) { if (!seen[i.ex]) { seen[i.ex] = 1; l.push(row('exh', i.ex, ex(i.ex).n, day(w.start) + ' · ' + fmt(ex(i.ex).t, best(ex(i.ex).t, i.sets)))); } }); });
      return l;
    }
  };
  return head(_('Verlauf'), '', true) + '<div class="duo">' + btn('by', _('Trainings'), p.by ? '' : 'on', '') + btn('by', _('Übungen'), p.by ? 'on' : '', 1) + '</div>' + LIST + tabs('hist');
};
V.wk = function (p) {
  var w = S.workouts.filter(function (w) { return w.id === p.id; })[0];
  listFn = {
    h: 74, empty: '', rows: function () {
      return w.items.map(function (i) { var e = ex(i.ex); return row('exh', e.id, e.n, i.sets.map(function (s) { return fmt(e.t, s); }).join(' · ')).replace('class="row"', 'class="row tall"'); });
    }
  };
  return head(rn(w.name)) + '<p class="sum">' + day(w.start, 1) + '  <b>' + mins(w) + '</b> min  <b>' + count(w) + '</b>' + _(' Sätze') + '</p>' + LIST + '<div class="duo">' + btn('delw', _('Löschen'), '', w.id) + btn('back', _('Fertig'), 'main') + '</div>';
};
V.exh = function (p) {
  var e = ex(p.id), l = sessions(e.id), all = [].concat.apply([], l.map(function (s) { return s.sets; })), b = best(e.t, all);
  listFn = {
    empty: _('Noch keine Sätze aufgezeichnet.'),
    rows: function () { return l.map(function (s) { return row('wk', s.w, s.sets.map(function (x) { return fmt(e.t, x); }).join(' · '), day(s.at)); }); }
  };
  return head(e.n) + (b ? '<p class="sum">' + _('Bestwert ') + '<b>' + fmt(e.t, b) + '</b>' + (e.t === 'a' ? _('  (weniger Hilfe ist besser)') : '') + '</p>' + line(e, l) : '') + LIST;
};
function line(e, l) {
  if (l.length < 3) return '';
  var W = 328, H = 104, ext = l.some(function (s) { return s.sets.some(function (x) { return x.w; }); }), byR = e.t === 't' || !ext;
  l = l.slice(0, 20).reverse();
  var v = l.map(function (s) { var b = best(e.t, s.sets); return byR ? b.r : shown(b.w); }), lo = Math.min.apply(0, v), hi = Math.max.apply(0, v), u = e.t === 't' ? ' s' : byR ? _(' Wdh.') : unit(' kg');
  var X = function (i) { return 6 + i * (W - 76) / (v.length - 1); }, Y = function (x) { return hi === lo ? 45 : 12 + (hi - x) * 62 / (hi - lo); };
  return '<svg class="ln" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + _('Bester Satz je Training, ') + num(v[0]) + _(' bis ') + num(v[v.length - 1]) + u + '"><path d="M' + v.map(function (x, i) { return X(i) + ' ' + Y(x); }).join('L') + '" fill="none" stroke="#000" stroke-width="2"/>' +
    v.map(function (x, i) { return '<circle cx="' + X(i) + '" cy="' + Y(x) + '" r="3.2"/>'; }).join('') +
    '<text x="' + (X(v.length - 1) + 9) + '" y="' + (Y(v[v.length - 1]) + 5) + '" font-weight="700">' + num(v[v.length - 1]) + u + '</text><text x="6" y="' + (H - 4) + '">' + day(l[0].at) + '</text><text x="' + X(v.length - 1) + '" y="' + (H - 4) + '" text-anchor="middle">' + day(l[l.length - 1].at) + '</text></svg>';
}

/* Optionen */
V.opts = function () {
  var s = S.set;
  return head(_('Optionen')) + '<div class="body"><div class="flow" id="flow">' + row('lang', '', 'Sprache / Language', '', lang() === 'en' ? 'English' : 'Deutsch') + row('unit', '', _('Gewichtseinheit'), '', unit('kg')) + stepper('drest', clock(s.rest), _('Pause für neue Übungen')) +
    row('tog', 'sound', _('Ton am Pausenende'), _('Lautstärke wie Musik'), s.sound ? _('An') : _('Aus')) + row('tog', 'vib', _('Vibration am Pausenende'), '', s.vib ? _('An') : _('Aus')) + row('test', '', _('Signal testen'), '', '›') +
    row('bg', '', _('Timer im Hintergrund'), _('läuft bei Display aus weiter'), N && N.unrestricted() ? _('An') : _('Erlauben')) +
    row('tog', 'awake', _('Display im Training anlassen'), '', s.awake ? _('An') : _('Aus')) +
    row('bak', '', _('Backup jetzt sichern'), s.last ? _('zuletzt ') + day(s.last) : _('noch keins')) + row('tog', 'auto', _('Backup nach jedem Training'), '', s.auto ? _('An') : _('Aus')) + row('res', '', _('Backup einlesen'), _('ersetzt alle Daten')) +
    row('wipe', '', window.DEMO ? _('Beispieldaten löschen') : _('Alle Daten löschen'), '') + '</div>' + '</div>';
};
var MARK = '===== DATEN, BITTE NICHT ÄNDERN =====';
function report() {
  return _('Satz Backup vom ') + day(Date.now(), 1) + (lb() ? ' (lb)' : '') + '\n\n' + S.workouts.slice().reverse().map(function (w) {
    return day(w.start, 1) + '  ' + rn(w.name) + ' (' + mins(w) + ' min)\n' + w.items.map(function (i) { var e = ex(i.ex); return '  ' + e.n + ': ' + i.sets.map(function (s) { return fmt(e.t, s); }).join('; '); }).join('\n');
  }).join('\n\n') + '\n\n' + _(MARK) + '\n' + JSON.stringify(S);
}
function parse(t) { try { var o = JSON.parse(t.slice(t.lastIndexOf('\n{') + 1)); return valid(o) ? o : null; } catch (e) { return null; } }
function backup(auto, force) {
  if (!N) { if (!auto) toast(_('In der App: Datei Satz-Backup.txt')); return; }
  if (!force) {
    var t = N.restore(), o;
    if (t === 'perm') { pend = 'bak'; return; }
    o = t && parse(t);
    if (o && o.workouts.length > S.workouts.length) {
      if (!auto) ask(_('Das vorhandene Backup enthält mehr Trainings (') + o.workouts.length + _(') als die App (') + S.workouts.length + _('). Trotzdem überschreiben?'), _('Überschreiben'), function () { backup(false, true); });
      return;
    }
  }
  var r = N.backup(report());
  if (r === 'ok') { S.set.last = Date.now(); save(); if (!auto) { draw(); toast(_('Gesichert: Documents/Satz-Backup.txt')); } }
  else if (r === 'perm') pend = 'bak'; else toast(_('Backup fehlgeschlagen: ') + r);
}
var pend = null;
function onPermission(ok) { var p = pend; pend = null; if (!ok) toast(_('Ohne Dateizugriff kein Backup')); else if (p === 'bak') backup(); else if (p === 'res') A.res(); }

/* Dialoge */
function ask(t, yes, fn) { M = { k: 'ask', t: t, yes: yes, fn: fn }; draw(); }
function modal() {
  if (M.k === 'ask') return '<div class="ask"><p>' + h(M.t) + '</p>' + btn('yes', h(M.yes), 'main') + btn('no', _('Abbrechen')) + '</div>';
  return head(M.label) + '<div class="padv"><b id="pv">' + (M.s || '0') + '</b></div><div class="keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', M.dec ? dec() : '', '0', '⌫'].map(function (c) { return c ? btn('key', c, '', c) : '<i></i>'; }).join('') + '</div><div class="pad">' + btn('padok', _('Übernehmen'), 'main') + '</div>';
}
var F = { // Werte hinter den Tasten: [lesen, schreiben, Schritt, Minimum, Maximum, Beschriftung]
  w: function () { var e = ex(cur().ex); return [S.active.draft, 'w', stepOf(e), 0, lb() ? 2200 : 999, wLabel(e), 1]; },
  r: function () { var t = ex(cur().ex).t === 't'; return [S.active.draft, 'r', t ? 5 : 1, t ? 5 : 1, t ? 14400 : 200, t ? _('Sekunden') : _('Wiederholungen')]; },
  sets: function () { return [rt(tp().id).items[tp().k], 'sets', 1, 1, 12, _('Sätze')]; },
  reps: function () { var i = rt(tp().id).items[tp().k], t = ex(i.ex).t === 't'; return [i, 'reps', t ? 5 : 1, 1, t ? 14400 : 200, t ? _('Sekunden') : _('Wiederholungen')]; },
  rest: function () { return [rt(tp().id).items[tp().k], 'rest', 15, 0, 900, _('Pause in Sekunden')]; },
  wrest: function () { return [cur(), 'rest', 15, 0, 900, _('Pause in Sekunden')]; },
  drest: function () { return [S.set, 'rest', 15, 0, 900, _('Pause in Sekunden')]; },
  wstep: function () { var e = ex(cur().ex), p = S.pref[e.id] = S.pref[e.id] || {}, k = lb() ? 'stepLb' : 'step'; p[k] = p[k] || stepOf(e); return [p, k, .5, .5, lb() ? 50 : 20, unit(_('kg pro Schritt')), 1]; }
};
function val(k, f) { return k === 'w' ? shown(f[0][f[1]]) : f[0][f[1]]; }
function put(k, v) {
  var f = F[k](), x = Math.max(f[3], Math.min(f[4], r2(v)));
  f[0][f[1]] = k === 'w' ? toKg(x) : x;
  if (k !== 'w' && k !== 'r') save();
  if ($('v-' + k)) $('v-' + k).textContent = /rest/.test(k) ? clock(x) : num(x);
}
function bump(k, d) {
  var f = F[k](), v = val(k, f), n = Math.abs(d);
  if (k === 'w' && odd(f[0].w)) v = d > 0 ? Math.floor(v / n) * n : Math.ceil(v / n) * n; // umgerechnetes Gewicht: auf glatte Schritte gehen
  put(k, v + d);
}

/* ---------- Aktionen ---------- */
var A = {
  back: back, tab: tab, none: function () {},
  go: function (x) { go(x); }, go2: function (x) { x = x.split(':'); go(x[0], { id: x[1] }); },
  pg: function (x) { tp().pg = (tp().pg || 0) + +x; fill(); },
  st: function (x) { x = x.split(':'); bump(x[0], x[1] * F[x[0]]()[2]); },
  fine: function (x) { bump('w', +x); },
  pad: function (x) { var f = F[x](); M = { k: 'pad', f: x, label: f[5], dec: f[6], s: num(val(x, f)), first: 1 }; draw(); },
  key: function (c) {
    if (c === '⌫') M.s = M.first ? '' : M.s.slice(0, -1);
    else { if (M.first) M.s = ''; if (c === dec() && M.s.indexOf(c) >= 0) return; if (M.s.length < 6) M.s += c === dec() && !M.s ? '0' + c : c; }
    M.first = 0; $('pv').textContent = M.s || '0';
  },
  padok: function () { var k = M.f, v = parseFloat(M.s.replace(',', '.')), same = M.first; M = null; if (!same && !isNaN(v)) put(k, v); draw(); },
  yes: function () { var f = M.fn; M = null; f(); if (!M) draw(); }, no: function () { M = null; draw(); },

  routine: function (x) { go('routine', { id: x }); }, edit: function (x) { go('edit', { id: x }); },
  newr: function () { var r = { id: uid(), name: 'Neue Routine', items: [] }; S.routines.push(r); save(); stack.push({ v: 'routine', id: r.id }); go('edit', { id: r.id }); },
  delr: function (x) { ask(_('Routine „') + rn(rt(x).name) + _('“ löschen? Dein Verlauf bleibt erhalten.'), _('Löschen'), function () { S.routines = S.routines.filter(function (r) { return r.id !== x; }); save(); stack = [{ v: 'home' }]; }); },
  item: function (x) { go('item', { id: tp().id, k: +x }); },
  mv: function (x) {
    x = x.split(':'); var p = tp(), l = rt(p.id).items, k = +x[0], j = k + +x[1];
    if (j < 0 || j >= l.length) return;
    l.splice(j, 0, l.splice(k, 1)[0]); save();
    if (k % p.n === (x[1] > 0 ? p.n - 1 : 0)) p.pg += +x[1]; // über den Seitenrand: mitblättern
    fill();
  },
  rmi: function () { var p = tp(); rt(p.id).items.splice(p.k, 1); save(); back(); },
  pick: function () { go('exs', { pick: 'r', id: tp().id, sel: [] }); },
  sel: function (x) {
    var p = tp(), i = p.sel.indexOf(x);
    if (p.one) { var it = cur(); S.active.items[S.active.i] = mk(x, it.sets.length, it.reps, it.rest); S.active.edit = null; preset(); save(); stack.length -= 2; return draw(); }
    if (i < 0) p.sel.push(x); else p.sel.splice(i, 1);
    fill(); document.querySelector('[data-a=seldone]').textContent = p.sel.length ? addN(p.sel.length) : _('Übungen antippen');
  },
  seldone: function () {
    var p = tp(), r, was;
    if (p.one || !p.sel.length) return;
    if (p.pick === 'r') { r = rt(p.id); p.sel.forEach(function (x) { r.items.push({ ex: x, sets: 3, reps: ex(x).t === 't' ? 45 : 10, rest: S.set.rest }); }); stack.pop(); }
    else { was = S.active.items.length; p.sel.forEach(function (x) { S.active.items.push(mk(x, 3, ex(x).t === 't' ? 45 : 10, S.set.rest)); }); S.active.i = was; S.active.edit = null; preset(); stack = [{ v: 'home' }, { v: 'wo' }]; }
    save(); draw();
  },
  filt: function (x) { go('filt', { k: x }); },
  setf: function (x) { var k = tp().k; stack.pop(); tp()[k] = x; tp().pg = 0; draw(); },
  exs1: function (x) { go('ex', { id: x }); }, exh: function (x) { go('exh', { id: x }); },
  cyc: function (x) { var d = tp().d, l = x === 'q' ? Object.keys(EQ) : ['w', 'b', 'a', 't']; d[x] = l[(l.indexOf(d[x]) + 1) % l.length]; draw(); },
  mus: function (x) { go('mus', { k: x, d: tp().d }); },
  tm: function (x, el) { var l = tp().d[tp().k], i = l.indexOf(x); if (i < 0) l.push(x); else l.splice(i, 1); el.className = i < 0 ? 'on' : ''; },
  saveown: function () {
    var p = tp(), d = p.d; d.n = d.n.trim();
    if (!d.n) return toast(_('Bitte einen Namen eingeben'));
    if (p.id) S.custom = S.custom.map(function (c) { return c.id === p.id ? d : c; }); else { d.id = 'c-' + uid(); S.custom.push(d); }
    save(); stack.pop(); if (tp().sel) tp().q = d.n; draw(); toast(_('Gespeichert'));
  },
  delown: function () {
    var id = tp().id;
    if (S.workouts.some(function (w) { return w.items.some(function (i) { return i.ex === id; }); }) || S.routines.some(function (r) { return r.items.some(function (i) { return i.ex === id; }); }) || S.active && S.active.items.some(function (i) { return i.ex === id; })) return toast(_('Wird noch in Routine oder Verlauf benutzt'));
    ask(_('Eigene Übung löschen?'), _('Löschen'), function () { S.custom = S.custom.filter(function (c) { return c.id !== id; }); save(); stack = [{ v: 'exs' }]; });
  },

  start: function (x) { var f = function () { begin(rt(x)); }; if (!rt(x).items.length) return toast(_('Füge zuerst Übungen hinzu')); S.active ? ask(_('Es läuft noch ein Training. Verwerfen und neu starten?'), _('Neu starten'), function () { rest(0); f(); }) : f(); },
  free: function () { S.active ? ask(_('Es läuft noch ein Training. Verwerfen und neu starten?'), _('Neu starten'), function () { rest(0); begin(); }) : begin(); },
  resume: function () { go('wo'); },
  log: function () {
    var a = S.active, it = cur(), k = idx(it), s = it.sets[k], ed = a.edit != null;
    if (k < 0) return;
    s.w = ex(it.ex).t === 't' ? 0 : a.draft.w; s.r = a.draft.r; s.done = true; a.edit = null;
    if (!ed && a.items.some(left)) rest(it.rest);
    preset(); save(); draw();
  },
  eds: function (x) { var a = S.active; if (!cur().sets[x].done) { if (a.edit != null) { a.edit = null; preset(); draw(); } return; } a.edit = a.edit === +x ? null : +x; preset(); draw(); },
  undo: function () { var a = S.active, l = cur().sets, s = l.splice(a.edit, 1)[0]; s.done = false; l.push(s); a.edit = null; preset(); save(); draw(); },
  ra: function (x) { rest(restLeft() + +x); save(); repanel(); },
  skip: function () { rest(0); save(); repanel(); },
  mvx: function (x) { var a = S.active, j = a.i + +x; if (!a.items[j]) return; a.i = j; a.edit = null; preset(); save(); draw(); },
  nextx: function () { var a = S.active, i, j; for (i = 1; i <= a.items.length; i++) { j = (a.i + i) % a.items.length; if (left(a.items[j])) break; } a.i = j; preset(); save(); draw(); },
  jump: function (x) { S.active.i = +x; S.active.edit = null; preset(); save(); back(); },
  adds: function () { cur().sets.push({ w: 0, r: 0, done: false }); preset(); save(); if (tp().v === 'wo') draw(); else toast(cur().sets.length + _(' Sätze')); },
  subs: function () { var l = cur().sets, z = l[l.length - 1]; if (l.length < 2 || z.done) return toast(_('Letzter Satz ist schon erledigt')); l.pop(); preset(); save(); toast(l.length + (l.length === 1 ? _(' Satz') : _(' Sätze'))); },
  swap: function () { if (cur().sets.some(function (s) { return s.done; })) return toast(_('Schon Sätze erledigt. Füge die Übung neu hinzu.')); go('exs', { pick: 'wo', one: 1, sel: [], mu: ex(cur().ex).p[0] }); },
  rmx: function () { var a = S.active, f = function () { a.items.splice(a.i, 1); a.i = Math.max(0, Math.min(a.i, a.items.length - 1)); a.edit = null; preset(); save(); stack = [{ v: 'home' }, { v: 'wo' }]; draw(); }; cur().sets.some(function (s) { return s.done; }) ? ask(_('Übung samt erledigter Sätze aus diesem Training entfernen?'), _('Entfernen'), f) : f(); },
  addw: function () { go('exs', { pick: 'wo', sel: [] }); },
  upd: function () { tp().upd = !tp().upd; draw(); },
  savew: function () {
    var a = S.active, r;
    if (tp().upd && (r = rt(a.rid))) r.items = a.items.map(function (i) { return { ex: i.ex, sets: i.sets.length, reps: i.reps, rest: i.rest }; });
    S.workouts.push({ id: uid(), name: a.name, rid: a.rid, start: a.start, end: Date.now(), items: doneItems() });
    rest(0); S.active = null; save(); awake(); stack = [{ v: 'home' }]; draw(); toast(_('Training gespeichert'));
    if (S.set.auto) backup(true);
  },
  cancelw: function () { ask(_('Dieses Training verwerfen? Die erledigten Sätze gehen verloren.'), _('Verwerfen'), function () { rest(0); S.active = null; save(); awake(); stack = [{ v: 'home' }]; }); },

  by: function (x) { tp().by = x; tp().pg = 0; draw(); }, wk: function (x) { go('wk', { id: x }); },
  delw: function (x) { ask(_('Dieses Training aus dem Verlauf löschen?'), _('Löschen'), function () { S.workouts = S.workouts.filter(function (w) { return w.id !== x; }); save(); stack = [{ v: 'hist' }]; }); },

  lang: function () { S.set.lang = lang() === 'en' ? 'de' : 'en'; save(); setLang(); keep(); },
  unit: function () { S.set.unit = lb() ? 'kg' : 'lb'; save(); keep(); },
  tog: function (x) { S.set[x] = !S.set[x]; save(); awake(); keep(); if (x === 'auto' && S.set.auto) backup(); },
  bg: function () { if (!N) toast(_('Nur in der App')); else if (N.unrestricted()) toast(_('Ist schon erlaubt')); else if (!N.unrestrict()) toast(_('Diese Einstellung fehlt auf dem Gerät')); },
  test: function () { if (N) N.test(S.set.sound, S.set.vib); else beep(); },
  bak: function () { backup(); },
  res: function () {
    if (!N) return toast(_('In der App: liest Satz-Backup.txt'));
    var t = N.restore();
    if (t === 'perm') { pend = 'res'; return; }
    var o = t && parse(t);
    if (!o) return toast(t ? _('Backup ist beschädigt') : _('Kein Backup gefunden'));
    ask(_('Backup mit ') + o.workouts.length + _(' Trainings einlesen? Es ersetzt alle Daten in der App.'), _('Einlesen'), function () { rest(0); S = o; S.active = null; setLang(); save(); stack = [{ v: 'home' }]; toast(_('Backup eingelesen')); });
  },
  wipe: function () { ask(window.DEMO ? _('Beispieldaten löschen und leer starten? Die drei Startroutinen bleiben.') : _('Alle Trainings, Routinen und eigenen Übungen endgültig löschen?'), _('Löschen'), function () { rest(0); var l = lang(), u = unit('kg'); S = fresh(); S.set.lang = l; S.set.unit = u; save(); stack = [{ v: 'home' }]; }); }
};
function keep() { var y = $('flow') ? $('flow').scrollTop : 0; draw(); if ($('flow')) $('flow').scrollTop = y; }

$('app').addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  if (!N && !AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) {}
  A[b.dataset.a](b.dataset.x, b);
});
$('app').addEventListener('input', function (e) {
  var k = e.target.dataset.i, v = e.target.value, p = tp();
  if (k === 'q') { p.q = v; p.pg = 0; fill(); }
  if (k === 'rname') { rt(p.id).name = v.trim() || 'Routine'; save(); }
  if (k === 'oname') p.d.n = v;
});
$('app').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.dataset.i) e.target.blur(); });
// Wischen blättert
var ty = null;
$('app').addEventListener('touchstart', function (e) { ty = e.target.closest('#list') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
$('app').addEventListener('touchend', function (e) {
  if (!ty || !listFn) return;
  var t = e.changedTouches[0], dx = t.clientX - ty[0], dy = t.clientY - ty[1], d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  ty = null;
  if (Math.abs(d) < 45) return;
  e.preventDefault();
  var b = d < 0 ? $('pager').lastChild : $('pager').firstChild;
  if (!$('pager').hidden && !b.disabled) A.pg(d < 0 ? 1 : -1);
});
var wh = 0;
addEventListener('resize', function () { var b = $('app').clientHeight; if (b === wh) return; wh = b; if (listFn && !M) fill(); else if (!M && tp().v === 'wo' && V.wo.after) V.wo.after(); });

/* Beispieldaten nur für die Vorschau */
function demo() {
  var s = fresh(), D = 864e5, now = Date.now(), k, base = {
    'chest-press-machine': [45, 2.5], 'dumbbell-incline-press': [18, 1], 'shoulder-press-machine': [30, 2.5], 'dumbbell-lateral-raise': [7, .5], 'triceps-pushdown-rope': [20, 1.25],
    'assisted-pull-up-machine': [35, -2.5], 'lat-pulldown-wide-grip': [50, 1.25], 'seated-cable-row-close-grip': [45, 2.5], 'face-pull-rope': [15, 1.25], 'dumbbell-curl': [10, .5],
    'leg-press': [100, 5], 'romanian-deadlift': [50, 2.5], 'leg-extension': [40, 2.5], 'seated-leg-curl': [35, 2.5], 'standing-calf-raise-machine': [60, 5], plank: [0, 0]
  };
  for (k = 23; k >= 1; k--) {
    var r = s.routines[(24 - k) % 3], g = Math.floor((23 - k) / 3), at = new Date(now - Math.round(k * 2.4) * D); at.setHours(18, 10 + k % 4 * 7, 0, 0);
    s.workouts.push({
      id: 'd' + k, name: r.name, rid: r.id, start: +at, end: +at + (48 + k % 5 * 3) * 6e4, items: r.items.map(function (i) {
        var b = base[i.ex], w = b[0] + b[1] * Math.floor(g / 1.5), o = [], n;
        for (n = 0; n < i.sets; n++) o.push({ w: w, r: i.ex === 'plank' ? 40 + g * 5 : i.reps - (n > 1 && g % 2 ? 2 : n && g % 3 === 0 ? 1 : 0) });
        return { ex: i.ex, sets: o };
      })
    });
  }
  S = s;
  var p = s.routines[1];
  s.active = { name: p.name, rid: p.id, start: now - 11 * 6e4, i: 1, edit: null, restEnd: null, items: p.items.map(function (i) { return mk(i.ex, i.sets, i.reps, i.rest); }) };
  var l0 = last(p.items[0].ex).sets, l1 = last(p.items[1].ex).sets;
  s.active.items[0].sets.forEach(function (x, i) { x.w = l0[i].w; x.r = l0[i].r + (i > 1 ? 1 : 0); x.done = true; });
  s.active.items[1].sets[0] = { w: l1[0].w + 2.5, r: 10, done: true };
  return s;
}

load(); setLang();
if (S.active) preset();
if (S.active && S.active.restEnd && restLeft() <= 0) S.active.restEnd = null;
stack = [{ v: 'home' }]; if (S.active) stack.push({ v: 'wo' });
awake(); draw(); checkMissed();
