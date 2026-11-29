// The Memory House Studio — gallery, filters, lightbox, mobile menu
const cards = [...document.querySelectorAll('.gallery-card')];
const filterButtons = [...document.querySelectorAll('.filter-btn')];
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
let activeGallery = [];
let currentIndex = 0;

function setGalleryFilter(filter) {
  cards.forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
  activeGallery = cards.filter(card => !card.classList.contains('hidden'));
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  setGalleryFilter(button.dataset.filter);
}));
setGalleryFilter('all');

function showLightbox(index) {
  currentIndex = index;
  const card = activeGallery[currentIndex];
  if (!card) return;
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.dataset.title || 'Photography gallery image';
  lightboxTitle.textContent = card.dataset.title || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImage.src = '';
}
function stepLightbox(direction) {
  if (!activeGallery.length) return;
  currentIndex = (currentIndex + direction + activeGallery.length) % activeGallery.length;
  showLightbox(currentIndex);
}
cards.forEach(card => card.addEventListener('click', () => showLightbox(activeGallery.indexOf(card))));
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') stepLightbox(-1);
  if (event.key === 'ArrowRight') stepLightbox(1);
});
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
