// The projects in one language, and this week's numbers, which the gateway writes into the page
// it serves (window.KAYA_SHOWCASE). Without them a page shows when each project runs instead.
import raw from '../data/kaya.json';

export const pageLang = () => (document.documentElement.lang.startsWith('pt') ? 'pt' : 'en');

export function kaya(lang) {
  const live = globalThis.window?.KAYA_SHOWCASE?.products || {};
  const { projects, parts } = raw;
  return {
    projects: projects.map(({ id, group, opened, [lang]: t }) => ({ id, group, opened, ...t, stats: live[id]?.stats || [] })),
    parts: parts.map(({ id, used, [lang]: [name, what] }) => ({ id, used, name, what })),
  };
}

// "294 price sweeps this week"
export function line(stat, lang) {
  const n = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en', { maximumFractionDigits: 0 }).format(stat.value);
  if (lang === 'pt') return `${n}${stat.pt.startsWith('%') ? '' : ' '}${stat.pt.replace(', desde sempre', ' até agora')}`;
  if (stat.en === 'average idea to pull request, minutes') return `${n} minutes from idea to pull request, on average`;
  if (stat.en === 'pull requests passing their final grade, %') return `${n}% of pull requests passed their final grade`;
  return `${n} ${stat.en.replace(', all time', ' so far')}`;
}

// Puts the first number of a project in every [data-stat], and up to data-max in every [data-stats] list.
export function fill(projects, lang) {
  const by = Object.fromEntries(projects.map((p) => [p.id, p.stats]));
  document.querySelectorAll('[data-stat]').forEach((e) => { const s = by[e.dataset.stat][0]; if (s) { e.textContent = line(s, lang); e.classList.add('live'); } });
  document.querySelectorAll('[data-stats]').forEach((e) => e.append(...by[e.dataset.stats].slice(0, +e.dataset.max).map((s) => { const li = document.createElement('li'); li.textContent = line(s, lang); return li; })));
}

export const month = (m, lang) => { const s = new Date(`${m}-15`).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', { month: 'long', year: 'numeric' }); return s[0].toUpperCase() + s.slice(1); };
