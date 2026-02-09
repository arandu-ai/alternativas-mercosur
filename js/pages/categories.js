// Categories page - All categories grid with product counts
import { getCategoriesWithCounts } from '../data.js';
import { createCategoryCard } from '../render.js';

export async function render(app) {
  const categories = getCategoriesWithCounts();

  app.innerHTML = `
    <div class="container categories-page">
      <h1 data-i18n="categories_page.title">Todas as Categorias</h1>
      <p class="page-subtitle" data-i18n="categories_page.subtitle">
        Explore todas as categorias de produtos e serviços digitais do Mercosul.
      </p>
      <div class="grid grid-3">
        ${categories.map(cat => createCategoryCard(cat)).join('')}
      </div>
    </div>
  `;
}
