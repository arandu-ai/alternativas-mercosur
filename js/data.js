// Data module - fetch JSON, caching, query API
let products = [];
let categories = [];
let countries = [];

export async function loadData() {
  const [productsRes, categoriesRes, countriesRes] = await Promise.all([
    fetch('data/products.json'),
    fetch('data/categories.json'),
    fetch('data/countries.json')
  ]);
  products = await productsRes.json();
  categories = await categoriesRes.json();
  countries = await countriesRes.json();
}

export function getProducts() {
  return products;
}

export function getCategories() {
  return categories;
}

export function getCountries() {
  return countries;
}

export function getProductById(id) {
  return products.find(p => p.id === id);
}

export function getCategoryById(slug) {
  return categories.find(c => c.id === slug);
}

export function getCountryByCode(code) {
  return countries.find(c => c.code === code);
}

export function getProductsByCategory(categoryId) {
  return products.filter(p => p.category_ids.includes(categoryId));
}

export function getProductCountByCategory(categoryId) {
  return products.filter(p => p.category_ids.includes(categoryId)).length;
}

export function getCategoriesWithCounts() {
  return categories.map(cat => ({
    ...cat,
    productCount: getProductCountByCategory(cat.id)
  }));
}

export function getStats() {
  return {
    products: products.length,
    categories: categories.length,
    countries: new Set(products.map(p => p.country_code)).size
  };
}

export function filterProducts(productList, filters = {}) {
  let result = [...productList];

  if (filters.openSource) {
    result = result.filter(p => p.badges?.open_source);
  }
  if (filters.freePlan) {
    result = result.filter(p => p.badges?.free_plan);
  }
  if (filters.mercosulHosted) {
    result = result.filter(p => p.badges?.mercosul_hosted);
  }
  if (filters.country) {
    result = result.filter(p => p.country_code === filters.country);
  }

  return result;
}

export function sortProducts(productList, sortBy = 'name') {
  const sorted = [...productList];
  switch (sortBy) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'year':
      sorted.sort((a, b) => (b.year_founded || 0) - (a.year_founded || 0));
      break;
    case 'year-asc':
      sorted.sort((a, b) => (a.year_founded || 9999) - (b.year_founded || 9999));
      break;
    default:
      break;
  }
  return sorted;
}
