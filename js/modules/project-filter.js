// =========================================================
// Filtro de projetos
// Botões:   <button class="filter" data-filter="Web">
// Projetos: <article class="project" data-cat="Web">
// =========================================================

const ALL = 'Todos';

export function initProjectFilter({
  buttons = '.filter',
  items = '.project',
} = {}) {
  const filters = document.querySelectorAll(buttons);
  const projects = document.querySelectorAll(items);
  if (!filters.length) return;

  const apply = (cat) => {
    filters.forEach((b) => {
      const active = b.dataset.filter === cat;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    projects.forEach((p) => {
      p.hidden = !(cat === ALL || p.dataset.cat === cat);
    });
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.dataset.filter));
  });
}
