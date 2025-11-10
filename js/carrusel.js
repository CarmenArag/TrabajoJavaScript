document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  let index = 0;

  function mostrarSiguiente() {
    slides[index].classList.remove('activo');
    index = (index + 1) % slides.length;
    slides[index].classList.add('activo');
  }

  setInterval(mostrarSiguiente, 5000); // Cambia cada 4 segundos
});
