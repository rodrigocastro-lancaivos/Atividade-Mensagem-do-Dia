var express = require('express');
var router = express.Router();
const { buscarMensagem } = require('../mensagemAPI');

/* GET home page. */
router.get('/', async function(req, res) {
  const mensagem = await buscarMensagem();
  res.render('index', {mensagem: mensagem});
});

module.exports = router;
