// Loading animation
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  loader?.classList.add('loader--hidden');
});

// Mobile nav toggle
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const setActiveLink = () => {
  let current = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

// Scroll reveal animation
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

// Hero background slider
const hero = document.querySelector('.hero');
const heroImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=80'
];

let heroIndex = 0;
setInterval(() => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  hero.style.background = `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.65)), url('${heroImages[heroIndex]}') center/cover no-repeat`;
}, 6000);

// Menu filtering
const filters = document.querySelectorAll('.menu__filter');
const cards = document.querySelectorAll('.menu-card');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((filter) => filter.classList.remove('active'));
    button.classList.add('active');

    const category = button.getAttribute('data-category');
    cards.forEach((card) => {
      const matches = category === 'all' || card.getAttribute('data-category') === category;
      card.style.display = matches ? 'block' : 'none';
    });
  });
});

// Gallery lightbox
const galleryImages = document.querySelectorAll('.gallery__grid img');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox img');
const closeLightbox = document.querySelector('.lightbox__close');

galleryImages.forEach((image) => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

closeLightbox?.addEventListener('click', closeLightboxHandler);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightboxHandler();
  }
});

function closeLightboxHandler() {
  lightbox?.classList.remove('open');
  document.body.style.overflow = '';
}

// Theme toggle
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', savedTheme);
updateThemeLabel(savedTheme);

themeToggle?.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeLabel(currentTheme);
});

function updateThemeLabel(theme) {
  themeToggle.textContent = theme === 'dark' ? '☀︎' : '☾';
}

// Back-to-top button
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('visible', window.scrollY > 500);
});

// Form handling
const form = document.querySelector('.reservation__form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thank you! Your reservation request has been received.');
  form.reset();
});
