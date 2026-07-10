// ===== PAGES - ABOUT & CONTACT INTERACTIONS =====

/**
 * Mobile Navigation Toggle
 */
const navbarToggle = document.getElementById('navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (navbarToggle) {
    navbarToggle.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
        console.log('Mobile menu toggled');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.navbar-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
        });
    });
}

/**
 * Contact Form Handling
 */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmission);
}

async function handleContactSubmission(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name) {
        alert('Please enter your name');
        return;
    }

    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (!subject) {
        alert('Please select a subject');
        return;
    }

    if (!message || message.length < 10) {
        alert('Please enter a message (at least 10 characters)');
        return;
    }

    try {
        console.log('Contact form submitted:', {
            name,
            email,
            subject,
            message
        });

        // Simulate API call
        alert('Message sent successfully! We will get back to you soon.');

        // Reset form
        contactForm.reset();
    } catch (error) {
        console.error('Contact submission error:', error);
        alert('An error occurred. Please try again.');
    }
}

/**
 * Email Validation Utility
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Smooth Scroll for Anchor Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/**
 * Social Links Animation
 */
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseover', function () {
        this.style.transform = 'scale(1.1) translateY(-4px)';
    });

    link.addEventListener('mouseout', function () {
        this.style.transform = 'scale(1) translateY(0)';
    });
});

/**
 * FAQ Items Interaction
 */
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('mouseover', function () {
        this.style.backgroundColor = '#f0f4ff';
    });

    item.addEventListener('mouseout', function () {
        this.style.backgroundColor = '#f9fafb';
    });
});

/**
 * Value Cards Animation
 */
document.querySelectorAll('.value-card').forEach(card => {
    card.addEventListener('mouseover', function () {
        this.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.2)';
    });

    card.addEventListener('mouseout', function () {
        this.style.boxShadow = 'none';
    });
});

console.log('Pages (About/Contact) initialized');
