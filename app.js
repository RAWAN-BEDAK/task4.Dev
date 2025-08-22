document.addEventListener('DOMContentLoaded', () => {
    // === Page Elements ===
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const logoutBtn = document.getElementById('logoutBtn');
    const message = document.getElementById('message');

    // === Helper Function to Display Messages ===
    const showMessage = (msg, isError = false) => {
        if (message) {
            message.textContent = msg;
            message.style.color = isError ? 'red' : 'green';
        }
    };

    // === REGISTRATION LOGIC ===
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            
            if (!name || !email || !password) {
                showMessage('All fields are required.', true);
                return;
            }

            // Retrieve existing users from localStorage or initialize an empty array
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if the email is already registered
            const userExists = users.some(user => user.email === email);
            if (userExists) {
                showMessage('Email is already registered.', true);
                return;
            }

            // Add the new user to the array
            users.push({ name, email, password });

            // Store the updated users array back in localStorage
            localStorage.setItem('users', JSON.stringify(users));

            // Show success message and redirect to login page
            showMessage('Registration successful! Redirecting to login...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        });
    }

    // === LOGIN LOGIC ===
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                showMessage('Please enter both email and password.', true);
                return;
            }

            // Retrieve users from localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Find the user with matching credentials
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Store logged-in user's name in sessionStorage
                sessionStorage.setItem('loggedInUser', user.name);
                // Redirect to the welcome page
                window.location.href = 'welcome.html';
            } else {
                showMessage('Invalid email or password.', true);
            }
        });
    }

    // === WELCOME PAGE & LOGOUT LOGIC ===
    if (welcomeMessage) {
        // Get the logged-in user's name from sessionStorage
        const userName = sessionStorage.getItem('loggedInUser');

        if (userName) {
            welcomeMessage.textContent = `Welcome, ${userName}!`;
        } else {
            // If no user is logged in, redirect to the login page
            window.location.href = 'index.html';
        }
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Clear the session storage
            sessionStorage.removeItem('loggedInUser');
            // Redirect to the login page
            window.location.href = 'index.html';
        });
    }
});