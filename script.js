document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");

  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
    // Change icon from hamburger to X
    const icon = navToggle.querySelector("i");
    if (siteNav.classList.contains("open")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.querySelector("i").classList.remove("fa-times");
      navToggle.querySelector("i").classList.add("fa-bars");
    });
  });

  // 2. Smooth Scrolling (for browsers that don't support CSS scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // 3. Scroll Animations (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, observerOptions);

  const hiddenElements = document.querySelectorAll(
    ".hidden-left, .hidden-right, .hidden-up"
  );
  hiddenElements.forEach((el) => observer.observe(el));

  // 4. Form Handling (Demo)
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button");
    const originalText = btn.innerText;

    btn.innerText = "Sending...";

    setTimeout(() => {
      btn.innerText = "Message Sent!";
      btn.style.backgroundColor = "#10b981"; // Green color
      form.reset();

      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
      }, 3000);
    }, 1500);
  });
});
