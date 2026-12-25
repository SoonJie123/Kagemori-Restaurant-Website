const menu = document.getElementById('mobile-menu');
const menuLinks = document.querySelector('.navbar-menu');
const navbar = document.querySelector('.navbar');

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
    navbar.classList.toggle('black');
});
