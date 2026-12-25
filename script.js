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

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const heroEntranceTargets = [
    [".hero-copy .eyebrow", 0],
    [".hero h1", 100],
    [".hero-lede", 210],
    [".hero-actions", 320],
    [".hero-card", 180],
  ];

  heroEntranceTargets.forEach(([selector, delay]) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.classList.add("hero-enter");
    target.style.animationDelay = `${delay}ms`;
  });
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const stat = entry.target;
      statObserver.unobserve(stat);

      if (reduceMotion) return;

      const text = stat.querySelector("strong")?.textContent || "";
      const match = text.match(/^(\d+)/);
      if (!match) return;

      const strong = stat.querySelector("strong");
      const target = Number(match[1]);
      const suffix = text.slice(match[0].length);
      const start = performance.now();
      const duration = 650;

      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        strong.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(animate);
      };

      strong.textContent = `0${suffix}`;
      requestAnimationFrame(animate);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll(".proof-strip .stat-item").forEach((stat) => statObserver.observe(stat));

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

const about = document.querySelector("#about");

if (about && !reduceMotion) {
  about.addEventListener("pointermove", (event) => {
    const bounds = about.getBoundingClientRect();
    about.style.setProperty("--x", `${event.clientX - bounds.left}px`);
    about.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  });

  about.addEventListener("pointerleave", () => {
    about.style.setProperty("--x", "50%");
    about.style.setProperty("--y", "50%");
  });

  const updateAboutProgress = () => {
    const bounds = about.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (viewport - bounds.top) / (viewport + bounds.height)));
    about.style.setProperty("--scroll-progress", progress.toFixed(3));
    about.style.setProperty("--watermark-drift", `${(progress - 0.5) * 28}px`);
  };

  updateAboutProgress();
  window.addEventListener("scroll", updateAboutProgress, { passive: true });

  document.querySelectorAll(".capability-chips button").forEach((chip) => {
    chip.addEventListener("pointermove", (event) => {
      const bounds = chip.getBoundingClientRect();
      chip.style.setProperty("--chip-x", `${event.clientX - bounds.left}px`);
      chip.style.setProperty("--chip-y", `${event.clientY - bounds.bottom + bounds.height}px`);
    });
  });
}
