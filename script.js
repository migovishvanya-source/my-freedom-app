(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!prefersReducedMotion && revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  const cards = Array.from(document.querySelectorAll('.service-card'));
  if (!prefersReducedMotion && cards.length) {
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
    const strength = 10; // degrees

    for (const card of cards) {
      card.addEventListener('pointermove', (ev) => {
        const rect = card.getBoundingClientRect();
        const px = (ev.clientX - rect.left) / rect.width;
        const py = (ev.clientY - rect.top) / rect.height;
        const ry = clamp((px - 0.5) * strength * 2, -strength, strength);
        const rx = clamp((0.5 - py) * strength * 2, -strength, strength);
        card.style.setProperty('--ry', `${ry}deg`);
        card.style.setProperty('--rx', `${rx}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    }
  }
})();