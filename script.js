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
/* Portfolio project filtering */

document.querySelectorAll('.portfolio-gallery').forEach(function(gallery) {

    const filterButtons = gallery.querySelectorAll('.filter-button');
    const projectCards = gallery.querySelectorAll('.project-card');

    filterButtons.forEach(function(button) {

        button.addEventListener('click', function() {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function(item) {
                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');
            });

            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            projectCards.forEach(function(card) {

                const matches = selectedCategory === 'all' ||
                    card.dataset.category === selectedCategory;

                card.hidden = !matches;

            });

        });

    });

});
