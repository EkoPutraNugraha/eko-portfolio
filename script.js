const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const revealTargets = Array.from(document.querySelectorAll(".reveal"));
const navLinks = Array.from(document.querySelectorAll(".nav a"));
const sections = Array.from(document.querySelectorAll("section[id]"));
const projectImages = Array.from(document.querySelectorAll(".flodee-shot-frame img"));

const savedMode = localStorage.getItem("eko-portfolio-mode") || "light";
body.classList.toggle("dark-mode", savedMode === "dark");

const updateThemeToggleLabel = () => {
  if (!themeToggle) return;
  const isDark = body.classList.contains("dark-mode");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
};

updateThemeToggleLabel();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextMode = body.classList.contains("dark-mode") ? "light" : "dark";
    body.classList.toggle("dark-mode", nextMode === "dark");
    localStorage.setItem("eko-portfolio-mode", nextMode);
    updateThemeToggleLabel();
  });
}

projectImages.forEach(image => {
  image.addEventListener("error", () => {
    image.parentElement.classList.add("missing-shot");
  });
});

const revealVisibleItems = () => {
  revealTargets.forEach(target => {
    const box = target.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.9) {
      target.classList.add("visible");
    }
  });
};

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealTargets.forEach(target => revealObserver.observe(target));
requestAnimationFrame(revealVisibleItems);

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { threshold: 0.32, rootMargin: "-10% 0px -58% 0px" }
);

sections.forEach(section => sectionObserver.observe(section));

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener(
  "pointermove",
  event => {
    document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
  },
  { passive: true }
);
