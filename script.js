// Script básico para interacción en el portafolio

// Scroll suave al hacer clic en los enlaces de navegación
document.querySelectorAll('a.btn').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 20,
        behavior: "smooth"
      });
    }
  });
});
