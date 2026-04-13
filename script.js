const header = document.getElementById("siteHeader");
const revealItems = document.querySelectorAll(".reveal");
const systemGrid = document.querySelector(".system-grid");
const interactiveModules = document.querySelectorAll(".interactive-module");

window.addEventListener("scroll", () => {
  if (window.scrollY > 16) {
    header.classList.add("is-scrolled");
  } else {
    header.classList.remove("is-scrolled");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealItems.forEach((item) => observer.observe(item));

interactiveModules.forEach((module) => {
  module.addEventListener("mouseenter", () => {
    systemGrid.classList.add("module-active");
  });

  module.addEventListener("mouseleave", () => {
    systemGrid.classList.remove("module-active");
  });

  module.addEventListener("focus", () => {
    systemGrid.classList.add("module-active");
  });

  module.addEventListener("blur", () => {
    systemGrid.classList.remove("module-active");
  });
});
