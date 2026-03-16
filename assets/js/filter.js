/**
 * filter.js
 * Content library category filter.
 * Called from main.js after post cards are rendered.
 */

function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const postCards  = document.querySelectorAll('.post-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Show/hide cards
      postCards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}
