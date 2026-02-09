// App bootstrap - load data, init router/i18n/theme/search
import { loadData } from './data.js';
import { loadTranslations, translatePage, initLangSwitcher, setOnLanguageChange } from './i18n.js';
import { initTheme } from './theme.js';
import { addRoute, setNotFound, initRouter, handleRoute } from './router.js';
import { buildSearchIndex } from './search.js';
import { renderNotFound } from './render.js';

// Page modules
import { render as renderHome } from './pages/home.js';
import { render as renderCategories } from './pages/categories.js';
import { render as renderCategoryDetail } from './pages/category-detail.js';
import { render as renderAbout } from './pages/about.js';
import { render as renderSearchResults } from './pages/search-results.js';

async function init() {
  try {
    // Load data and translations in parallel
    await Promise.all([loadData(), loadTranslations()]);

    // Build search index
    buildSearchIndex();

    // Init theme
    initTheme();

    // Init language switcher
    initLangSwitcher();

    // Register routes
    addRoute('/', renderHome);
    addRoute('/categories', renderCategories);
    addRoute('/category/:slug', renderCategoryDetail);
    addRoute('/about', renderAbout);
    addRoute('/search', renderSearchResults);
    setNotFound((app) => {
      app.innerHTML = renderNotFound();
      translatePage();
    });

    // On language change, re-render current page
    setOnLanguageChange(async () => {
      await handleRoute();
    });

    // Init router (handles initial route)
    initRouter();

    // Translate static header/footer elements
    translatePage();

    // Wire up header search
    initHeaderSearch();

    // Wire up mobile menu
    initMobileMenu();

  } catch (error) {
    console.error('Failed to initialize app:', error);
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container" style="padding: 4rem 0; text-align: center;">
        <h2>Failed to load application</h2>
        <p>Please try refreshing the page.</p>
      </div>
    `;
  }
}

function initHeaderSearch() {
  const headerSearch = document.getElementById('headerSearch');
  if (headerSearch) {
    headerSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && headerSearch.value.trim()) {
        window.location.hash = `#/search?q=${encodeURIComponent(headerSearch.value.trim())}`;
        headerSearch.value = '';
      }
    });
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });

    // Close menu on route change
    window.addEventListener('hashchange', () => {
      navLinks.classList.remove('open');
    });
  }
}

// Start the app
init();
