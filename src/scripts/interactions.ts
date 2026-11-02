const toggle = document.querySelector<HTMLButtonElement>('[data-menu]');
const nav = document.querySelector<HTMLElement>('#main-navigation');
function closeMenu(focus = false) {
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', toggle.dataset.openLabel ?? 'Menu');
  nav?.classList.remove('is-open');
  if (focus) toggle?.focus();
}
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute(
    'aria-label',
    (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) ?? 'Menu',
  );
  nav?.classList.toggle('is-open', open);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', (event) => {
  if (
    event.target instanceof Node &&
    !nav?.contains(event.target) &&
    !toggle?.contains(event.target)
  )
    closeMenu();
});
matchMedia('(min-width: 1101px)').addEventListener('change', () => closeMenu());
const search = document.querySelector<HTMLInputElement>('#support-search');
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
function filterAnswers() {
  if (!search) return;
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  let count = 0;
  document.querySelectorAll<HTMLDetailsElement>('[data-answer]').forEach((answer) => {
    const match = terms.every((term) => normalize(answer.textContent ?? '').includes(term));
    answer.hidden = !match;
    if (match) count++;
  });
  document.querySelectorAll<HTMLElement>('.support-category').forEach((category) => {
    category.hidden = !category.querySelector('[data-answer]:not([hidden])');
  });
  const empty = document.querySelector<HTMLElement>('[data-search-empty]');
  if (empty) empty.hidden = count > 0;
  const status = document.querySelector<HTMLElement>('[data-search-status]');
  if (status) status.textContent = `${count} ${status.dataset.resultLabel}`;
}
search?.addEventListener('input', filterAnswers);
document.querySelector('[data-clear-search]')?.addEventListener('click', () => {
  if (search) {
    search.value = '';
    filterAnswers();
    search.focus();
  }
});
if (search) filterAnswers();
