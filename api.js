import request from "request";

let pagina = 1;

function buscaApi(pagina, totalPagina = null) { 
    var options = {
      'method': 'GET',
      'url': `https://rickandmortyapi.com/api/character?page=${pagina}`,
      'headers': {
      },
      json: true
    };
    
    request(options, function (error, response) {
      if (error) throw new Error(error);
    
      if (response.statusCode === 200) {
          totalPagina = response.body['info']['pages'];
    
          console.log(totalPagina);
    
          for (const resultados of response.body['results']) {
            const nome = resultados['name'];
            const status = resultados['status'];
            const especie = resultados['species'];
            const genero = resultados['gender'];
            const origem = resultados['origin']['name'];
            const localizacao = resultados['location']['name'];
    
            console.log(`Nome: ${nome}`);
            console.log(`Status: ${status}`);
            console.log(`Éspecie: ${especie}`);
            console.log(`Gênero: ${genero}`);
            console.log(`Origem do personagem: ${origem}`);
            console.log(`Localização: ${localizacao}`);
            console.log('----------------------------');
    
          }
      
          if (pagina < totalPagina) {
              buscaApi(pagina + 1, totalPagina);
          } else {
              console.log('Busca completa');[]
          }
      }
    });

    
}

buscaApi(pagina)