(function () {
  'use strict';
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const opened = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(opened));
    });
    navMenu.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
