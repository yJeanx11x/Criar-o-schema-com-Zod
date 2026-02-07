const tarefaSchema = require("../schemas/tarefaSchema")

function criarTarefa(req, res) {

    try {
        const criarTarefa1 = tarefaSchema.safeParse(req.body)

        return res.status(201).json({ message: "Tarefa Foi criada", dados: criarTarefa1 })


    } catch (error) {
        return res.status(500).json({ error: error.message })
    }

}

module.exports = { criarTarefa }