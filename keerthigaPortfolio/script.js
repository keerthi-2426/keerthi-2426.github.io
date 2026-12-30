// Draw a box around each card when it scrolls into view
const seen = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('draw'); seen.unobserve(e.target); }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.card').forEach(c => seen.observe(c));

// Named cursor that follows the mouse (desktop only)
if (matchMedia('(pointer: fine)').matches) {
  const cursor = document.getElementById('cursor');
  addEventListener('pointermove', e => {
    cursor.style.opacity = 1;
    cursor.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
  });
}
