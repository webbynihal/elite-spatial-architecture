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
    return;
  }

  const statBlocks = document.querySelectorAll('body[data-page="index"] .stat-grid .stat-block');
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-counting');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statBlocks.forEach((block) => {
    const valueNode = block.querySelector('strong');
    if (!valueNode) return;

    const valueText = valueNode.textContent.trim();
    const match = valueText.match(/^(\d+)(.*)$/);
    if (!match) return;

    const digits = match[1];
    const suffix = match[2];
    const accessibleValue = document.createElement('span');
    accessibleValue.className = 'stat-accessible-value';
    accessibleValue.textContent = valueText;

    const odometer = document.createElement('span');
    odometer.className = 'stat-odometer';
    odometer.setAttribute('aria-hidden', 'true');

    for (let index = 0; index < digits.length; index += 1) {
      const targetDigit = Number(digits[index]);
      const column = document.createElement('span');
      column.className = 'stat-odometer-digit';

      const track = document.createElement('span');
      track.className = 'stat-odometer-track';
      track.style.setProperty('--digit-start', `-${targetDigit}em`);
      track.style.setProperty('--digit-delay', `${(digits.length - index - 1) * 0.12}s`);

      for (let value = targetDigit; value >= 0; value -= 1) {
        const digit = document.createElement('span');
        digit.textContent = String(value);
        track.appendChild(digit);
      }

      column.appendChild(track);
      odometer.appendChild(column);
    }

    if (suffix) {
      const suffixNode = document.createElement('span');
      suffixNode.textContent = suffix;
      odometer.appendChild(suffixNode);
    }

    valueNode.replaceChildren(accessibleValue, odometer);
    statObserver.observe(block);
  });
});
