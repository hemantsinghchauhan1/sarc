const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const menuIcon = menu.querySelector('use');

function setMenu(open) {
  nav.dataset.open = String(open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuIcon.setAttribute('href', open ? '#close' : '#menu');
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.dataset.open === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(max-width: 767px)').addEventListener('change', () => setMenu(false));

function syncNavigation() {
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === window.location.hash) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('hashchange', syncNavigation);
syncNavigation();

function onHorizontalSwipe(element, move) {
  let start;
  element.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  element.addEventListener('touchend', (event) => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - start.clientX;
    const distanceY = touch.clientY - start.clientY;
    if (Math.abs(distanceX) > 42 && Math.abs(distanceX) > Math.abs(distanceY) * 1.35) {
      move(distanceX < 0 ? 1 : -1);
    }
    start = undefined;
  }, { passive: true });
  element.addEventListener('touchcancel', () => { start = undefined; });
}

const heroPhotos = [
  { file: 'campus.webp', title: 'The campus at dusk', label: 'NIT Agartala, Tripura', alt: 'NIT Agartala campus under an orange evening sky', position: 'center 52%' },
  { file: 'alumeet4.webp', title: 'Alumni back on campus', label: 'Alumni Meet', alt: 'Alumni gathered outside Vivekananda Auditorium', position: 'center' },
  { file: 'moksha7.webp', title: 'A night at Moksha', label: 'Campus festival', alt: 'Dancers on a brightly lit runway at Moksha IX', position: 'center' },
  { file: 'campus-aerial.jpg', title: 'NIT Agartala from above', label: 'Campus views', alt: 'An aerial view of NIT Agartala’s academic buildings and green grounds', position: 'center' },
];
const heroImage = document.querySelector('.hero-image');
const heroAutoplay = document.querySelector('.hero-autoplay');
const heroTitle = document.querySelector('#hero-photo-title');
const heroLabel = document.querySelector('#hero-photo-label');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroDelay = 5000;
let heroPhotoIndex = 0;
let heroTimer;
let heroPaused = false;

function syncHeroPlayback() {
  clearTimeout(heroTimer);
  heroTimer = undefined;
  heroAutoplay.hidden = reducedMotion.matches;
  if (heroPaused || reducedMotion.matches || document.hidden) return;
  heroTimer = setTimeout(advanceHero, heroDelay);
}

async function advanceHero() {
  const scheduledTimer = heroTimer;
  const nextIndex = (heroPhotoIndex + 1) % heroPhotos.length;
  const photo = heroPhotos[nextIndex];
  const nextImage = new Image();
  nextImage.src = 'assets/' + photo.file;

  try {
    await nextImage.decode();
  } catch {
    if (heroTimer === scheduledTimer) {
      heroPhotoIndex = nextIndex;
      syncHeroPlayback();
    }
    return;
  }
  if (heroTimer !== scheduledTimer) return;

  heroPhotoIndex = nextIndex;
  heroImage.src = nextImage.src;
  heroImage.alt = photo.alt;
  heroImage.style.objectPosition = photo.position;
  heroLabel.textContent = photo.label;
  heroTitle.textContent = photo.title;
  heroImage.animate([{ opacity: .44 }, { opacity: 1 }], { duration: 440, easing: 'ease-out' });
  syncHeroPlayback();
}

heroAutoplay.addEventListener('click', () => {
  heroPaused = !heroPaused;
  heroAutoplay.textContent = heroPaused ? 'Play featured photos' : 'Pause featured photos';
  syncHeroPlayback();
});
document.addEventListener('visibilitychange', syncHeroPlayback);
reducedMotion.addEventListener('change', syncHeroPlayback);
syncHeroPlayback();

const credits = document.querySelector('#photo-credits');
document.querySelector('.about-photo a').addEventListener('click', () => { credits.open = true; });
if (window.location.hash === '#photo-credits') credits.open = true;

const albums = {
  alumni: [
    ['alumeet4.webp', 'Alumni gathered outside Vivekananda Auditorium'],
    ['alumeet2.webp', 'Performers on stage during the Alumni Meet'],
    ['alumeet5.webp', 'Attendees seated in a lecture hall during the Alumni Meet'],
    ['alumeet3.webp', 'A canvas tote with the SARC crest'],
    ['alumeet6.webp', 'A group of performers on a brightly lit stage'],
    ['alumeet7.webp', 'A speaker in yellow on the Alumni Meet stage'],
    ['alumeet8.webp', 'A group photo on stage at the Alumni Meet'],
    ['alumeet9.webp', 'An award presentation at the Alumni Meet'],
    ['alumeet10.webp', 'Musicians performing on the Alumni Meet stage'],
    ['alumeet11.webp', 'Alumni Meet attendees talking on a sports field'],
    ['alumeet12.webp', 'Participants playing a game on the sports field'],
  ],
  moksha: [
    ['moksha6.webp', 'Yashraj performing onstage at Moksha IX'],
    ['moksha5.webp', 'Yashraj on a blue-lit stage'],
    ['moksha3.webp', 'Moksha IX signage at the festival'],
    ['moksha16.webp', 'Two views of a performer addressing the crowd'],
    ['moksha9.webp', 'A performer waving beside the festival stage'],
    ['moksha7.webp', 'Dancers on a runway at Moksha IX'],
    ['moksha1.webp', 'Performers in red under the stage lights'],
    ['moksha13.webp', 'A collage of Moksha musicians and stage lighting'],
    ['moksha4.webp', 'A dance group in traditional dress on stage'],
    ['moksha10.webp', 'A performer under spotlights at Moksha IX'],
    ['moksha11.webp', 'A performer standing in front of a projection screen'],
    ['moksha12.webp', 'A collage of musicians performing at Moksha IX'],
    ['moksha14.webp', 'A collage of group performances at Moksha IX'],
  ],
  aayam: [
    ['aayam2.webp', 'Performers on a purple-lit stage at Aayam'],
    ['aayam7.webp', 'Two people onstage during an Aayam presentation'],
    ['aayam8.webp', 'A performer holding a microphone at Aayam'],
    ['aayam12.webp', 'A speaker presenting at Aayam'],
    ['aayam5.webp', 'A speaker in a cap addressing the audience'],
    ['aayam3.webp', 'A performer beside a large stage screen'],
    ['aayam6.webp', 'A guest waving from the stage at Aayam'],
    ['aayam13.webp', 'A singer performing under purple lights'],
    ['aayam14.webp', 'A black-and-white photo of a performer above the crowd'],
    ['aayam9.webp', 'A performance beside a red-lit stage backdrop'],
  ],
  campus: [
    ['campus-aerial.jpg', 'NIT Agartala academic buildings and grounds from above'],
    ['campus-gate.jpg', 'The main gate of NIT Agartala'],
    ['campus-ece.jpg', 'The Electronics and Communication Engineering building'],
    ['campus-main.jpg', 'The main building at NIT Agartala'],
    ['campus-cse.jpg', 'The Computer Science building at NIT Agartala'],
    ['background5.jpeg', 'A campus roundabout at dusk'],
    ['campus.webp', 'NIT Agartala campus under an orange evening sky'],
  ],
};

const previewCount = 3;
const albumButtons = [...document.querySelectorAll('[data-album]')];
const photoGrid = document.querySelector('#photo-grid');
const photoTemplate = document.querySelector('#photo-template');
const galleryToggle = document.querySelector('.gallery-toggle');
const galleryToggleLabel = galleryToggle.querySelector('span');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const photoCaption = document.querySelector('#photo-caption');

let currentAlbum = 'alumni';
let currentPhoto = 0;

function selectAlbum(album) {
  currentAlbum = album;
  for (const button of albumButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.album === album));
  }
  photoGrid.replaceChildren();
  appendPhotos(0, previewCount);
  updateGalleryToggle(false);
}

function appendPhotos(start, end) {
  const photos = albums[currentAlbum].slice(start, end).map(([filename, description], offset) => {
    const button = photoTemplate.content.firstElementChild.cloneNode(true);
    const image = button.querySelector('img');
    image.src = 'assets/' + filename;
    image.alt = description;
    button.setAttribute('aria-label', 'Enlarge photo: ' + description);
    button.addEventListener('click', () => {
      displayPhoto(start + offset);
      lightbox.showModal();
    });
    if (start === previewCount) {
      button.classList.add('is-revealed');
      button.style.setProperty('--reveal-order', offset);
    }
    return button;
  });
  photoGrid.append(...photos);
}

function updateGalleryToggle(expanded) {
  const photoCount = albums[currentAlbum].length;
  galleryToggle.hidden = photoCount <= previewCount;
  galleryToggle.setAttribute('aria-expanded', String(expanded));
  galleryToggleLabel.textContent = expanded ? 'Show fewer photos' : 'Show all ' + photoCount + ' photos';
}

function displayPhoto(index) {
  const album = albums[currentAlbum];
  currentPhoto = (index + album.length) % album.length;
  const [filename, description] = album[currentPhoto];
  lightboxImage.src = 'assets/' + filename;
  lightboxImage.alt = description;
  photoCaption.textContent = (currentPhoto + 1) + ' / ' + album.length + ' · ' + description;
}

for (const button of albumButtons) {
  button.addEventListener('click', () => selectAlbum(button.dataset.album));
}
for (const link of document.querySelectorAll('[data-show-album]')) {
  link.addEventListener('click', () => selectAlbum(link.dataset.showAlbum));
}
galleryToggle.addEventListener('click', () => {
  const expanding = galleryToggle.getAttribute('aria-expanded') !== 'true';
  updateGalleryToggle(expanding);
  if (expanding) {
    appendPhotos(previewCount);
    photoGrid.children[previewCount].focus();
  } else {
    for (const photo of photoGrid.querySelectorAll('.is-revealed')) photo.remove();
    galleryToggle.scrollIntoView({ block: 'nearest' });
  }
});
selectAlbum(currentAlbum);
for (const button of lightbox.querySelectorAll('[data-shift]')) {
  button.addEventListener('click', () => displayPhoto(currentPhoto + Number(button.dataset.shift)));
}
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') displayPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') displayPhoto(currentPhoto + 1);
});
onHorizontalSwipe(lightboxImage, (step) => displayPhoto(currentPhoto + step));
