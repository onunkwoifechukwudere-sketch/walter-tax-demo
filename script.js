const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Demo only: connect a real form service after the client approves
document.querySelector('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.querySelector('#status').textContent =
    'This is a demo, so your message was not sent. Please call 918-749-9696.';
});
// Build the 3D scene
document.querySelector('.hero .wrap').insertAdjacentHTML('beforeend', `
<div class="scene" aria-hidden="true"><div class="stack">
  <div class="paper p3"></div><div class="paper p2"></div>
  <div class="paper p1"><b>1040</b>Tax Return<i></i><i></i><i></i><em>✓ Filed</em></div>
  <div class="coin c1">$</div><div class="coin c2">$</div><div class="coin c3">$</div>
</div></div>`);

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stack = document.querySelector('.stack');

// Scene follows the mouse
if (!calm) addEventListener('pointermove', (e) => {
  stack.style.setProperty('--ry', (e.clientX / innerWidth - 0.5) * 50 + 'deg');
  stack.style.setProperty('--rx', (0.5 - e.clientY / innerHeight) * 30 + 'deg');
});

// Cards flip into view
const cards = document.querySelectorAll('article, figure');
const watcher = new IntersectionObserver((items) => {
  items.forEach((item) => {
    if (item.isIntersecting) item.target.classList.add('show');
  });
}, { threshold: 0.15 });
cards.forEach((card) => { card.classList.add('reveal'); watcher.observe(card); });

// Cards tilt under the mouse
if (!calm) cards.forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});