// Utility: select
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// Year
$('#year').textContent = new Date().getFullYear();

// Mobile nav toggle with ARIA state
const nav = $('.site-nav');
const toggle = $('.nav-toggle');
const links = $('#navlinks');

function setNav(open){
  toggle.setAttribute('aria-expanded', String(open));
  nav.setAttribute('aria-expanded', String(open));
}

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  setNav(open);
});

links?.addEventListener('click', (e) => {
  if(e.target.matches('a')) setNav(false);
});

// Active section highlighting
const sections = $$('.section');
const navAnchors = $$('.nav-links a');
const map = new Map(sections.map(sec => [sec.id, sec]));

const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.id;
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  });
},{threshold:0.5});

sections.forEach(s => obs.observe(s));

// Scroll reveal
const rev = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.classList.add('in');
      rev.unobserve(e.target);
    }
  })
}, {threshold: 0.18});

$$('[data-reveal]').forEach(el => rev.observe(el));

// Billboard: subtle parallax + on-hover wobble
const board = $('.billboard');
const list = $('.billboard-list');
if(board && list){
  let rect;
  function updateRect(){ rect = board.getBoundingClientRect(); }
  updateRect();
  window.addEventListener('resize', updateRect);

  board.addEventListener('mousemove', (e) => {
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    list.style.transform = `rotate(-12deg) translate(${x*20}px, ${y*12}px)`;
  });
  board.addEventListener('mouseleave', () => {
    list.style.transform = 'rotate(-12deg)';
  });
}

// Form dummy handler (no backend)
const form = $('.contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const btn = form.querySelector('button');
  btn.disabled = true; btn.textContent = 'Mengirim...';
  setTimeout(() => {
    btn.disabled = false; btn.textContent = 'Kirim';
    form.reset();
    alert(`Terima kasih, ${data.name || 'teman'}! Pesanmu sudah tercatat.`);
  }, 800);
});
