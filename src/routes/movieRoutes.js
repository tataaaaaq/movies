const movieController = require('../controllers/MovieController.js');
const express = require('express');

const router = express.Router();

//para pegar todos os filmes
router.get('/', movieController.getAllMovies);

//para criar o filme
router.post('/', movieController.createMovie);

//para pegar o id do filme
router.get('/:id', movieController.getMovieById);

//para atualizar o filme pelo id
router.put('/:id', movieController.updateMovie);

//para deletar o filme pelo id
router.delete('/:id', movieController.deleteMovie);

module.exports = router;