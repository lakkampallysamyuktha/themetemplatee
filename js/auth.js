// js/auth.js
document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2500);
        }
    }

    // Sign In with role selection, password min 6
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const role = document.getElementById('role').value;
            const password = document.getElementById('password').value;
            const passwordHint = document.getElementById('passwordHint');

            // Validate all fields filled
            if (!username || !email || !role || !password) {
                showToast('Please fill in all fields.');
                return;
            }

            // Validate password length
            if (password.length < 6) {
                if (passwordHint) passwordHint.style.display = 'block';
                showToast('Password must be at least 6 characters.');
                return;
            } else {
                if (passwordHint) passwordHint.style.display = 'none';
            }

            // Store user info
            const userData = {
                name: username,
                email: email,
                role: role
            };
            sessionStorage.setItem('currentUser', JSON.stringify(userData));

            // Redirect
            if (role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'viewer-dashboard.html';
            }
        });

        // Toggle password visibility
        const toggleBtn = document.querySelector('.toggle-password');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const pwInput = document.getElementById('password');
                const type = pwInput.type === 'password' ? 'text' : 'password';
                pwInput.type = type;
            });
        }

        // Live clear hint when password meets length
        const passwordInput = document.getElementById('password');
        const passwordHint = document.getElementById('passwordHint');
        if (passwordInput && passwordHint) {
            passwordInput.addEventListener('input', () => {
                if (passwordInput.value.length >= 6) {
                    passwordHint.style.display = 'none';
                } else if (passwordInput.value.length > 0) {
                    passwordHint.style.display = 'block';
                }
            });
        }
    }

    // Sign Up (unchanged)
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const pass = document.getElementById('signupPassword').value.trim();

            if (!name || !email || !pass) {
                showToast('Please fill in all fields.');
                return;
            }
            showToast('Account created successfully! Redirecting...');
            setTimeout(() => {
                window.location.href = 'signin.html';
            }, 1500);
        });
    }
});