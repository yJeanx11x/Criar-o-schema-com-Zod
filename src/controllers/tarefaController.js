const tarefaSchema=require("../schemas/tarefaSchema")

function criarTarefa(req,res){
const {nome,titulo,descricao,concluido}=req.body

    try {
        const criarTar={
            nome:tarefaSchema.safeParse(nome),
            titulo:tarefaSchema.safeParse(titulo),
            descricao:tarefaSchema.safeParse(descricao),
           concluido:tarefaSchema.safeParse(concluido),


        }
        tarefaSchema.parse(criarTar)
        return res.status(201).json({message:"Tarefa Foi criada"})


    } catch (error) {
        return res.status(400).json({message:error.message})
    }

}

module.exports=criarTarefa