document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.down');

  buttons.forEach((btn) => {
    // accessibility: track expanded state on the button
    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', () => {
      const info = btn.nextElementSibling;
      if (!info) return;

      const isOpen = info.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      // optional: scroll opened content into view smoothly
      if (isOpen) {
        info.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
});
