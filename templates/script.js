 // Switch between formss
function switchToSignup() {
            document.getElementById('loginForm').classList.add('hidden');
            document.getElementById('signupForm').classList.remove('hidden');
            clearErrors();
        }
function switchToLogin() {
            document.getElementById('signupForm').classList.add('hidden');
            document.getElementById('loginForm').classList.remove('hidden');
            clearErrors();
        }
function clearErrors() {
            document.querySelectorAll('.error').forEach(error => error.textContent = '');
            document.querySelectorAll('input').forEach(input => input.value = '');
        }
  // Handle Valid Email 
        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }
 // Login Form
  document.getElementById('loginFormSubmit').addEventListener('submit', async function(e) {
  e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            const emailError = document.getElementById('loginEmailError');
            const passwordError = document.getElementById('loginPasswordError');
            
            emailError.textContent = '';
            passwordError.textContent = '';
            
            let isValid = true;

            if (email === '') {
                emailError.textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(email)) {
                emailError.textContent = 'Please enter a valid email address';
                isValid = false;
            }

            if (password === '') {
                passwordError.textContent = 'Password is required';
                isValid = false;
            } else if (password.length < 6) {
                passwordError.textContent = 'Password must be at least 6 characters';
                isValid = false;
            }

            if (isValid) {
                try {
                    const response = await fetch('/login', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ email, password })
                    });
                    
                    const data = await response.json();
                    
                    if (response.ok) {
                        alert('Login successful! Welcome back.');
                        window.location.href = '/app';
                    } else {
                        passwordError.textContent = data.message || 'Login failed';
                    }
                } catch (error) {
                    passwordError.textContent = 'An error occurred. Please try again.';
                }
            }
        });
// Signup Form
 document.getElementById('signupFormSubmit').addEventListener('submit', async function(e) {
 e.preventDefault();
            
 const email = document.getElementById('signupEmail').value.trim();
 const password = document.getElementById('signupPassword').value.trim();
 const confirmPassword = document.getElementById('confirmPassword').value.trim();
 const emailError = document.getElementById('signupEmailError');
 const passwordError = document.getElementById('signupPasswordError');
 const confirmPasswordError = document.getElementById('confirmPasswordError');
            
  emailError.textContent = '';
  passwordError.textContent = '';
  confirmPasswordError.textContent = '';

let isValid = true;
            if (email === '') {
                emailError.textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(email)) {
                emailError.textContent = 'Please enter a valid email address';
                isValid = false;
            }

            if (password === '') {
                passwordError.textContent = 'Password is required';
                isValid = false;
            } else if (password.length < 6) {
                passwordError.textContent = 'Password must be at least 6 characters';
                isValid = false;
            }

            if (confirmPassword === '') {
                confirmPasswordError.textContent = 'Please confirm your password';
                isValid = false;
            } else if (password !== confirmPassword) {
                confirmPasswordError.textContent = 'Passwords do not match';
                isValid = false;
            }

            if (isValid) {
                try {
                    const response = await fetch('/register', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ email, password })
                    });
                    
                    const data = await response.json();
                    
                    if (response.ok) {
                        alert('Account created successfully! You can now sign in.');
                        switchToLogin();
                        this.reset();
                    } else {
                        emailError.textContent = data.message || 'Registration failed';
                    }
                } catch (error) {
                    emailError.textContent = 'An error occurred. Please try again.';
                }
            }
        });
