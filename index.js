const express = require('express');
const app = express();
const porta = 3000;


//Nossa "base de Dados" Temporario
const tecnologias = [
    {id: 1, nome: 'JavaScript', area: 'Fullstack'},
    {id: 2, nome: 'Python', area: 'Dados'},
    {id: 3, nome: 'Java', area: 'Corporativo'},
];


//Rota que lista Tudo
app.get('/tecnologias', (req, res) => {
    res.json(tecnologias);
});


//rota que decide o que mostrar com base no id
app.get('tecnologias/:id', (req, res) => {
    const idEscolhido = req.params.id;
    const resultado = tecnologias.find(t => t.id == idEscolhido);


    if (resultado){
        res.json(resultado);
    }   else {
        res.status(404).send('Tecnologia não encontrado no nosso banco.');
    }
});


app.listen(porta, () => {
    console.log('Seridor Ativo!');
});




/*app.get('/ola/:nome', (requisicao, resposta) => {
    const nomeUsuario = requisicao.params.nome;
    resposta.send('Olá, ' + nomeUsuario + '! Seja muito bem-vindo ao nosso servidor');
});


app.listen(porta, () => {
    console.log('Servidor rodando na porta ' + porta);
});*/ 

