// ========== PRODUCT FILTER ==========
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

// Listen for filter button clicks
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Remove active styling from all buttons
    filterButtons.forEach((b) => b.classList.remove('text-blue-600', 'font-semibold'));
    btn.classList.add('text-blue-600', 'font-semibold');

    const category = btn.textContent.toLowerCase();

    productCards.forEach((card) => {
      // If 'All' is clicked, show all products
      if (category === 'all') {
        card.classList.remove('hidden');
      } else {
        // Check if product contains category in its image src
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

// Initial display
showTestimonial(currentTestimonial);

// Auto-slide every 4 seconds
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

  // Simple email validation
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Simulate submission
  alert(`Thank you for subscribing, ${email}! 🎉`);
  emailInput.value = '';
});
