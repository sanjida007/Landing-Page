const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const testimonialsSection = document.querySelector('.testimonials');
const testimonialCard = document.querySelector('.testimonial-card');
const navPrevButton = document.querySelector('.nav-prev');
const navNextButton = document.querySelector('.nav-next');
const navDots = document.querySelectorAll('.nav-dot');

let currentTestimonial = 0;
const totalTestimonials = 1; // Change this to the actual number of testimonials

function updateTestimonial() {
    // In a real implementation, you would update the content of
    // the testimonial card based on the currentTestimonial index.
    // For now, we'll just update the active dot.

    navDots.forEach((dot, index) => {
        if (index === currentTestimonial) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

navNextButton.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonial();
});

navPrevButton.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonial();
});

navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        updateTestimonial();
    });
});