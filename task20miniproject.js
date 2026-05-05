// Elements
const authCard = document.getElementById('auth-card');
const dashboard = document.getElementById('dashboard');
const loginView = document.getElementById('login-view');
const signupView = document.getElementById('signup-view');
const loader = document.getElementById('loader');
const refreshBtn = document.getElementById('refresh-btn');

// Input fields reference (for clearing data)
const loginEmail = document.getElementById('login-email');
const loginPass = document.getElementById('login-pass');
const signupName = document.getElementById('signup-name');
const signupEmail = document.getElementById('signup-email');
const signupPass = document.getElementById('signup-pass');

// Toggle between Login and Signup
function toggleAuth() {
    loginView.classList.toggle('hidden');
    signupView.classList.toggle('hidden');
}

// Handle Login
function handleLogin() {
    if(loginEmail.value !== "" && loginPass.value !== "") {
        authCard.classList.add('hidden');
        dashboard.classList.remove('hidden');
    } else {
        alert("Please enter email and password");
    }
}

// Handle Signup
function handleSignup() {
    if(signupName.value) {
        alert(`Account created for ${signupName.value}! Please login.`);
        toggleAuth();
    }
}

// Refresh Logic
refreshBtn.addEventListener('click', () => {
    loader.classList.remove('hidden');
    refreshBtn.disabled = true;
    refreshBtn.innerText = "Syncing...";

    setTimeout(() => {
        loader.classList.add('hidden');
        refreshBtn.disabled = false;
        refreshBtn.innerText = "Refresh Account";
        console.log("Shahab Khan's profile updated.");
    }, 1500);
});

// Logout Logic (Updated to clear fields)
document.getElementById('logout-btn').addEventListener('click', () => {
    if(confirm("Logout from account?")) {
        // 1. Dashboard hide karein
        dashboard.classList.add('hidden');
        // 2. Auth card (Login) show karein
        authCard.classList.remove('hidden');
        
        // 3. CRITICAL: Saari input fields ko empty (clear) kar dena
        loginEmail.value = "";
        loginPass.value = "";
        signupName.value = "";
        signupEmail.value = "";
        signupPass.value = "";

        console.log("All session data cleared for new login.");
    }
});