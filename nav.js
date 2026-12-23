// Mobile menu: opens a full-screen nav on small screens.
// The icon blurs out and back in as it switches between Menu and Close.
{
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    const label = btn.lastChild;
    const set = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.classList.add('swap');
      setTimeout(() => { label.textContent = open ? 'Close' : 'Menu'; btn.classList.remove('swap'); }, 120);
      if (open) nav.querySelector('a')?.focus();
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); }
    });
  }
}
