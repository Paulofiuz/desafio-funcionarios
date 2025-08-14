const url = 'http://files.cod3r.com.br/curso-js/funcionarios.json';
const axios = require('axios');

axios.get(url).then(resposta => {
    const funcionarios = resposta.data;

    
    const mulheres = funcionarios.filter(f => f.genero === 'F');

   
    const mulheresChinesas = mulheres.filter(f => f.pais === 'China');

    
    const mulherMenorSalario = mulheresChinesas.reduce((menor, atual) => {
        return atual.salario < menor.salario ? atual : menor;
    });

    console.log(mulherMenorSalario);
}).catch(erro => {
    console.error('Erro ao buscar os dados:', erro.message);
});
