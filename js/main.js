// Efek ketik untuk judul di hero
const roles = [
  "Web Developer",
  "Frontend Developer",
  "Problem Solver",
  "Pembelajar Seumur Hidup"
];

const typedEl = document.getElementById("typed-text");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = current.substring(0, charIndex);

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(type, 2000);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  charIndex += isDeleting ? -1 : 1;
  setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Animasi counter untuk statistik
const counters = document.querySelectorAll(".stat-number");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let count = 0;
      const step = Math.max(1, Math.floor(target / 30));
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(timer);
        }
        el.textContent = count;
      }, 30);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach((c) => observer.observe(c));

// Smooth scroll untuk nav-links (sudah ada CSS, ini untuk menutup menu mobile)
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("open");
  });
});
