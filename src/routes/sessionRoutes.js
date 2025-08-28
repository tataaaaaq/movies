const sessionController = require('../controllers/SessionController.js');
const express = require('express');

const router = express.Router();

//para criar a sessão
router.post('/', sessionController.createSession);

//para pegar todos as sessões
router.get('/', sessionController.getAllSessions);

//para pegar a sessão pelo id
router.get('/:id', sessionController.getSessionById);

//para pegar as sessoẽs pelo id do filme
router.get('/:id_movies', sessionController.getSessionsByMovieId);

//para atualizar a sessão pelo id
router.put('/:id', sessionController.updateSession);

//para deletar a sessão pelo id
router.delete('/:id', sessionController.deleteSession);

module.exports = router;