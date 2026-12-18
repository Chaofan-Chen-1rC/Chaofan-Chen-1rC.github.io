(() => {
  const series = document.querySelector('#series > details');
  const toc = document.querySelector('#toc details');
  for (const [menu, width] of [[series, 992], [toc, 768]]) {
    const wide = window.matchMedia(`(min-width: ${width}px)`);
    menu.open = wide.matches;
    wide.addEventListener('change', () => menu.open = wide.matches);
  }

  const search = series.querySelector('input');
  const chapters = [...series.querySelectorAll('.chapter')];
  search.parentElement.hidden = false;
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    for (const link of chapters) {
      link.hidden = !link.textContent.replace(/\s+/g, ' ').toLowerCase().includes(term);
    }
    for (const group of series.querySelectorAll('details')) {
      group.hidden = !group.querySelector('.chapter:not([hidden])');
      if (term && !group.hidden) group.open = true;
    }
    series.querySelector('[role="status"]').hidden = chapters.some(link => !link.hidden);
  });

  const masthead = document.querySelector('.masthead');
  const page = document.querySelector('.dmar-intro');
  const links = [...toc.querySelectorAll('.nav-link')];
  const headings = links.map(link => document.getElementById(link.hash.slice(1)));
  let offset, current;

  // Use native fragment navigation with the measured masthead instead of the site's fixed 70px offset.
  page.addEventListener('click', event => {
    if (event.target.closest('#intro a[href^="#"]')) event.stopPropagation();
  }, true);

  function highlight() {
    const index = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= offset + 3);
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atEnd ? links.at(-1) : links[Math.max(0, index)];
    if (current === active) return;
    current?.classList.remove('active');
    current?.removeAttribute('aria-current');
    current = active;
    current.classList.add('active');
    current.setAttribute('aria-current', 'location');
  }

  function resize() {
    offset = masthead.offsetHeight + 14;
    page.style.setProperty('--offset', offset + 'px');
    highlight();
  }
  resize();
  new ResizeObserver(resize).observe(masthead);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('load', async () => {
    await document.fonts.ready;
    const target = document.querySelector('#intro :target');
    if (target) requestAnimationFrame(() => (target.closest('h2,h3') || target).scrollIntoView());
    highlight();
  });
})();
