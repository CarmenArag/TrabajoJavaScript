document.addEventListener('DOMContentLoaded', () => {
  const negocio = [36.4610, -6.1474]; // TECH CLASS en Chiclana
  const mapa = L.map('mapa').setView(negocio, 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(mapa);

  L.marker(negocio).addTo(mapa)
    .bindPopup('TECH CLASS<br>Calle Ancha N°17, Chiclana').openPopup();

  const boton = document.getElementById('iniciarRuta');
  boton.addEventListener('click', () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const usuario = [pos.coords.latitude, pos.coords.longitude];

          L.Routing.control({
            waypoints: [
              L.latLng(usuario),
              L.latLng(negocio)
            ],
            routeWhileDragging: false,
            showAlternatives: false,
            language: 'es',
            lineOptions: {
              styles: [{ color: '#00c2ff', weight: 5 }]
            },
            createMarker: function(i, wp) {
              return L.marker(wp).bindPopup(i === 0 ? 'Tu ubicación' : 'TECH CLASS');
            }
          }).addTo(mapa);
        },
        err => {
          alert('No se pudo obtener tu ubicación. Activa la geolocalización.');
        }
      );
    } else {
      alert('Tu navegador no soporta geolocalización.');
    }
  });
});
