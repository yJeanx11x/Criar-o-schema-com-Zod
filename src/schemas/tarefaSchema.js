const z =require('zod')

const tarefaSchema=z.object({
nome:z.string().min(3,"Digite no minimo 3 caracteres"),
titulo:z.string().optional(false),
descricao:z.string().min(5),
concluido:z.boolean().optional(true)
})


module.exports=tarefaSchema