document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-presupuesto');
  const nombre = document.getElementById('nombre');
  const apellidos = document.getElementById('apellidos');
  const telefono = document.getElementById('telefono');
  const email = document.getElementById('email');
  const producto = document.getElementById('producto');
  const plazo = document.getElementById('plazo');
  const extras = document.querySelectorAll('.extra');
  const total = document.getElementById('total');
  const condiciones = document.getElementById('condiciones');

  // Validación de campos
  function validarCampos() {
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const soloNumeros = /^[0-9]+$/;
    const emailValido = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;

    if (!soloLetras.test(nombre.value)) {
      alert('Nombre inválido. Solo letras y máximo 15 caracteres.');
      return false;
    }
    if (!soloLetras.test(apellidos.value)) {
      alert('Apellidos inválidos. Solo letras y máximo 40 caracteres.');
      return false;
    }
    if (!soloNumeros.test(telefono.value) || telefono.value.length !== 9) {
      alert('Teléfono inválido. Debe tener 9 dígitos numéricos.');
      return false;
    }
    if (!emailValido.test(email.value)) {
      alert('Correo electrónico inválido.');
      return false;
    }
    if (!condiciones.checked) {
      alert('Debes aceptar las condiciones para enviar.');
      return false;
    }
    return true;
  }

  // Cálculo del presupuesto
  function calcularPresupuesto() {
    let precioBase = parseFloat(producto.value);
    let descuento = 1;

    // Aplicar descuento por plazo
    const meses = parseInt(plazo.value);
    if (meses >= 6) {
      descuento = 0.9; // 10% de descuento
    }

    let precioExtras = 0;
    extras.forEach(extra => {
      if (extra.checked) {
        precioExtras += parseFloat(extra.value);
      }
    });

    const totalCalculado = (precioBase * descuento) + precioExtras;
    total.textContent = `${totalCalculado.toFixed(2)}€`;
  }

  // Actualizar presupuesto en tiempo real
  producto.addEventListener('change', calcularPresupuesto);
  plazo.addEventListener('input', calcularPresupuesto);
  extras.forEach(extra => extra.addEventListener('change', calcularPresupuesto));

  // Validar y enviar formulario
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validarCampos()) {
      alert('Formulario enviado correctamente.');
      formulario.reset();
      total.textContent = '0€';
    }
  });
});
