document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');

    const showError = (input, message) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        const errorElement = inputGroup.querySelector('.error-message');
        errorElement.textContent = message;
    };

    const showSuccess = (input) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        const errorElement = inputGroup.querySelector('.error-message');
        errorElement.textContent = '';
    };

    // Function to validate the email
    const validateEmail = () => {
        const emailValue = email.value.trim();
        // Simple regex to validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

        if (emailValue === '') {
            showError(email, 'Please enter your email');
            return false;
        } else if (!emailRegex.test(emailValue)) {
            // This is the new condition to check the email format
            showError(email, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(email);
            return true;
        }
    };

    // Function to validate the password
    const validatePassword = () => {
        const passwordValue = password.value.trim();
        if (passwordValue === '') {
            showError(password, 'Please enter your password');
            return false;
        } else {
            
            const inputGroup = password.parentElement;
            inputGroup.classList.remove('error');
            const errorElement = inputGroup.querySelector('.error-message');
            errorElement.textContent = '';
            return true;
        }
    };

    // It will trigger when the user moves focus away from the email field (blur).
    email.addEventListener('blur', validateEmail);


    // --- UPDATED: Submit event listener ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from reloading the page

        // --- 1. Perform validation by calling our functions ---
        // Now we call the validation functions we created
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        // If basic validation fails, stop the function
        if (!isEmailValid || !isPasswordValid) {
            return;
        }

        // --- 2. User Authentication  ---
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === emailValue && u.password === passwordValue);

        if (user) {
            // --- Success ---
            // Only now we show the success tick for the password
            showSuccess(password); 
            localStorage.setItem('isLoggedIn', 'true');
            // Redirect after a short delay
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            // --- Failure ---
            showError(password, 'Invalid email or password');
            // Also mark the email field as not successful
            email.parentElement.classList.remove('success');
        }
    });

    // Password visibility toggle 
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const passwordInput = toggle.previousElementSibling;
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            toggle.classList.toggle('fa-eye');
            toggle.classList.toggle('fa-eye-slash');
        });
    });
});