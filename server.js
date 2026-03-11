const express = require('express')
const cors = require('cors')

const produtosRoutes = require('./routes/produtos')

const PORT = process.env.PORT || 3000
const app = express()

app.use(cors())
app.use(express.json())

app.use('/produtos', produtosRoutes)

app.listen(PORT, () =>{
    console.log('Servidor rodando')
})