const db = require('../database/connection')

exports.listar = (Callback) => {
    db.all('SELECT * FROM produtos', [], Callback)
}


exports.criar = (produto, Callback) => {
    db.run('INSERT INTO produtos (nome, preco) VALUES (?, ?)',
        [produto.nome, produto.preco],
        Callback)
}

exports.atualizar = (id, produto, Callback) => {
    db.run('UPDATE produtos SET nome = ?, preco = ? WHERE id = ?',
        [produto.nome, produto.preco, id],
        Callback)
}

exports.deletar = (id, Callback) => {
    db.run('DELETE FROM produtos WHERE id = ?',
        [id],
        Callback)
}