const express=require('express')
const app=express()
app.use(express.json())

const rotas=require('../routes/routes')
app.use(rotas)


app.listen(3333,()=>{
    console.log('Servidor Rodando')
})
