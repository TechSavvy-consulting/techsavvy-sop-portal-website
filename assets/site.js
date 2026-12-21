// sopportal.app: the menu button on a small screen, and the forms.
(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site_nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Choosing a place closes the menu, so it does not sit over what was asked for.
    nav.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('a')) return;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // On the sign-up page, the plan chosen on the pricing cards is already picked.
  var plan = document.querySelector('select[data-plan]');
  if (plan) {
    var want = '';
    try { want = new URLSearchParams(window.location.search).get('plan') || ''; } catch (e) { /* old browser */ }
    if (want === '10') plan.selectedIndex = 1;
    if (want === '25') plan.selectedIndex = 2;
    if (want === '50') plan.selectedIndex = 3;
  }

  // The phone frame can open on one page of the demo: demo/phone/?open=staff/sops/WH-03/checklist/
  // Only a page inside the demo's own staff or manager folder is accepted.
  var frame = document.querySelector('iframe[data-phone-frame]');
  if (frame) {
    var open = '';
    try { open = new URLSearchParams(window.location.search).get('open') || ''; } catch (e) { /* old browser */ }
    if (/^(staff|manager)\/[A-Za-z0-9\/-]*$/.test(open) && open.indexOf('//') < 0) frame.src = '../' + open;
  }

  // A form is sent without leaving the page. If that cannot be done,
  // the browser sends it the ordinary way.
  var form = document.querySelector('form[data-send-form]');
  if (form && window.fetch && window.FormData) {
    var status = form.querySelector('[data-form-status]');
    var button = form.querySelector('button[type="submit"]');
    var say = function (text, bad) {
      if (!status) return;
      status.textContent = text;
      status.hidden = false;
      status.classList.toggle('bad', !!bad);
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (button) button.disabled = true;
      say('Sending…');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('not sent');
          form.reset();
          say(form.getAttribute('data-thanks') || 'Thank you. Your request is on its way.');
        })
        .catch(function () {
          say('That did not send. Please try again, or call (918) 400-2424.', true);
        })
        .then(function () {
          if (button) button.disabled = false;
        });
    });
  }
})();

// The demo's front door: a visitor who came from techsavvy.consulting gets a way back there.
(function () {
  'use strict';
  var from = '';
  try {
    if (new URLSearchParams(window.location.search).get('from') === 'techsavvy') window.sessionStorage.setItem('demo-from', 'techsavvy');
    from = window.sessionStorage.getItem('demo-from') || '';
  } catch (e) { /* private mode */ }
  var wrap = document.querySelector('[data-demo-back-wrap]');
  if (wrap && from === 'techsavvy') wrap.hidden = false;
})();
