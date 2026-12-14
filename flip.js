const card = document.querySelector('.card');
const faces = [...card.querySelectorAll('.face')];
const tabs = [...document.querySelectorAll('nav [data-page]')];
const counter = document.querySelector('.count');
let current;

function showPage() {
  const next = location.hash === '#projects' ? 1 : 0;
  if (next === current) return;
  // Move focus out of the face that is about to become inert.
  const moveFocus = faces[current]?.contains(document.activeElement);
  current = next;
  card.classList.toggle('flipped', current === 1);
  faces.forEach((face, index) => {
    face.inert = index !== current;
    tabs[index].setAttribute('aria-pressed', String(index === current));
  });
  counter.textContent = current ? '02' : '01';
  document.title = current ? '公开项目 · LiwenXu-dot' : 'LiwenXu-dot · 个人主页';
  if (moveFocus) tabs[current].focus({preventScroll:true});
}

function go(index) {
  if (index === current) return;
  history.pushState(null, '', index ? '#projects' : location.pathname + location.search);
  showPage();
}

document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => go(Number(button.dataset.page)));
});
document.querySelectorAll('.turn').forEach(button => {
  button.addEventListener('click', () => go(1 - current));
});
window.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    go(1 - current);
  }
});
window.addEventListener('popstate', showPage);
window.addEventListener('hashchange', showPage);
showPage();
requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('ready')));
