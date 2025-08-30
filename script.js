// Toggle mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Example: Smooth scroll
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});

// Example: Simple testimonial auto-rotate (optional)
let testimonials = document.querySelectorAll(".testimonial");
let current = 0;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.style.display = i === index ? "block" : "none";
  });
}

if (testimonials.length > 0) {
  showTestimonial(current);
  setInterval(() => {
    current = (current + 1) % testimonials.length;
    showTestimonial(current);
  }, 4000);
}
