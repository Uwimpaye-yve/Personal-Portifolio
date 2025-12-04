// Loading screen
window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    // Add fade-in animations to main content
    document.querySelectorAll('section').forEach((section, index) => {
      section.classList.add('fade-in');
      if (index > 0) section.classList.add(`fade-in-delay-${Math.min(index, 3)}`);
    });
  }, 1500);
});

// Smoothly highlight the current section in the nav
document.addEventListener("DOMContentLoaded", () => {
  const links = [...document.querySelectorAll(".nav-link a")];
  const mobileLinks = [...document.querySelectorAll(".mobile-nav-link")];
  const allLinks = [...links, ...mobileLinks];
  const sections = links
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  // Mobile navigation functionality
  const hamburger = document.getElementById("hamburger-menu");
  const mobileNav = document.getElementById("mobile-nav");
  
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      mobileNav.classList.toggle("active");
      document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "auto";
    });
    
    // Close mobile nav when clicking on a link
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        mobileNav.classList.remove("active");
        document.body.style.overflow = "auto";
      });
    });
    
    // Close mobile nav when clicking outside
    mobileNav.addEventListener("click", (e) => {
      if (e.target === mobileNav) {
        hamburger.classList.remove("active");
        mobileNav.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }

  // Fix the "Hire me" button (uppercase #Contact) without changing HTML
  const hireBtn = [...document.querySelectorAll(".btn")]
    .find(b => b.textContent.trim().toLowerCase() === "hire me");
  if (hireBtn) {
    hireBtn.onclick = (e) => {
      e.preventDefault();
      const el = document.querySelector("#contact");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  // Scroll spy with IntersectionObserver
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const idx = sections.indexOf(entry.target);
      if (idx === -1) return;
      const link = links[idx];
      const mobileLink = mobileLinks[idx];
      if (entry.isIntersecting) {
        allLinks.forEach(l => l.classList.remove("active"));
        if (link) link.classList.add("active");
        if (mobileLink) mobileLink.classList.add("active");
      }
    });
  }, { rootMargin: "-20% 0px -20% 0px", threshold: 0.1 });

  sections.forEach(sec => io.observe(sec));

  // Add shadow to sticky nav once user scrolls
  const nav = document.getElementById("desktop-nav");
  const addShadow = () => {
    if (window.scrollY > 8) {
      nav.style.boxShadow = "0 8px 20px rgba(0,0,0,0.06)";
    } else {
      nav.style.boxShadow = "none";
    }
  };
  addShadow();
  window.addEventListener("scroll", addShadow);

  // Simple client-side validation for your contact form
  const form = document.querySelector('form[action^="https://formsubmit.co/"]');
  if (form) {
    form.addEventListener("submit", (e) => {
      const name = form.querySelector('input[name="Name"]');
      const email = form.querySelector('input[name="Email"]');
      const subject = form.querySelector('input[name="subject"]');
      const message = form.querySelector('textarea[name="message"]');

      const errors = [];
      if (!name.value.trim()) errors.push("Full name is required.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) errors.push("Enter a valid email.");
      if (!subject.value.trim()) errors.push("Subject is required.");
      if (!message.value.trim()) errors.push("Message is required.");

      if (errors.length) {
        e.preventDefault();
        alert(errors.join("\n"));
      }
    });
  }
});
