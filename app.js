const express = require('express')
const expHandlebars = require('express-handlebars')
const path = require('path')

const db = require('./db/connection');
const bodyParser = require('body-parser');


let aplicacao = express();

//conf.body-parser
aplicacao.use(bodyParser.urlencoded({ extended: false }));

//Conf. Handlebars
aplicacao.set('views', path.join(__dirname, 'views'))

aplicacao.engine('handlebars', expHandlebars.engine())

aplicacao.set('view engine', 'handlebars')

aplicacao.use(express.static(path.join(__dirname, 'public')));

aplicacao.engine("handlebars", expHandlebars.engine({
    partialsDir: ["views/partials"]
}));

//aplicacao principal

aplicacao.get('/', (requisicao, resposta) => {
    resposta.render("filmes")
})
aplicacao.get('/cadastro', (requisicao, resposta) => {
    resposta.render("cadastro")
})

//autenticaçao com banco

db.authenticate()
    .then(() => {
        console.log('conectado ao banco')
    })
    .catch(erro => {
        console.log | ('deu erro', erro)
    })

aplicacao.use('/categoria', require('./routes/categoria'));

aplicacao.listen(8000, () => {
    console.log('Inicioou o servidor')
})