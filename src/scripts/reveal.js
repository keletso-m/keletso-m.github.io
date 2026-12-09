const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce && 'IntersectionObserver' in window) {
  const els = document.querySelectorAll('.card, .tech li, #about ul li, main h2');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        // hand control back to the element's own hover transitions afterwards
        el.addEventListener(
          'transitionend',
          () => el.classList.remove('reveal', 'in'),
          { once: true }
        );
        io.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );

  els.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });
}
