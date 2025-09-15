
function BuscarGato() {
  fetch('https://api.thecatapi.com/v1/images/search')
      .then(Response => Response.json())
      .then(data => {
        const imagemGato = data[0].url;
        document.getElementById('cat-img').src = imagemGato;
      })
      .catch(error => {
        console.error('Error ao carregar a imagem do gato:', error);
      });
  
  }

  // Carregar um gato automaticamente ao abrir a pagina
  BuscarGato();










