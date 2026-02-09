// About page - Mission, criteria, contribute
import { t, tData } from '../i18n.js';
import { getCountries } from '../data.js';

export async function render(app) {
  const countries = getCountries();
  const fullMembers = countries.filter(c => c.type === 'full');
  const associates = countries.filter(c => c.type === 'associate');

  app.innerHTML = `
    <div class="container about-page">
      <h1 data-i18n="about.title">${t('about.title')}</h1>

      <h2 data-i18n="about.mission_title">${t('about.mission_title')}</h2>
      <p data-i18n="about.mission_text">${t('about.mission_text')}</p>

      <h2 data-i18n="about.criteria_title">${t('about.criteria_title')}</h2>
      <ul>
        <li data-i18n="about.criteria_1">${t('about.criteria_1')}</li>
        <li data-i18n="about.criteria_2">${t('about.criteria_2')}</li>
        <li data-i18n="about.criteria_3">${t('about.criteria_3')}</li>
        <li data-i18n="about.criteria_4">${t('about.criteria_4')}</li>
      </ul>

      <h2 data-i18n="about.countries_title">${t('about.countries_title')}</h2>

      <h3 data-i18n="about.full_members">${t('about.full_members')}</h3>
      <div class="grid grid-3 mb-xl">
        ${fullMembers.map(c => `
          <div class="card" style="text-align:center;padding:var(--space-lg);">
            <div style="font-size:2rem;margin-bottom:var(--space-sm);">${c.flag}</div>
            <strong>${escapeHtml(tData(c.name))}</strong>
          </div>
        `).join('')}
      </div>

      <h3 data-i18n="about.associate_members">${t('about.associate_members')}</h3>
      <div class="grid grid-3 mb-xl">
        ${associates.map(c => `
          <div class="card" style="text-align:center;padding:var(--space-lg);">
            <div style="font-size:2rem;margin-bottom:var(--space-sm);">${c.flag}</div>
            <strong>${escapeHtml(tData(c.name))}</strong>
          </div>
        `).join('')}
      </div>

      <h2 data-i18n="about.contribute_title">${t('about.contribute_title')}</h2>
      <p data-i18n="about.contribute_text">${t('about.contribute_text')}</p>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
