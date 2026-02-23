document.addEventListener("DOMContentLoaded", () => {

const counters = document.querySelectorAll("[data-counter]");

const animateCounter = (el) => {
  const target = +el.dataset.counter;
  let count = 0;
  const increment = target / 100;

  const update = () => {
    count += increment;
    if (count < target) {
      el.textContent = Math.floor(count);
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  };
  update();
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));

});