if (localStorage.getItem("isLogin")) {
    document.getElementById("navLogin").style.display = "none";
}

const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");

function showSignup() {
    loginBox.classList.add("hidden");
    signupBox.classList.remove("hidden");
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    localStorage.setItem("isLogin", "true");
    window.location.href = "index.html";
});

document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();
    localStorage.setItem("isLogin", "true");
    window.location.href = "index.html";
});
