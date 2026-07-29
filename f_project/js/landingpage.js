// --- Configuration & Global Sliders State Management ---
const carouselItems = [
  {
    title: "Complete Auth Flow",
    desc: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
  },
  {
    title: "Persistent Storage",
    desc: "Saves updates directly to client-side storage elements making configuration changes permanent instantly."
  },
  {
    title: "Responsive Shell Layout",
    desc: "Fluid grids adapting effortlessly across compact screens or high-density screen frames."
  },
  {
    title: "Vanilla Engineering",
    desc: "Completely built using micro-weight files keeping page compilation lightning fast."
  }
];

let slideIdx = 0;

// Gather Dominant UI Selectors for Carousel Card Elements
const titleNode = document.getElementById('carouselTitle');
const descNode = document.getElementById('carouselDesc');
const prevArrow = document.getElementById('prevBtn');
const nextArrow = document.getElementById('nextBtn');
const dotIndicators = document.querySelectorAll('.slide-indicators-group .dot');

// Updates active text values and maps matching dot tracking components
function renderSlide(index) {
  titleNode.textContent = carouselItems[index].title;
  descNode.textContent = carouselItems[index].desc;
  
  dotIndicators.forEach((dot, idx) => {
    if(idx === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

// Navigation Action Click Handlers: Prev Control Trigger
prevArrow.addEventListener('click', () => {
  slideIdx = (slideIdx === 0) ? carouselItems.length - 1 : slideIdx - 1;
  renderSlide(slideIdx);
});

// Navigation Action Click Handlers: Next Control Trigger
nextArrow.addEventListener('click', () => {
  slideIdx = (slideIdx === carouselItems.length - 1) ? 0 : slideIdx + 1;
  renderSlide(slideIdx);
});

// --- Unified Dark/Light Theme System ---
const navToggle = document.getElementById('themeToggleBtn');
const footerToggle = document.getElementById('footerThemeToggle');

// Checks and applies saved theme preferences on script instantiation
function syncThemeState() {
  const currentSavedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentSavedTheme);
}

// Alternates theme layer variables between active states instantly
function alternateThemeSetting() {
  const currentActiveTheme = document.documentElement.getAttribute('data-theme');
  const transformedTheme = (currentActiveTheme === 'dark') ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', transformedTheme);
  localStorage.setItem('theme', transformedTheme);
}

// Binds actions for both top and bottom core navigation elements
navToggle.addEventListener('click', alternateThemeSetting);
footerToggle.addEventListener('click', alternateThemeSetting);

// Execute configurations setups during script mount sequence
syncThemeState();
renderSlide(slideIdx);
