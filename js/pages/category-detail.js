// Category detail page - Product list + badge filters + sort
import { t, tData } from '../i18n.js';
import { getCategoryById, getProductsByCategory, filterProducts, sortProducts } from '../data.js';
import { createProductCard, renderNotFound } from '../render.js';

let currentFilters = {};
let currentSort = 'name';

export async function render(app, params) {
  const category = getCategoryById(params.slug);
  if (!category) {
    app.innerHTML = renderNotFound();
    return;
  }

  currentFilters = {};
  currentSort = 'name';

  renderPage(app, category);
}

function renderPage(app, category) {
  const allProducts = getProductsByCategory(category.id);
  const filtered = filterProducts(allProducts, currentFilters);
  const sorted = sortProducts(filtered, currentSort);
  const name = tData(category.name);
  const description = tData(category.description);
  const countText = t('category_detail.products_count').replace('{count}', sorted.length);

  app.innerHTML = `
    <div class="container category-detail">
      <div class="category-header">
        <div class="category-icon">${category.icon}</div>
        <h1>${escapeHtml(name)}</h1>
        <p class="category-description">${escapeHtml(description)}</p>
      </div>

      <div class="products-toolbar">
        <div class="filter-bar">
          <button class="filter-btn ${currentFilters.openSource ? 'active' : ''}" data-filter="openSource">
            <span data-i18n="category_detail.filter_open_source">${t('category_detail.filter_open_source')}</span>
          </button>
          <button class="filter-btn ${currentFilters.freePlan ? 'active' : ''}" data-filter="freePlan">
            <span data-i18n="category_detail.filter_free_plan">${t('category_detail.filter_free_plan')}</span>
          </button>
          <button class="filter-btn ${currentFilters.mercosulHosted ? 'active' : ''}" data-filter="mercosulHosted">
            <span data-i18n="category_detail.filter_mercosul_hosted">${t('category_detail.filter_mercosul_hosted')}</span>
          </button>
        </div>
        <div class="flex items-center gap-md">
          <span class="products-count">${countText}</span>
          <select class="sort-select" id="sortSelect">
            <option value="name" ${currentSort === 'name' ? 'selected' : ''}>${t('category_detail.sort_name_asc')}</option>
            <option value="name-desc" ${currentSort === 'name-desc' ? 'selected' : ''}>${t('category_detail.sort_name_desc')}</option>
            <option value="year" ${currentSort === 'year' ? 'selected' : ''}>${t('category_detail.sort_newest')}</option>
            <option value="year-asc" ${currentSort === 'year-asc' ? 'selected' : ''}>${t('category_detail.sort_oldest')}</option>
          </select>
        </div>
      </div>

      ${sorted.length > 0
        ? `<div class="product-list">${sorted.map(p => createProductCard(p)).join('')}</div>`
        : `<div class="empty-state">
            <div class="empty-icon">🔍</div>
            <p data-i18n="category_detail.no_products">${t('category_detail.no_products')}</p>
          </div>`
      }
    </div>
  `;

  // Wire up filter buttons
  app.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      currentFilters[filter] = !currentFilters[filter];
      if (!currentFilters[filter]) delete currentFilters[filter];
      renderPage(app, category);
    });
  });

  // Wire up sort select
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderPage(app, category);
    });
  }
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
