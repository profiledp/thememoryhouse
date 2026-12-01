// The Memory House Studio: shared navigation and gallery interactions
const galleryCards = Array.from(document.querySelectorAll('.gallery-card[data-category]'));
const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
let visibleCards = galleryCards.slice();
let currentIndex = 0;

function filterGallery(filter) {
  galleryCards.forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
  visibleCards = galleryCards.filter(card => !card.classList.contains('hidden'));
}
filterButtons.forEach(btn => btn.addEventListener('click', () => {
  filterButtons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterGallery(btn.dataset.filter || 'all');
}));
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
galleryCards.forEach(card => card.addEventListener('click', () => openLightbox(visibleCards.indexOf(card))));
document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev')?.addEventListener('click', () => stepLightbox(-1));
document.getElementById('lightboxNext')?.addEventListener('click', () => stepLightbox(1));
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle?.addEventListener('click', () => {
  const opened = navMenu?.classList.toggle('open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(opened));
});
navMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Subtle scroll reveal for Royal Rajwada sections/cards (safe on all pages)
(() => {
  const revealTargets = document.querySelectorAll('.section-pad, .intro, .gallery-section, .quote-section, .contact-section, .home-photo, .gallery-card, .contact-details');
  revealTargets.forEach(el => el.classList.add('reveal-on-scroll'));
  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(el => observer.observe(el));
})();
