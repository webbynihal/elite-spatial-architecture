document.addEventListener('DOMContentLoaded', () => {
  const revealItems = document.querySelectorAll('.reveal-up, .reveal, .reveal-left, .reveal-right, .image-clip');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => observer.observe(item));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
});
