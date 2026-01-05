document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

reveals.forEach(el => io.observe(el));

// Parallax layers
const layers = [...document.querySelectorAll("[data-parallax]")];

function onScroll() {
  const y = window.scrollY || 0;
  layers.forEach((layer) => {
    const speed = parseFloat(layer.getAttribute("data-parallax")) || 0;
    layer.style.transform = `translate3d(0, ${-y * speed}px, 0)`;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
