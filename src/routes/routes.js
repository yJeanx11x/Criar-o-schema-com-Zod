const express=require('express')
const appRoute=express.Router()
const controllers=require('../controllers/tarefaController')

appRoute.post("/criar", controllers.criarTarefa)


module.exports=appRoute