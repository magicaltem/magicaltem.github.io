const menuButton = document.querySelector("#menu-button");
const navHeader = document.querySelector("#navigation").querySelector("h2");
const navMenu = document.querySelector("#nav-box");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("hidden");
    navHeader.classList.toggle("hidden");
});