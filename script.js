const items = document.querySelectorAll("section, article");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

items.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});