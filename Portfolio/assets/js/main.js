const series = (folder, prefix, count, extension = 'png') => Array.from({ length: count }, (_, index) => `assets/images/${folder}/${prefix}${index + 1}.${extension}`);
const galleries = {
  grace: { title: 'G.R.A.C.E. — Gesture Recognition and Command Execution', images: series('grace', 'GRACE', 5) },
  'digital-logbook': { title: 'Digital Logbook System', images: series('digital-logbook', 'DGBS', 8) },
  'vehicle-rental': { title: 'Vehicle Rental Online Booking System', images: series('vehicle-rental', 'OVRBS', 7) },
  policylens: { title: 'PolicyLensAI', images: series('policylens', 'PLAI', 2) },
  'retail-pulse': { title: 'Retail Pulse Dashboard', images: series('retail-pulse', 'RPD', 6) },
};
const viewer = document.querySelector('.image-lightbox');
const viewerImage = viewer.querySelector('.lightbox-image');
const viewerTitle = viewer.querySelector('.lightbox-title');
const viewerCount = viewer.querySelector('.lightbox-count');
const viewerCaption = viewer.querySelector('.lightbox-caption');
const previousButton = viewer.querySelector('.lightbox-prev');
const nextButton = viewer.querySelector('.lightbox-next');
let activeGallery = null;
let activeIndex = 0;
function paintImage() {
  const project = galleries[activeGallery];
  if (!project) return;
  viewerImage.src = project.images[activeIndex];
  viewerImage.alt = `${project.title}, image ${activeIndex + 1} of ${project.images.length}`;
  viewerTitle.textContent = project.title;
  viewerCount.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(project.images.length).padStart(2, '0')}`;
  viewerCaption.textContent = project.note || 'Use arrow keys to browse · Escape or click the background to close';
  const onlyOne = project.images.length < 2;
  previousButton.hidden = onlyOne;
  nextButton.hidden = onlyOne;
}
function openViewer(projectKey, imageIndex = 0) {
  if (!galleries[projectKey]) return;
  activeGallery = projectKey;
  activeIndex = Math.max(0, Math.min(imageIndex, galleries[projectKey].images.length - 1));
  paintImage();
  viewer.showModal();
  document.body.classList.add('lightbox-open');
  viewer.querySelector('.lightbox-close').focus();
}
function closeViewer() { if (viewer.open) viewer.close(); }
function moveImage(direction) {
  const project = galleries[activeGallery];
  if (!project || project.images.length < 2) return;
  activeIndex = (activeIndex + direction + project.images.length) % project.images.length;
  paintImage();
}
document.querySelectorAll('[data-project-image]').forEach((image) => {
  const activate = () => openViewer(image.dataset.projectKey, Number(image.dataset.imageIndex || 0));
  image.addEventListener('click', activate);
  image.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); }
  });
});
document.querySelectorAll('[data-gallery]').forEach((button) => button.addEventListener('click', () => openViewer(button.dataset.gallery, 0)));
viewer.querySelector('.lightbox-close').addEventListener('click', closeViewer);
previousButton.addEventListener('click', () => moveImage(-1));
nextButton.addEventListener('click', () => moveImage(1));
viewer.addEventListener('click', (event) => {
  const clickedImage = event.target.closest?.('.lightbox-image');
  const clickedButton = event.target.closest?.('button');
  if (!clickedImage && !clickedButton) closeViewer();
});
viewer.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') moveImage(-1);
  if (event.key === 'ArrowRight') moveImage(1);
  if (event.key === 'Escape') closeViewer();
});
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', isOpen);
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));


