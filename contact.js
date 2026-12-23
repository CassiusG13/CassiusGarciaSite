// Contact form: checks each field, shows a clear message under anything that's wrong,
// then sends the message through Web3Forms without leaving the page.
// Without JavaScript the form still works: it posts normally and Web3Forms sends the visitor to /thanks.
{
  const form = document.querySelector('.contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('.send');
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const FAIL = "Couldn't send right now. Please email me at CassiusMGarcia@gmail.com.";

    // Field name → function that returns an error message, or '' when the field is fine.
    const checks = {
      name: v => v.trim() ? '' : 'Please enter your name.',
      email: v => EMAIL.test(v.trim()) ? '' : 'Please enter a valid email, like name@example.com.',
      message: v => v.trim().length >= 10 ? '' : 'Please add a short message (at least 10 characters).'
    };

    const check = el => {
      const msg = checks[el.name](el.value);
      const out = form.querySelector('#' + el.getAttribute('aria-describedby'));
      out.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      el.closest('.field').classList.toggle('bad', !!msg);
      return !msg;
    };

    Object.keys(checks).forEach(name => {
      const el = form.elements[name];
      // Short delay so a tap on Send lands before an error message moves the button.
      el.addEventListener('blur', e => {
        if (e.relatedTarget === btn) return;
        setTimeout(() => { if (el.value || el.dataset.touched) { el.dataset.touched = 1; check(el); } }, 180);
      });
      el.addEventListener('input', () => { if (el.dataset.touched) check(el); });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = Object.keys(checks).map(n => form.elements[n]).filter(el => { el.dataset.touched = 1; return !check(el); });
      status.className = 'form-status';
      if (bad.length) { status.textContent = ''; bad[0].focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      delete data.redirect; // only used when JavaScript is off
      if (!data.access_key || data.access_key.startsWith('PASTE')) {
        status.classList.add('err'); status.textContent = FAIL; return;
      }
      btn.disabled = true; status.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || out.success === false) throw new Error(out.message || res.status);
        form.reset();
        Object.keys(checks).forEach(n => delete form.elements[n].dataset.touched);
        status.classList.add('ok');
        status.textContent = "Thanks, your message is on its way. I'll reply soon.";
      } catch (_) {
        status.classList.add('err');
        status.textContent = FAIL;
      } finally { btn.disabled = false; }
    });
  }
}
