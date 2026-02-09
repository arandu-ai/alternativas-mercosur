// i18n module - language detection, translation, switching
let currentLang = 'es';
let translations = {};
let onLanguageChange = null;

const SUPPORTED_LANGS = ['pt', 'es', 'en'];
const LANG_LABELS = { pt: 'PT', es: 'ES', en: 'EN' };
const STORAGE_KEY = 'mercosul-lang';

export function getLang() {
  return currentLang;
}

export function getSupportedLangs() {
  return SUPPORTED_LANGS;
}

export function setOnLanguageChange(callback) {
  onLanguageChange = callback;
}

function detectLanguage() {
  // 1. localStorage
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

  // 2. Browser language
  const browserLang = navigator.language?.slice(0, 2).toLowerCase();
  if (browserLang && SUPPORTED_LANGS.includes(browserLang)) return browserLang;

  // 3. Default
  return 'es';
}

export async function loadTranslations() {
  const promises = SUPPORTED_LANGS.map(async lang => {
    const res = await fetch(`data/translations/${lang}.json`);
    translations[lang] = await res.json();
  });
  await Promise.all(promises);
  currentLang = detectLanguage();
}

// Get a UI string by dot-notation key: t('nav.home')
export function t(key) {
  const keys = key.split('.');
  let value = translations[currentLang];
  for (const k of keys) {
    if (value == null) return key;
    value = value[k];
  }
  return value || key;
}

// Get a data string from an i18n object: tData({ pt: "...", es: "...", en: "..." })
export function tData(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[currentLang] || obj.pt || obj.en || obj.es || '';
}

// Translate all elements with data-i18n attribute on the page
export function translatePage() {
  // Translate text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated !== key) {
      el.textContent = translated;
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translated = t(key);
    if (translated !== key) {
      el.placeholder = translated;
    }
  });

  // Update lang indicator
  const langIndicator = document.getElementById('currentLang');
  if (langIndicator) {
    langIndicator.textContent = LANG_LABELS[currentLang];
  }

  // Update active state in dropdown
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  // Update html lang attribute
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : currentLang;
}

export async function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  if (onLanguageChange) {
    await onLanguageChange();
  }
  translatePage();
}

export function initLangSwitcher() {
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
    });

    langDropdown.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.lang);
        langDropdown.classList.remove('open');
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      langDropdown.classList.remove('open');
    });
  }
}
