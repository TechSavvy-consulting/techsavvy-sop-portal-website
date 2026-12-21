// The portal's only script. Every page works without it: it adds a few small
// conveniences. It is loaded as a file, never written into a page, so the
// browser can refuse any script that did not come from here.

(() => {
  'use strict';
  document.documentElement.classList.add('js');

  // The menu button on a phone.
  for (const button of document.querySelectorAll('[data-toggle]')) {
    const target = document.getElementById(button.getAttribute('data-toggle'));
    if (!target) continue;
    button.addEventListener('click', () => {
      const open = target.classList.toggle('open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.textContent = open ? 'Hide menu' : 'Show menu';
    });
  }

  // Copying for older browsers, and for pages not opened over https.
  const copyOldWay = (text) => {
    const box = document.createElement('textarea');
    box.value = text;
    box.setAttribute('readonly', '');
    box.className = 'visually-hidden';
    document.body.appendChild(box);
    box.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    box.remove();
    return ok;
  };

  // "Copy link" puts an SOP's link on the clipboard. "Copy" beside a box of text copies that text.
  for (const button of document.querySelectorAll('[data-copy], [data-copy-from]')) {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      const from = button.getAttribute('data-copy-from');
      const text = from ? (document.getElementById(from) || {}).value || '' : button.getAttribute('data-copy');
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = copyOldWay(text);
      }
      button.textContent = ok ? 'Copied' : 'Could not copy. Select the text and copy it.';
      window.setTimeout(() => {
        button.textContent = label;
      }, 2500);
    });
  }

  // "Select all shown" and "Clear selection" for a list of checkboxes that belong to one form.
  for (const button of document.querySelectorAll('[data-check]')) {
    button.addEventListener('click', () => {
      const on = button.getAttribute('data-on') === '1';
      for (const box of document.querySelectorAll('input[type="checkbox"][form="' + button.getAttribute('data-check') + '"]')) box.checked = on;
    });
  }

  // Search as you type: the list is fetched from the server a moment after the typing stops,
  // so it is always exactly what this person may see. Pressing Enter still works without this.
  const searchBox = document.querySelector('form[role="search"] input[name="q"]');
  if (searchBox && document.querySelector('.library') && window.fetch && window.DOMParser) {
    let timer = 0;
    let asked = 0;
    searchBox.addEventListener('input', () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        const mine = ++asked;
        const q = searchBox.value.trim();
        try {
          const res = await fetch('/' + (q ? '?q=' + encodeURIComponent(q) : ''), { credentials: 'same-origin', headers: { Accept: 'text/html' } });
          if (!res.ok || res.redirected || mine !== asked) return;
          const fresh = new DOMParser().parseFromString(await res.text(), 'text/html').querySelector('.library');
          const here = document.querySelector('.library');
          if (!fresh || !here) return;
          here.replaceWith(document.importNode(fresh, true));
        } catch {
          // Offline or signed out: pressing Enter shows what happened.
        }
      }, 250);
    });
  }

  // A checklist run: count the checked steps, fill the progress bar, and mark the step the person is on.
  const run = document.querySelector('form[data-run]');
  if (run) {
    const boxes = Array.from(run.querySelectorAll('input[type="checkbox"][name="step"]'));
    const bar = document.querySelector('[data-run-progress] progress');
    const count = document.querySelector('[data-run-done]');
    const show = () => {
      let done = 0;
      let here = null;
      for (const box of boxes) {
        const row = box.closest('.runstep');
        if (!row) continue;
        if (box.checked) done++;
        else if (!here) here = row;
        row.classList.toggle('done', box.checked);
        row.classList.remove('here');
      }
      if (here) here.classList.add('here');
      if (bar) bar.value = done;
      if (count) count.textContent = String(done);
    };
    run.addEventListener('change', show);
    show();
  }

  // A quiz: count the questions answered, and mark each answered one.
  const quiz = document.querySelector('form[data-quiz]');
  if (quiz) {
    const asks = Array.from(quiz.querySelectorAll('.quiz-question'));
    const bar = document.querySelector('[data-run-progress] progress');
    const count = document.querySelector('[data-run-done]');
    const show = () => {
      let done = 0;
      for (const ask of asks) {
        const answered = !!ask.querySelector('input[type="radio"]:checked');
        if (answered) done++;
        ask.classList.toggle('done', answered);
      }
      if (bar) bar.value = done;
      if (count) count.textContent = String(done);
    };
    quiz.addEventListener('change', show);
    show();
  }

  // A table that turns into a list of cards on a phone needs each value to carry its column's name.
  for (const table of document.querySelectorAll('table.cards')) {
    const heads = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    for (const row of table.querySelectorAll('tbody tr')) {
      Array.from(row.children).forEach((cell, i) => {
        if (heads[i]) cell.setAttribute('data-label', heads[i]);
      });
    }
    table.classList.add('labeled');
  }

  // A form marked data-auto (Sort by) is sent as soon as a choice is made. Its button is hidden by the stylesheet.
  for (const form of document.querySelectorAll('form[data-auto]')) {
    form.addEventListener('change', () => {
      if (form.requestSubmit) form.requestSubmit();
      else form.submit();
    });
  }

  // The row of sections on a phone: bring the one being shown into view.
  const sectionRow = document.querySelector('.secrow');
  const sectionOn = sectionRow && sectionRow.querySelector('a.active');
  if (sectionOn) sectionRow.scrollLeft = Math.max(0, sectionOn.getBoundingClientRect().left - sectionRow.getBoundingClientRect().left + sectionRow.scrollLeft - 48);

  // "Are you sure?" before an action that is awkward to undo.
  // A button marked data-print opens the browser's own print window.
  for (const button of document.querySelectorAll('[data-print]')) {
    button.addEventListener('click', () => window.print());
  }

  for (const form of document.querySelectorAll('form[data-confirm]')) {
    form.addEventListener('submit', (event) => {
      if (!window.confirm(form.getAttribute('data-confirm'))) event.preventDefault();
    });
  }
})();
