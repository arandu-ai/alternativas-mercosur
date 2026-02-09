// Search module - client-side search with scoring + fuzzy matching
import { getProducts, getCategories } from './data.js';

let searchIndex = [];

export function buildSearchIndex() {
  const products = getProducts();
  const categories = getCategories();

  searchIndex = products.map(product => {
    const catNames = product.category_ids
      .map(id => {
        const cat = categories.find(c => c.id === id);
        return cat ? `${cat.name.pt} ${cat.name.es} ${cat.name.en}` : '';
      })
      .join(' ');

    const text = [
      product.name,
      product.description?.pt || '',
      product.description?.es || '',
      product.description?.en || '',
      catNames,
      product.country_code
    ].join(' ').toLowerCase();

    return {
      product,
      name: product.name.toLowerCase(),
      text
    };
  });
}

export function search(query) {
  if (!query || !query.trim()) return [];

  const term = query.trim().toLowerCase();
  const results = [];

  for (const entry of searchIndex) {
    let score = 0;

    // Exact name match
    if (entry.name === term) {
      score = 100;
    }
    // Name starts with
    else if (entry.name.startsWith(term)) {
      score = 80;
    }
    // Name contains
    else if (entry.name.includes(term)) {
      score = 60;
    }
    // Full text contains
    else if (entry.text.includes(term)) {
      score = 40;
    }
    // Fuzzy match (single char removal for terms >= 4 chars)
    else if (term.length >= 4 && fuzzyMatch(term, entry.text)) {
      score = 20;
    }

    if (score > 0) {
      results.push({ product: entry.product, score });
    }
  }

  // Sort by score (desc), then name (asc)
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.product.name.localeCompare(b.product.name);
  });

  return results;
}

function fuzzyMatch(term, text) {
  // Try removing each character from the term and check if the result matches
  for (let i = 0; i < term.length; i++) {
    const variant = term.slice(0, i) + term.slice(i + 1);
    if (variant.length >= 3 && text.includes(variant)) {
      return true;
    }
  }
  return false;
}
