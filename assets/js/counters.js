/**
 * counters.js
 * Animates number counters when they scroll into view.
 * Uses IntersectionObserver for performance — no scroll event listeners.
 *
 * Usage: any element with [data-target="NUMBER"] will animate from 0 → NUMBER
 * Optional attributes:
 *   data-prefix="#"   → shown before number (e.g. #94)
 *   data-suffix="K+"  → shown after number  (e.g. 500K+)
 */

function initCounters() {
  const DURATION = 2000; // ms

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const startTime = performance.now();

    function update(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / DURATION, 1);

      // Ease-out-quart for snappy feel
      const eased = 1 - Math.pow(1 - progress, 4);
      const value = Math.floor(eased * target);

      el.textContent = prefix + (value >= 1000 ? value.toLocaleString() : value) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Ensure exact final value
        el.textContent = prefix + target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  // Observe all counter elements
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
}

// Called from main.js after data loads
initCounters();
