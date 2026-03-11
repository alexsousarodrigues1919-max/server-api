const produtos = require('../models/produtosModel')

exports.listar = (req, res) => {
    produtos.listar((err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message })
        } else {
            res.json(rows)
        }
    })
}

exports.criar = (req, res) => {
    const produto = req.body
    produtos.criar(produto, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message })
        } else {
            res.json(rows)
        }
    })
}

exports.atualizar = (req, res) => {
  
    const produto = req.body
    
    produtos.atualizar(produto, function (err) {
        if (err) {
            
            res.status(500).json(err)
        } else {
            res.json({ message: 'Produto atualizado com sucesso!' })
        }
    })
}

exports.deletar = (req, res) => {
    const id = req.params.id
    produtos.deletar(id, (err) => {
        if (err) {
            res.status(500).json(err)
        } else {
            res.json({ message: 'Produto deletado com sucesso!' })
        }
    })
}