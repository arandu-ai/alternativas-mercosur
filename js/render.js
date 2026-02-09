// Shared rendering functions for cards and components
import { tData, t } from './i18n.js';
import { getCountryByCode, getProductCountByCategory } from './data.js';

export function createCategoryCard(category) {
  const name = tData(category.name);
  const count = getProductCountByCategory(category.id);
  const countLabel = t('categories_page.products_count').replace('{count}', count);

  return `
    <a href="#/category/${category.id}" class="card category-card">
      <div class="category-icon">${category.icon}</div>
      <div class="category-name">${escapeHtml(name)}</div>
      <div class="category-count">${countLabel}</div>
    </a>
  `;
}

export function createProductCard(product) {
  const country = getCountryByCode(product.country_code);
  const description = tData(product.description);
  const flag = country?.flag || '🌎';
  const countryName = country ? tData(country.name) : product.country_code;
  const initial = product.name.charAt(0).toUpperCase();
  const visitText = t('category_detail.visit_website');
  const foundedText = t('category_detail.founded');

  const badgesHtml = renderBadges(product.badges);

  return `
    <div class="card product-card">
      <div class="product-card-header">
        <div class="product-logo">${initial}</div>
        <div class="product-info">
          <div class="product-name">
            ${escapeHtml(product.name)}
            <span class="country-flag" title="${escapeHtml(countryName)}">${flag}</span>
          </div>
          <div class="product-meta">
            ${countryName}${product.year_founded ? ` · ${foundedText} ${product.year_founded}` : ''}
          </div>
        </div>
      </div>
      <div class="product-description">${escapeHtml(description)}</div>
      <div class="product-footer">
        <div class="badges">${badgesHtml}</div>
        <a href="${escapeHtml(product.website)}" target="_blank" rel="noopener noreferrer" class="btn-visit">
          ${visitText}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-left:4px;">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
        </a>
      </div>
    </div>
  `;
}

function renderBadges(badges) {
  if (!badges) return '';
  const items = [];
  if (badges.open_source) {
    items.push(`<span class="badge badge-open-source">${t('category_detail.filter_open_source')}</span>`);
  }
  if (badges.free_plan) {
    items.push(`<span class="badge badge-free-plan">${t('category_detail.filter_free_plan')}</span>`);
  }
  if (badges.mercosul_hosted) {
    items.push(`<span class="badge badge-mercosul-hosted">${t('category_detail.filter_mercosul_hosted')}</span>`);
  }
  return items.join('');
}

export function createSearchResultCard(product, score) {
  return createProductCard(product);
}

export function renderNotFound() {
  return `
    <div class="container">
      <div class="empty-state" style="padding-top: 4rem;">
        <div class="empty-icon">🔍</div>
        <h2 data-i18n="common.not_found">Página não encontrada</h2>
        <p data-i18n="common.not_found_text">A página que você procura não existe.</p>
        <a href="#/" class="btn btn-primary mt-lg" data-i18n="common.go_home">Ir para o Início</a>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
