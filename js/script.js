 fetch('js/noticias.json')
      .then(res => res.json())
      .then(data => {
        const contenedor = document.getElementById('contenedor-noticias');
        data.forEach(noticia => {
          const div = document.createElement('div');
          div.innerHTML = `<h3>${noticia.titulo}</h3><p>${noticia.contenido}</p>`;
          contenedor.appendChild(div);
        });
      })
      .catch(error => console.error('Error al cargar noticias:', error));