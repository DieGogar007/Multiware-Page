// Animación al cargar
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Animaciones al hacer scroll
const reveals = document.querySelectorAll(".reveal");

// Asegurar que las animaciones se apliquen correctamente
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    } else {
      el.classList.remove("active"); // Asegurar que se quite si no está visible
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
