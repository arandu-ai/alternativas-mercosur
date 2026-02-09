// Hash-based router with parameterized routes
import { translatePage } from './i18n.js';

const routes = [];
let notFoundHandler = null;

export function addRoute(pattern, handler) {
  // Convert route patterns like '/category/:slug' to regex
  const paramNames = [];
  const regexStr = pattern.replace(/:(\w+)/g, (_, name) => {
    paramNames.push(name);
    return '([^/]+)';
  });
  routes.push({
    pattern,
    regex: new RegExp(`^${regexStr}$`),
    paramNames,
    handler
  });
}

export function setNotFound(handler) {
  notFoundHandler = handler;
}

function getPath() {
  const hash = window.location.hash || '#/';
  return hash.slice(1); // Remove '#'
}

function parsePath(fullPath) {
  const [path, queryString] = fullPath.split('?');
  const query = {};
  if (queryString) {
    queryString.split('&').forEach(pair => {
      const [key, value] = pair.split('=');
      query[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
  }
  return { path, query };
}

function matchRoute(path) {
  for (const route of routes) {
    const match = path.match(route.regex);
    if (match) {
      const params = {};
      route.paramNames.forEach((name, i) => {
        params[name] = decodeURIComponent(match[i + 1]);
      });
      return { handler: route.handler, params };
    }
  }
  return null;
}

export function navigate(path) {
  window.location.hash = path;
}

export async function handleRoute() {
  const fullPath = getPath();
  const { path, query } = parsePath(fullPath);
  const app = document.getElementById('app');

  // Update active nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${path}` || (path === '/' && href === '#/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  const result = matchRoute(path);
  if (result) {
    await result.handler(app, result.params, query);
  } else if (notFoundHandler) {
    await notFoundHandler(app);
  }

  // Translate data-i18n elements after page render
  translatePage();

  // Scroll to top on navigation
  window.scrollTo(0, 0);
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Handle initial route
  handleRoute();
}
