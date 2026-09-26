document.addEventListener('DOMContentLoaded', () => {
  const yearNode = document.querySelector('[data-current-year]');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const currentPage = document.body.dataset.page;
  const navLinks = document.querySelectorAll('.site-nav a, .mobile-menu a');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const page = href.split('/').pop().replace('.html', '');
    if ((currentPage && page === currentPage) || (!currentPage && page === 'index')) {
      link.classList.add('active');
    }
  });

  const pageTitle = document.body.dataset.title;
  if (pageTitle) {
    document.title = pageTitle;
  }
});
