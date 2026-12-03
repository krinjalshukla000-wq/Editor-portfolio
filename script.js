// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Testimonial slider
const slides = [...document.querySelectorAll('.slide')];
const countEl = document.querySelector('#count b');
let idx = 0;
function show(i) {
  idx = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === idx));
  countEl.textContent = idx + 1;
}
document.getElementById('next').addEventListener('click', () => show(idx + 1));
document.getElementById('prev').addEventListener('click', () => show(idx - 1));
document.getElementById('count').innerHTML = '<b>1</b> / ' + slides.length;

// Video modal
const modal = document.getElementById('modal');
const box = document.getElementById('modalBox');

function embedFor(url) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  const vi = url.match(/vimeo\.com\/(\d+)/);
  if (vi) return `<iframe src="https://player.vimeo.com/video/${vi[1]}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  return `<video src="${url}" controls autoplay playsinline></video>`;
}
function openModal(url) {
  if (!url || url.includes('VIDEO_ID')) { alert('Add your real video link in index.html (data-video).'); return; }
  box.innerHTML = embedFor(url);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  box.innerHTML = '';
}
document.querySelectorAll('.work-card').forEach(c =>
  c.addEventListener('click', () => openModal(c.dataset.video))
);
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Custom cursor (only on mouse devices)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const cursor = document.getElementById('cursor');
  const label = cursor.querySelector('span');
  let x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
  (function loop() {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('big'); label.textContent = el.dataset.cursor; });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('big'); label.textContent = ''; });
  });
}
