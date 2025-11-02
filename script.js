// ========== PRODUCT FILTER ==========
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('text-blue-600', 'font-semibold', 'underline'));
    btn.classList.add('text-blue-600', 'font-semibold', 'underline');

    const category = btn.textContent.toLowerCase();

    productCards.forEach((card) => {
      if (category === 'all') {
        card.classList.remove('hidden');
      } else {
        const img = card.querySelector('img');
        if (img && img.src.toLowerCase().includes(category)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// ========== TESTIMONIAL CAROUSEL ==========
const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.add('hidden');
    if (i === index) t.classList.remove('hidden');
  });
}

showTestimonial(currentTestimonial);

setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}, 4000);

// ========== NEWSLETTER FORM ==========
const form = document.getElementById('newsletter-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = form.querySelector('input[type="email"]');
  const email = emailInput.value.trim();

  if (email === '') {
    alert('Please enter your email.');
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  alert(`Thank you for subscribing, ${email}! 🎉`);
  emailInput.value = '';
});

// ========== SCROLL REVEAL ANIMATIONS ==========
const scrollElements = document.querySelectorAll('section, .product-card, footer');

const revealOnScroll = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-fadeUp');
      entry.target.style.opacity = 1;
      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(revealOnScroll, {
  threshold: 0.2,
});

scrollElements.forEach((el) => {
  el.style.opacity = 0;
  observer.observe(el);
});
// Dark/Light mode toggle
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

// Load previous mode from localStorage
if (localStorage.theme === "dark") {
  html.classList.add("dark");
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // set correct icon on reload
}

themeToggle.addEventListener("click", () => {
  html.classList.toggle("dark");
  
  // Save preference
  localStorage.theme = html.classList.contains("dark") ? "dark" : "light";

  // Change icon dynamically
  themeToggle.innerHTML = html.classList.contains("dark")
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
});
