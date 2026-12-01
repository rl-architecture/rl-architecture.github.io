// Reveal portfolio cards as they enter the viewport. Content stays visible without JS.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold: 0.1});
  document.querySelectorAll('.tile').forEach(tile => { tile.classList.add('reveal'); observer.observe(tile); });
}
/* Discourage image downloading */

document.addEventListener('contextmenu', function(event) {
    if (event.target.closest('img')) {
        event.preventDefault();
    }
});

document.addEventListener('dragstart', function(event) {
    if (event.target.closest('img')) {
        event.preventDefault();
    }
});
