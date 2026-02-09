// Search results page
import { t } from '../i18n.js';
import { createProductCard } from '../render.js';
import { search } from '../search.js';

export async function render(app, params, query) {
  const q = query.q || '';

  if (!q) {
    app.innerHTML = `
      <div class="container search-results-page">
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p data-i18n="search.try_again">${t('search.try_again')}</p>
        </div>
      </div>
    `;
    return;
  }

  const results = search(q);
  const countText = t('search.results_count').replace('{count}', results.length);

  app.innerHTML = `
    <div class="container search-results-page">
      <h1>
        <span data-i18n="search.results_title">${t('search.results_title')}</span>
        <span class="search-query"> "${escapeHtml(q)}"</span>
      </h1>
      <p class="search-results-count">${countText}</p>

      ${results.length > 0
        ? `<div class="product-list">${results.map(r => createProductCard(r.product)).join('')}</div>`
        : `<div class="empty-state">
            <div class="empty-icon">😕</div>
            <h3>
              <span data-i18n="search.no_results">${t('search.no_results')}</span>
              <span class="search-query"> "${escapeHtml(q)}"</span>
            </h3>
            <p data-i18n="search.try_again">${t('search.try_again')}</p>
          </div>`
      }
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
