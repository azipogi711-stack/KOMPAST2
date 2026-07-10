// ===== AUTHENTICATION PAGES - FORM HANDLING =====

/**
 * Registration Form Validation and Submission
 */
const registrationForm = document.getElementById('registration-form');
if (registrationForm) {
    registrationForm.addEventListener('submit', handleRegistration);
}

async function handleRegistration(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;

    // Validation
    if (!fullName) {
        alert('Please enter your full name');
        return;
    }

    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (password.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (!terms) {
        alert('Please agree to the Terms of Service');
        return;
    }

    try {
        // Simulate API call
        console.log('Registration submitted:', {
            fullName,
            email,
            password: '****' // Don't log actual password
        });

        // Save demo registration data for auth flow
        localStorage.setItem('compasUserFullName', fullName);
        localStorage.setItem('compasUserEmail', email);

        // In a real application, send this to your backend
        alert('Account created successfully! Redirecting to login...');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    } catch (error) {
        console.error('Registration error:', error);
        alert('An error occurred. Please try again.');
    }
}

/**
 * Login Form Validation and Submission
 */
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}

async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Validation
    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (!password) {
        alert('Please enter your password');
        return;
    }

    try {
        console.log('Login submitted:', {
            email,
            remember
        });

        // Simulate API call
        alert('Login successful! Redirecting to dashboard...');
        
        // Store login state
        localStorage.setItem('compasLoggedIn', 'true');
        localStorage.setItem('compasUserEmail', email);
        if (remember) {
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberMe');
        }

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        console.error('Login error:', error);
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
 * Form Input Feedback
 */
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.opacity = '1';
    });

    input.addEventListener('blur', function () {
        if (this.value.trim() === '' && this.hasAttribute('required')) {
            this.style.borderColor = '#fca5a5'; // Light red
        }
    });

    input.addEventListener('input', function () {
        if (this.value.trim() !== '') {
            this.style.borderColor = '#d1d5db'; // Reset to default
        }
    });
});

console.log('Authentication page initialized');
