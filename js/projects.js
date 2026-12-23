const projects = [
  {
    id: 'casa-nera',
    number: '01',
    title: 'Casa Nera',
    location: 'Mumbai, India',
    category: 'Private Residence',
    year: '2026',
    heroImage: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80',
    description: 'Casa Nera explores the relationship between mass, shadow and movement. The residence is conceived as a sequence of compressed and expansive spaces, where controlled natural light becomes an architectural material.',
    architect: 'ARCHEON STUDIO',
    stats: [
      { label: 'Area', value: '1,850 sq ft' },
      { label: 'Completion', value: '2026' },
      { label: 'Location', value: 'Mumbai, India' },
      { label: 'Type', value: 'Private Residence' },
      { label: 'Status', value: 'Completed' }
    ],
    concept: 'The residence is organized around a central courtyard that mediates privacy, light and airflow. Thick masonry walls carve deep shadows while interior courtyards allow the architecture to breathe and shift throughout the day.',
    materialDetails: [
      'Hand-finished basalt stone',
      'Travertine floors with tonal variation',
      'Custom bronze joinery and lintels',
      'Brushed aluminium window frames'
    ],
    philosophy: 'The space is designed to feel intimate and cinematic — a choreography of thresholds, framed views and carefully controlled silence.',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'house-of-light',
    number: '02',
    title: 'House of Light',
    location: 'London, UK',
    category: 'Residential Architecture',
    year: '2025',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=80',
    description: 'House of Light is an urban residence shaped by a careful balance of privacy and openness. The design uses layered glazing, reflective surfaces and a quiet material palette to intensify the rhythm of daylight.',
    architect: 'ARCHEON STUDIO',
    stats: [
      { label: 'Area', value: '3,200 sq ft' },
      { label: 'Completion', value: '2025' },
      { label: 'Location', value: 'London, UK' },
      { label: 'Type', value: 'Residential Architecture' },
      { label: 'Status', value: 'Completed' }
    ],
    concept: 'The structure is arranged to sequence movement through bright living rooms, intimate studies and a generous top-floor retreat that opens toward the sky. Every room is calibrated to invite both reflection and social gathering.',
    materialDetails: [
      'Limestone and ash timber',
      'Low-iron glazing with deep reveals',
      'Textured plaster walls',
      'Brushed oak interiors'
    ],
    philosophy: 'The project seeks a measured elegance — architecture that offers clarity and comfort without visual noise.',
    images: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'concrete-horizon',
    number: '03',
    title: 'Concrete Horizon',
    location: 'Dubai, UAE',
    category: 'Hospitality',
    year: '2025',
    heroImage: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1800&q=80',
    description: 'Concrete Horizon is a hospitality destination defined by shaded courtyards, layered terraces and a strong sense of procession. The project transforms a site of intense climate into a sequence of cool, tactile, restorative experiences.',
    architect: 'ARCHEON STUDIO',
    stats: [
      { label: 'Area', value: '62,000 sq ft' },
      { label: 'Completion', value: '2025' },
      { label: 'Location', value: 'Dubai, UAE' },
      { label: 'Type', value: 'Hospitality' },
      { label: 'Status', value: 'Completed' }
    ],
    concept: 'The hotel is organized as a series of framed courtyards that guide guests from arrival to retreat, letting climate, texture and light function as central experiential elements.',
    materialDetails: [
      'Cast-in-place concrete',
      'Stone masonry and terrazzo',
      'Planted terraces with native species',
      'Custom bronze detailing'
    ],
    philosophy: 'Rather than resisting the desert, the project works with it — creating an atmosphere of shadow, relief and calm.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'monolith',
    number: '04',
    title: 'Monolith',
    location: 'Singapore',
    category: 'Commercial Architecture',
    year: '2024',
    heroImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80',
    description: 'Monolith is a work environment designed to balance intensity with calm. Administrative, social and collaborative spaces are resolved through careful daylight control and materially rich, precise interiors.',
    architect: 'ARCHEON STUDIO',
    stats: [
      { label: 'Area', value: '78,000 sq ft' },
      { label: 'Completion', value: '2024' },
      { label: 'Location', value: 'Singapore' },
      { label: 'Type', value: 'Commercial Architecture' },
      { label: 'Status', value: 'Completed' }
    ],
    concept: 'The office is imagined as a vertical landscape — a sequence of stacked meeting spaces and quiet work zones where the building’s structure becomes an expression of order and clarity.',
    materialDetails: [
      'White concrete structure',
      'Cedar timber acoustic panels',
      'Brushed steel detailing',
      'Glass facades with performance shading'
    ],
    philosophy: 'The project demonstrates that productivity and serenity are not opposites — they can be assembled through disciplined design.',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80'
    ]
  }
];

const renderProjectList = () => {
  const listRoot = document.getElementById('projects-list');
  if (!listRoot) return;

  listRoot.innerHTML = projects.map((project) => `
    <article class="project-row reveal-up">
      <div class="project-year">${project.year}</div>
      <a href="./project-detail.html?id=${project.id}" class="project-name">${project.title}</a>
      <div class="project-location">${project.location}</div>
      <div class="project-type">${project.category}</div>
    </article>
  `).join('');
};

const renderProjectDetail = () => {
  const root = document.getElementById('project-detail-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const selectedId = params.get('id') || 'casa-nera';
  const project = projects.find((item) => item.id === selectedId) || projects[0];

  const statsMarkup = project.stats.map((stat) => `
    <div class="stat-block">
      <strong>${stat.value}</strong>
      <span>${stat.label}</span>
    </div>
  `).join('');

  const galleryMarkup = project.images.map((image, index) => `
    <button type="button" class="project-gallery-trigger reveal-up" aria-label="Expand image ${index + 1} of ${project.title}">
      <img class="article-break" src="${image}" alt="${project.title} architectural detail" loading="lazy" />
    </button>
  `).join('');

  document.title = `${project.title} | ARCHEON STUDIO`;
  document.body.dataset.title = `${project.title} | ARCHEON STUDIO`;

  root.innerHTML = `
    <section class="page-hero">
      <div class="page-hero-media">
        <img src="${project.heroImage}" alt="${project.title} architecture exterior" loading="lazy" />
      </div>
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <p class="page-kicker">Project detail</p>
        <h1 class="page-title">${project.title}</h1>
        <p class="page-subtitle">${project.location} · ${project.category} · ${project.year}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="story-grid reveal-up">
          <div class="story-copy">
            <span class="eyebrow">Project summary</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p><strong>Architect:</strong> ${project.architect}</p>
          </div>
          <div class="story-visual image-clip">
            <img src="${project.images[0]}" alt="${project.title} architectural interior" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <section class="section feature-band">
      <div class="container">
        <div class="stat-grid reveal-up">${statsMarkup}</div>
      </div>
    </section>

    <section class="section">
      <div class="container story-grid reveal-up">
        <div class="story-copy">
          <span class="eyebrow">Architectural concept</span>
          <h3>Material, shadow and sequence.</h3>
          <p>${project.concept}</p>
        </div>
        <div class="story-visual image-clip">
          <img src="${project.images[1]}" alt="${project.title} detail view showing sequence and material" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="story-copy reveal-up" style="margin-bottom: 2rem;">
          <span class="eyebrow">Material details</span>
          <h3>Quiet surfaces, precise articulation.</h3>
        </div>
        <ul class="feature-list reveal-up">
          ${project.materialDetails.map((detail) => `<li>${detail}</li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="story-copy reveal-up" style="margin-bottom: 2rem;">
          <span class="eyebrow">Design philosophy</span>
          <h3>Crafted for atmosphere.</h3>
          <p>${project.philosophy}</p>
        </div>
        ${galleryMarkup}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal-up">
          <div>
            <span class="eyebrow">Related projects</span>
            <h2>More work.</h2>
          </div>
        </div>
        <div class="journal-grid">
          ${projects.filter((item) => item.id !== project.id).slice(0, 2).map((item) => `
            <article class="article-card reveal-up">
              <a href="./project-detail.html?id=${item.id}">
                <div class="article-image"><img src="${item.heroImage}" alt="${item.title} project preview" loading="lazy" /></div>
                <div class="article-info">
                  <div class="article-mini-meta"><span>${item.location}</span><span>${item.year}</span></div>
                  <h3>${item.title}</h3>
                  <p>${item.category}</p>
                </div>
              </a>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <dialog class="project-lightbox" aria-label="Expanded project image">
      <button type="button" class="project-lightbox-close" aria-label="Close image viewer">Close</button>
      <img alt="" />
    </dialog>
  `;

  const lightbox = root.querySelector('.project-lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const closeButton = lightbox.querySelector('.project-lightbox-close');
  let activeTrigger;

  root.querySelectorAll('.project-gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const image = trigger.querySelector('img');
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      activeTrigger = trigger;
      lightbox.showModal();
    });
  });

  closeButton.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    if (activeTrigger) activeTrigger.focus();
  });
};

document.addEventListener('DOMContentLoaded', () => {
  renderProjectList();
  renderProjectDetail();
});
