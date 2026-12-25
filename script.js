const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  nav.classList.toggle("open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    nav.classList.remove("open");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll(".proof-strip .stat-item").forEach((item, index) => {
  item.style.transitionDelay = `${index * 90}ms`;
});
document.getElementById("year").textContent = new Date().getFullYear();

const hero = document.querySelector(".hero");
const visualField = document.querySelector(".visual-field");

if (hero && visualField && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    visualField.style.setProperty("--cursor-x", `${x * 28}px`);
    visualField.style.setProperty("--cursor-y", `${y * 20}px`);
  });

  hero.addEventListener("pointerleave", () => {
    visualField.style.setProperty("--cursor-x", "0px");
    visualField.style.setProperty("--cursor-y", "0px");
  });
}
