document.addEventListener("DOMContentLoaded", updateNavbar);

// Check login status and update navbar
function updateNavbar() {
    const isLoggedIn = localStorage.getItem("accountActive") === "true";

    // Select the navbar elements
    const loginLink = document.getElementById("navbar-login");

    if (isLoggedIn) {
        loginLink.textContent = "Account";
        loginLink.setAttribute("href", "account.html");
    } 
    else {
        loginLink.textContent = "LOGIN | SIGNUP";
        loginLink.setAttribute("href", "login.html");
    }
}