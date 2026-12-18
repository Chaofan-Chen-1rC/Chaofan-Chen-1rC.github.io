(() => {
  const article = document.querySelector('.dmar-page');
  const links = [...article.querySelectorAll('#toc a.nav-link')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const masthead = document.querySelector('.masthead');
  let offset;

  function indicateSection() {
    const index = sections.reduce((last, section, i) =>
      section.getBoundingClientRect().top <= offset + 3 ? i : last, 0);
    const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = end ? links.length - 1 : index;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === current);
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function resize() {
    offset = masthead.offsetHeight + 14;
    article.style.setProperty('--offset', offset + 'px');
    indicateSection();
  }

  resize();
  window.addEventListener('load', resize);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', indicateSection, {passive: true});
})();
