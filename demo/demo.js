// The demo copy's own script. The pages are the real portal's pages, saved as
// plain files, so nothing behind them can save or search. This script makes
// the parts a visitor is most likely to try feel alive, and says plainly
// when something would be saved in a real portal.
(function () {
  'use strict';
  var html = document.documentElement;
  var root = html.getAttribute('data-demo-root') || './';
  var door = html.getAttribute('data-demo-door') || '';
  var here = html.getAttribute('data-demo-url') || '/';
  var D = window.DEMO || {};
  var NOT_SAVED = ' This is a demo, so nothing was really saved.';

  var store = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } },
    del: function (k) { try { window.sessionStorage.removeItem(k); } catch (e) { /* private mode */ } },
  };
  function param(name) { try { return (new URLSearchParams(window.location.search).get(name) || '').trim(); } catch (e) { return ''; } }

  // Shown inside the phone frame: the frame's own page carries the strip.
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed) html.classList.add('demo-framed');
  if (param('from') === 'techsavvy') store.set('demo-from', 'techsavvy');

  // The three looks are stylesheets over the same pages, so the demo can swap them.
  var LOOKS = ['modern', 'classic', 'tng'];
  function setLook(name) {
    if (LOOKS.indexOf(name) < 0) return;
    html.setAttribute('data-theme', name);
    var link = document.querySelector('link[data-demo-theme]') || document.querySelector('link[href*="assets/theme-"]');
    if (name === 'classic') {
      if (link) link.parentNode.removeChild(link);
      return;
    }
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      var app = document.querySelector('link[href*="assets/app.css"]');
      if (!app) return;
      app.parentNode.insertBefore(link, app.nextSibling);
    }
    link.setAttribute('data-demo-theme', '');
    link.href = root + 'assets/theme-' + name + '.css';
  }
  var look = store.get('demo-look');
  if (door && look && look !== html.getAttribute('data-theme')) setLook(look);

  // ---- addresses: the portal's address for a page -> the saved file ----
  function slug(text) { return text.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase(); }
  /** The same tidy-up the copying tool does, so both agree on a page's name. */
  function keyOf(path, pairs) {
    if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
    if (/^\/sops\/[^/]+$/.test(path)) pairs = [];
    pairs = pairs.filter(function (p) { return p[1] !== '' && p[0] !== 'download'; });
    if (pairs.length > 1) pairs = pairs.filter(function (p) { return p[0] !== 'sort'; });
    pairs.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
    var query = pairs.map(function (p) { return p[0] + '=' + p[1]; }).join('&');
    return { path: path, query: query, full: query ? path + '?' + query : path };
  }
  function linkTo(path, pairs, hash) {
    var key = keyOf(path, pairs || []);
    var known = (D.pages && D.pages[door]) || [];
    if (known.indexOf(key.full) < 0) return null;
    var out = root + door + '/' + (key.path === '/' ? '' : key.path.replace(/^\/+/, '') + '/');
    if (key.query) out += 'q-' + slug(key.query) + '/';
    return out + (hash || '');
  }

  // ---- notices ----
  function flash(kind, text) {
    var main = document.getElementById('main') || document.body;
    var old = main.querySelector('.demo-flash');
    if (old) old.parentNode.removeChild(old);
    var box = document.createElement('div');
    box.className = 'flash ' + kind + ' demo-flash';
    box.setAttribute('role', 'status');
    var span = document.createElement('span');
    span.textContent = text;
    box.appendChild(span);
    main.insertBefore(box, main.firstChild);
    if (box.scrollIntoView) box.scrollIntoView({ block: 'center' });
  }
  /** Goes to another page and shows the notice there, as the portal does after saving. */
  function leave(path, kind, text) {
    var to = linkTo(path, [], '');
    if (!to) return flash(kind, text);
    store.set('demo-flash', JSON.stringify({ kind: kind, text: text }));
    window.location.href = to;
  }

  // ---- search ----
  function words(q) { return q.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8); }
  function librarySearch(q) {
    var list = document.querySelector('section.list');
    var title = document.getElementById('list_title');
    if (!list || !title) return;
    var index = {};
    (D.search || []).forEach(function (s) { index[s.c] = s; });
    var want = words(q);
    var hits = [];
    [].slice.call(list.querySelectorAll('a.item')).forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/sops\/([^/]+)\//);
      var s = m && index[m[1]];
      if (!s || !want.length) return;
      var score = 1;
      for (var i = 0; i < want.length; i++) {
        if (s.t.indexOf(want[i]) >= 0) score += 5;
        else if (s.x.indexOf(want[i]) >= 0) score += 1;
        else return;
      }
      hits.push({ a: a, score: score });
    });
    hits.sort(function (x, y) { return y.score - x.score; });
    [].slice.call(list.children).forEach(function (el) { if (el !== title) list.removeChild(el); });
    title.textContent = 'Search: ' + q;
    var p = document.createElement('p');
    p.className = 'small';
    p.appendChild(document.createTextNode(hits.length === 1 ? '1 SOP found. ' : hits.length + ' SOPs found. '));
    var clear = document.createElement('a');
    clear.href = root + door + '/';
    clear.textContent = 'Clear the search';
    p.appendChild(clear);
    list.appendChild(p);
    if (!hits.length) {
      var none = document.createElement('p');
      none.textContent = 'Nothing matches those words. Try one or two plain words, such as “delivery” or “password”.';
      list.appendChild(none);
    }
    hits.forEach(function (h) { h.a.classList.remove('active'); h.a.removeAttribute('aria-current'); list.appendChild(h.a); });
    var main = document.getElementById('main');
    var library = document.getElementById('library');
    if (library) library.classList.add('demo-searching');
    var sop = document.getElementById('sop');
    if (sop) sop.classList.add('demo-hide');
    [].slice.call(main.children).forEach(function (el) {
      if (el === library || el.classList.contains('secrow') || el.classList.contains('flash')) return;
      if (el.classList.contains('hero')) {
        el.classList.add('on-list');
        [].slice.call(el.querySelectorAll('.lead')).forEach(function (x) { x.classList.add('demo-hide'); });
        return;
      }
      el.classList.add('demo-hide');
    });
    [].slice.call(document.querySelectorAll('input[type="search"][name="q"]')).forEach(function (i) { i.value = q; });
    if (title.scrollIntoView) title.scrollIntoView();
  }
  function helpSearch(q) {
    var want = words(q);
    var shown = 0;
    [].slice.call(document.querySelectorAll('.help-card')).forEach(function (card) {
      var text = card.textContent.toLowerCase();
      var hit = want.every(function (w) { return text.indexOf(w) >= 0; });
      card.classList.toggle('demo-hide', !hit);
      if (hit) shown++;
    });
    [].slice.call(document.querySelectorAll('.help-cards')).forEach(function (group) {
      var any = group.querySelector('.help-card:not(.demo-hide)');
      var card = group.closest ? group.closest('section.card') : null;
      if (card) card.classList.toggle('demo-hide', !any);
    });
    var input = document.getElementById('help_q');
    if (input) input.value = q;
    flash('info', shown ? shown + (shown === 1 ? ' walk-through for “' : ' walk-throughs for “') + q + '”.' : 'Nothing matches “' + q + '”. Try one or two plain words.');
  }

  // ---- forms ----
  function pairsOf(form, submitter) {
    var pairs = [];
    try {
      new FormData(form).forEach(function (value, name) { if (typeof value === 'string') pairs.push([name, value.trim()]); });
    } catch (e) { /* very old browser */ }
    if (submitter && submitter.name) pairs.push([submitter.name, submitter.value || '']);
    return pairs;
  }
  function first(pairs, name) { for (var i = 0; i < pairs.length; i++) if (pairs[i][0] === name) return pairs[i][1]; return ''; }
  function handle(form, submitter) {
    var method = form.getAttribute('data-demo-method') || 'get';
    var action = form.getAttribute('data-demo-action') || here;
    var hashAt = action.indexOf('#');
    var hash = hashAt >= 0 ? action.slice(hashAt) : '';
    if (hashAt >= 0) action = action.slice(0, hashAt);
    var path = action.split('?')[0] || '/';
    var pairs = pairsOf(form, submitter);
    var m;
    if (method === 'get') {
      var q = first(pairs, 'q');
      if (path === '/' && q) { window.location.href = root + door + '/?q=' + encodeURIComponent(q); return; }
      if (path === '/help' && q) { window.location.href = root + door + '/help/?q=' + encodeURIComponent(q); return; }
      var to = linkTo(path, pairs, hash);
      if (to) { window.location.href = to; return; }
      flash('info', 'In your own portal this narrows or re-sorts the list. The demo shows the list as it is.');
      return;
    }
    if (path === '/sign-out') { window.location.href = root; return; }
    if ((m = path.match(/^\/sops\/([^/]+)\/quiz$/))) {
      var key = (D.quiz && D.quiz[m[1]]) || [];
      var right = 0;
      // The questions are marked in the order they are shown, as the portal does.
      var asks = form.querySelectorAll('.quiz-question');
      for (var i = 0; i < key.length; i++) {
        var picked = asks[i] ? asks[i].querySelector('input[type="radio"]:checked') : null;
        if (picked && picked.value === String(key[i])) right++;
      }
      var pct = key.length ? Math.round((right / key.length) * 100) : 0;
      return leave('/sops/' + m[1], 'ok', 'Quiz saved. You got ' + right + ' of ' + key.length + ' right (' + pct + '%).' + NOT_SAVED);
    }
    if ((m = path.match(/^\/sops\/([^/]+)\/checklist$/))) {
      var total = form.querySelectorAll('input[name="step"]').length;
      var ticked = pairs.filter(function (p) { return p[0] === 'step'; }).length;
      return leave('/sops/' + m[1], 'ok', 'Checklist run saved: ' + ticked + ' of ' + total + ' steps checked off.' + NOT_SAVED);
    }
    if ((m = path.match(/^\/sops\/([^/]+)\/read$/))) return flash('ok', 'Read confirmation saved for ' + m[1] + '.' + NOT_SAVED);
    if ((m = path.match(/^\/sops\/([^/]+)\/pin$/))) return flash('ok', 'Pinned. Find it under Pinned SOPs.' + NOT_SAVED);
    if ((m = path.match(/^\/sops\/([^/]+)\/change$/))) return leave('/sops/' + m[1], 'ok', 'Change request sent. You can follow it under My records.' + NOT_SAVED);
    if (path === '/support') return flash('ok', 'Support request sent.' + NOT_SAVED);
    if (path === '/help/tour/done') {
      var card = form.closest ? form.closest('.nextstep') : null;
      if (card) card.classList.add('demo-hide');
      return flash('info', 'The tour is always there under Help.');
    }
    if (/\/publish$/.test(path)) return flash('ok', 'Published. Staff would now see the new version.' + NOT_SAVED);
    if (path === '/admin/users') return flash('ok', 'Person added. In your own portal you would now see their temporary password, once.' + NOT_SAVED);
    if (/^\/admin\/backups/.test(path)) return flash('info', 'Backups are switched off in the demo. In your own portal this makes a locked copy of everything.');
    flash('info', 'Nothing is saved in the demo. In your own portal, that would be saved.');
  }

  var nativeSubmit = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function () {
    if (this.hasAttribute('data-demo-action')) handle(this, null);
    else nativeSubmit.call(this);
  };

  document.addEventListener('DOMContentLoaded', function () {
    var select = document.getElementById('demo_look');
    if (select) {
      select.value = html.getAttribute('data-theme') || 'modern';
      select.addEventListener('change', function () { store.set('demo-look', select.value); setLook(select.value); });
    }
    var back = document.getElementById('demo_back');
    if (back && store.get('demo-from') === 'techsavvy') {
      back.href = 'https://techsavvy.consulting/custom-software';
      back.textContent = 'Back to TechSavvy';
    }
    var saved = store.get('demo-flash');
    if (saved) {
      store.del('demo-flash');
      try { var f = JSON.parse(saved); flash(f.kind === 'ok' ? 'ok' : 'info', String(f.text)); } catch (e) { /* ignore */ }
    }
    if (door && here === '/' && param('q')) librarySearch(param('q').slice(0, 200));
    if (door && here === '/help' && param('q')) helpSearch(param('q').slice(0, 80));

    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || !form.hasAttribute || !form.hasAttribute('data-demo-action')) return;
      e.preventDefault();
      handle(form, e.submitter || null);
    }, true);
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[data-demo-off]') : null;
      if (!a) return;
      e.preventDefault();
      flash('info', 'That part is switched off in the demo.');
    }, true);
  });
})();
