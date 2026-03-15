const navbar = document.getElementById("navbar");
const reveals = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");

function handleNavbarScroll() {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.18
  }
);

reveals.forEach((item) => revealObserver.observe(item));

function updateActiveNav() {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    const href = link.getAttribute("href").replace("#", "");
    if (href === currentSection) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", () => {
  handleNavbarScroll();
  updateActiveNav();
});

handleNavbarScroll();
updateActiveNav();

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const project = document.getElementById("project").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !project || !message) {
    alert("Iltimos, barcha maydonlarni to'ldiring.");
    return;
  }

  alert("Frontend demo: form ishladi. Endi keyingi bosqichda backendga ulaymiz.");
  contactForm.reset();
});
