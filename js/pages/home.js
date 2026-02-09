// Home page - Hero, stats, "Why Mercosul?", featured categories
import { t } from '../i18n.js';
import { getStats, getCategoriesWithCounts } from '../data.js';
import { createCategoryCard } from '../render.js';

export async function render(app) {
  const stats = getStats();
  const categories = getCategoriesWithCounts();
  // Show top 6 categories by product count
  const featured = [...categories].sort((a, b) => b.productCount - a.productCount).slice(0, 6);

  app.innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">
          <span data-i18n="hero.title_pre">Descubra alternativas digitais do </span>
          <span class="highlight" data-i18n="hero.title_highlight">Mercosul</span>
        </h1>
        <p class="hero-subtitle" data-i18n="hero.subtitle">
          Encontre produtos e serviços digitais de países do Mercosul. Apoie a inovação local e a soberania de dados.
        </p>
        <div class="hero-search">
          <div class="search-box">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" class="search-input" id="heroSearch" data-i18n-placeholder="search.placeholder" placeholder="Buscar produtos...">
          </div>
        </div>
        <div class="stats-bar">
          <div class="stat-item">
            <span class="stat-number">${stats.products}</span>
            <span class="stat-label" data-i18n="stats.products">Produtos</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">${stats.categories}</span>
            <span class="stat-label" data-i18n="stats.categories">Categorias</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">${stats.countries}</span>
            <span class="stat-label" data-i18n="stats.countries">Países</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Mercosul -->
    <section class="why-section">
      <div class="container">
        <h2 data-i18n="why.title">Por que escolher alternativas do Mercosul?</h2>
        <div class="why-grid">
          <div class="why-card">
            <div class="why-icon">🛡️</div>
            <h3 data-i18n="why.sovereignty_title">Soberania de Dados</h3>
            <p data-i18n="why.sovereignty_desc">Mantenha seus dados na região com empresas que seguem legislações locais de proteção de dados.</p>
          </div>
          <div class="why-card">
            <div class="why-icon">💡</div>
            <h3 data-i18n="why.innovation_title">Inovação Local</h3>
            <p data-i18n="why.innovation_desc">Apoie o ecossistema de tecnologia regional e contribua para o crescimento econômico local.</p>
          </div>
          <div class="why-card">
            <div class="why-icon">🤝</div>
            <h3 data-i18n="why.integration_title">Integração Regional</h3>
            <p data-i18n="why.integration_desc">Produtos pensados para as necessidades específicas do mercado latino-americano.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Categories -->
    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <h2 data-i18n="featured.title">Categorias em Destaque</h2>
          <a href="#/categories" class="view-all-link" data-i18n="featured.view_all">Ver todas →</a>
        </div>
        <div class="grid grid-3">
          ${featured.map(cat => createCategoryCard(cat)).join('')}
        </div>
      </div>
    </section>
  `;

  // Wire up hero search
  const heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && heroSearch.value.trim()) {
        window.location.hash = `#/search?q=${encodeURIComponent(heroSearch.value.trim())}`;
      }
    });
  }
}
