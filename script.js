// The Memory House Studio — shared navigation, gallery, lightbox, year
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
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

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Gallery + Lightbox ---------- */
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card[data-category]'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  let visibleCards = galleryCards.slice();
  let currentIndex = 0;

  function filterGallery(filter) {
    galleryCards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
    visibleCards = galleryCards.filter(card => !card.classList.contains('hidden'));
  }

  filterButtons.forEach(btn =>
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGallery(btn.dataset.filter || 'all');
    })
  );
  filterGallery('all');

  function openLightbox(index) {
    if (!lightbox || !lightboxImage || !visibleCards.length) return;
    currentIndex = index;
    const card = visibleCards[currentIndex];
    if (!card) return;
    lightboxImage.src = card.dataset.image || card.querySelector('img')?.src || '';
    lightboxImage.alt = card.dataset.title || card.querySelector('img')?.alt || 'Photograph';
    if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxImage) lightboxImage.src = '';
  }

  function stepLightbox(direction) {
    if (!visibleCards.length) return;
    openLightbox((currentIndex + direction + visibleCards.length) % visibleCards.length);
  }

  galleryCards.forEach(card =>
    card.addEventListener('click', () => openLightbox(visibleCards.indexOf(card)))
  );
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => stepLightbox(1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  /* Keyboard + touch swipe */
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  let touchStartX = 0;
  lightbox?.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox?.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) stepLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });
})();
