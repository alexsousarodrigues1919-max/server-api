const express = require('express')
const router = express.Router()

const produtosController = require('../controllers/produtosController')

router.get('/', produtosController.listar)

router.post('/', produtosController.criar)

router.put('/', produtosController.atualizar)

router.delete('/:id', produtosController.deletar)

module.exports = router