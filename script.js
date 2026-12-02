
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function() {
  navMenu.classList.toggle("show");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", function() {
    navMenu.classList.remove("show");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();
