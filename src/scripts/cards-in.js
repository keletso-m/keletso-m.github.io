const cards = document.querySelectorAll('.grid .card');
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
cards.forEach((c) => {
  c.classList.add('slide');
  io.observe(c);
});
