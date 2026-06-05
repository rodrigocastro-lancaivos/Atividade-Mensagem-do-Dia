var express = require('express');
var router = express.Router();

async function buscarMensagem() {
    try {

        const response = await fetch('https://ron-swanson-quotes.herokuapp.com/v2/quotes');

        return response.json();

    } catch (error) {
        console.error('Erro ao buscar mensagem:', error);
    }
}

module.exports = {
    buscarMensagem
}