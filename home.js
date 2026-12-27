// The hero phone plays a muted recording of the real app. With reduced motion it stays on its poster, with controls.
const video = document.querySelector('.inpan video');
if (video && matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); video.controls = true; }

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The feature cards tilt towards the cursor. Mouse only: a finger scrolls.
if (!calm) document.querySelectorAll('.cards article').forEach(card => {
  let box;
  card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { box = card.getBoundingClientRect(); box = { left: box.left + scrollX, top: box.top + scrollY, w: box.width, h: box.height }; card.classList.add('tilt'); } });
  card.addEventListener('pointermove', e => {
    if (!box || e.pointerType !== 'mouse') return;
    const at = v => Math.max(-1, Math.min(1, v * 2 - 1)).toFixed(3);
    card.style.setProperty('--x', at((e.pageX - box.left) / box.w)); card.style.setProperty('--y', at((e.pageY - box.top) / box.h));
  });
  card.addEventListener('pointerleave', () => { box = null; card.classList.remove('tilt'); card.style.setProperty('--x', 0); card.style.setProperty('--y', 0); });
});

// The chefs only move while you can see them.
const crew = document.getElementById('crew');
new IntersectionObserver(([e]) => crew.classList.toggle('play', e.isIntersecting)).observe(crew);
