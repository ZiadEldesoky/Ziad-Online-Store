document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('reg-username');
    const emailInput = document.getElementById('reg-email');
    const passwordInput = document.getElementById('reg-password');
    const confirmPasswordInput = document.getElementById('confirm-password');

    // Helper functions to show error/success messages
    const showError = (input, message) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        inputGroup.querySelector('.error-message').textContent = message;
    };

    const showSuccess = (input) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        inputGroup.querySelector('.error-message').textContent = '';
    };

    regForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default form submission

        // --- 1. Get existing users from localStorage ---
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // --- 2. Get form values ---
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        // --- 3. Perform all validations ---
        let isValid = true;

        // Check if email is already in use
        if (users.find(user => user.email === email)) {
            showError(emailInput, 'This email is already registered.');
            isValid = false;
        } else {
            showSuccess(emailInput);
        }
        
        // --- Username validation (Arabic & English letters + spaces only) ---
        const nameRegex = /^[a-zA-Z\u0600-\u06FF\s]+$/;
        if (username === '') {
            showError(usernameInput, 'Please enter your full name');
            isValid = false;
        } else if (!nameRegex.test(username)) {
            showError(usernameInput, 'Name must contain only letters (Arabic/English) and spaces.');
            isValid = false;
        } else {
            showSuccess(usernameInput);
        }

        // --- Password validations ---
        if (password.length < 8) {
            showError(passwordInput, 'Password must be at least 8 characters long.');
            isValid = false;
        } else {
            showSuccess(passwordInput);
        }

        if (password !== confirmPassword) {
            showError(confirmPasswordInput, 'Passwords do not match.');
            isValid = false;
        } else if (confirmPassword !== '') {
            showSuccess(confirmPasswordInput);
        }

        // --- 4. If validation fails, stop the process ---
        if (!isValid) {
            return;
        }

        // --- 5. If validation is successful, save the new user ---
        const newUser = {
            username: username,
            email: email,
            password: password
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Auto-login the user after registration
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);

        alert('Registration successful!');
        
        // Redirect to the home page
        window.location.href = 'index.html';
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