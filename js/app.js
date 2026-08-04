/**
 * Human Slop - Interactive App Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initLightbox();
  initKeyboardNav();
  initSearchFilter();
  initRandomStrip();
});

/* Theme Toggle */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('human-slop-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(themeToggleBtn, savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('human-slop-theme', newTheme);
    updateThemeIcon(themeToggleBtn, newTheme);
  });
}

function updateThemeIcon(btn, theme) {
  if (theme === 'light') {
    btn.innerHTML = `<span>🌙</span> <span>Dark Mode</span>`;
  } else {
    btn.innerHTML = `<span>☀️</span> <span>Light Mode</span>`;
  }
}

/* Lightbox Modal for Comic Images */
function initLightbox() {
  const comicImages = document.querySelectorAll('.comic-main-image, .trigger-lightbox');
  if (!comicImages.length) return;

  // Create lightbox container if not exists
  let lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
      <img class="lightbox-img" src="" alt="Comic Strip Full Resolution">
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  comicImages.forEach(img => {
    img.addEventListener('click', () => {
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt') || 'Comic Strip';
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* Keyboard Navigation (Arrow Keys) */
function initKeyboardNav() {
  const prevBtn = document.querySelector('.nav-btn-prev');
  const nextBtn = document.querySelector('.nav-btn-next');

  if (!prevBtn && !nextBtn) return;

  document.addEventListener('keydown', (e) => {
    // Don't trigger if user is typing in an input
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (e.key === 'ArrowLeft' && prevBtn && !prevBtn.classList.contains('disabled')) {
      prevBtn.click();
    } else if (e.key === 'ArrowRight' && nextBtn && !nextBtn.classList.contains('disabled')) {
      nextBtn.click();
    }
  });
}

/* Homepage Search & Filter */
function initSearchFilter() {
  const searchInput = document.getElementById('comic-search');
  const comicCards = document.querySelectorAll('.comic-card');

  if (!searchInput || !comicCards.length) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    comicCards.forEach(card => {
      const title = card.getAttribute('data-title') || '';
      const summary = card.getAttribute('data-summary') || '';
      const tags = card.getAttribute('data-tags') || '';

      const match = title.includes(query) || summary.includes(query) || tags.includes(query);
      card.style.display = match ? 'flex' : 'none';
    });
  });
}

/* Random Strip Link */
function initRandomStrip() {
  const randomBtns = document.querySelectorAll('.btn-random-strip');
  if (!randomBtns.length || typeof COMICS_DATA === 'undefined') return;

  randomBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const currentPath = window.location.pathname;
      let availableComics = COMICS_DATA;

      // Filter out current comic if on a single strip page
      const matchingCurrent = COMICS_DATA.find(c => currentPath.includes(c.id));
      if (matchingCurrent && COMICS_DATA.length > 1) {
        availableComics = COMICS_DATA.filter(c => c.id !== matchingCurrent.id);
      }

      const randomComic = availableComics[Math.floor(Math.random() * availableComics.length)];
      
      // Compute relative path depending on current location
      const isSubFolder = currentPath.includes('/strips/');
      const targetUrl = isSubFolder ? `../${randomComic.pageUrl}` : `./${randomComic.pageUrl}`;
      window.location.href = targetUrl;
    });
  });
}
