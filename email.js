
document.getElementById('singInForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;

    
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const terms = document.getElementById('terms');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const termsError = document.getElementById('termsError');

  
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    termsError.textContent = "";

   
    if (username.value.trim() === "") {
        usernameError.textContent = 'Username  required';
        isValid = false;
    }

   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        emailError.textContent = 'Email  required';
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = 'Invalid email format';
        isValid = false;
    }

   
    if (password.value.trim() === "") {
        passwordError.textContent = 'Password  required';
        isValid = false;
    } else if (password.value.trim().length < 8) {
        passwordError.textContent = 'Password must be  8 characters';
        isValid = false;
    }

    
    if (!terms.checked) {
        termsError.textContent = 'You must accept the terms and conditions';
        isValid = false;
    }

    
    if (isValid) {
        alert("Form submitted successfully!");
    }
});





const resendBtn = document.getElementById('resendBtn');
let countdownTime = 10;


const countdownInterval = setInterval(function() {
    countdownTime--;

  
    resendBtn.textContent = `Resend Verification (${countdownTime}s)`;

   
    if (countdownTime <= 0) {
        clearInterval(countdownInterval);
        resendBtn.textContent = "Resend Verification"; 
        resendBtn.removeAttribute('disabled'); 
    }
}, 1000);