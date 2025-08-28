document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const loginSignupContainer = document.querySelector('.login_signup.btns');

    if (isLoggedIn === 'true') {
        // User is logged in, show "log out" button
        loginSignupContainer.innerHTML = `
            <a class="btn" href="#" id="logoutBtn">
                log out <i class="fa-solid fa-right-from-bracket"></i>
            </a>
        `;

        // Add event listener to the new logout button
        const logoutBtn = document.getElementById('logoutBtn');
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Wait for half a second then log out
            setTimeout(() => {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('username'); // Assuming you store username
                window.location.href = 'login.html';
            }, 500);
        });

    } else {
        // User is not logged in, show the default "login" and "Sign Up" buttons
        loginSignupContainer.innerHTML = `
            <a class="btn" href="/login.html">
                login <i class="fa-solid fa-right-to-bracket"></i>
            </a>
            <a class="btn" href="/signUp.html">
                Sign Up <i class="fa-solid fa-user-plus"></i>
            </a>
        `;
    }
});