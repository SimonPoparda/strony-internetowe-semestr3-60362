// Obsługa menu mobilnego
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Przełączanie widoczności menu
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Zamykanie menu po kliknięciu linku
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
});
