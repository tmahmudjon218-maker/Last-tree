document.addEventListener("DOMContentLoaded", () => {

const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("header--scrolled", window.scrollY > 10);
});

const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("header__nav--open");
});

});