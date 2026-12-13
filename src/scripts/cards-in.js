const cards = [...document.querySelectorAll('.grid .card')];
const last = cards.length - 1;

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = cards.indexOf(e.target);
      const odd = cards.length % 2 === 1 && i === last;
      e.target.classList.add(odd ? 'fly-up' : i % 2 === 0 ? 'fly-left' : 'fly-right');
      io.unobserve(e.target);
    });
  },
  { threshold: 0.1 }
);
cards.forEach((c) => io.observe(c));
