// Import Firebase SDK modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// Your Firebase configuration (from the code they gave you)
const firebaseConfig = {
  apiKey: "AIzaSyDpKbWFNy1UfY6HeTsgIWPFF3O7uKULwDU",
  authDomain: "login-3ac0a.firebaseapp.com",
  projectId: "login-3ac0a",
  storageBucket: "login-3ac0a.firebasestorage.app",
  messagingSenderId: "1000518044958",
  appId: "1:1000518044958:web:465b9ee5187ecbe9d68d0f",
  measurementId: "G-631RLXSV5P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// DOM elements
const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('error-msg');
const forgotPassword = document.getElementById('forgot-password');
const signup = document.getElementById('signup');

// Login functionality
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!email || !password) {
    errorMsg.style.color = "red";
    errorMsg.textContent = "Please fill in all fields.";
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      errorMsg.textContent = "";
      alert("Login successful!");
      window.location.href = "dashboard.html"; // redirect
    })
    .catch((error) => {
      errorMsg.style.color = "red";
      errorMsg.textContent = error.message;
    });
});

// Forgot Password
forgotPassword.addEventListener('click', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;

  if (!email) {
    errorMsg.style.color = "red";
    errorMsg.textContent = "Please enter your email to reset password.";
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => {
      errorMsg.style.color = "green";
      errorMsg.textContent = "Password reset email sent!";
    })
    .catch((error) => {
      errorMsg.style.color = "red";
      errorMsg.textContent = error.message;
    });
});

// Sign Up placeholder
signup.addEventListener('click', (e) => {
  e.preventDefault();
  alert("Sign Up functionality can be added here.");
});
