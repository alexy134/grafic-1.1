// Inicializar AOS
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Formulario (opcional: puedes integrar con Formspree, EmailJS, etc.)
document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('¡Gracias por tu mensaje! Pronto me pondré en contacto contigo. 🎸');
  this.reset();
});