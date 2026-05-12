const Movie = require('../models/Movie');

module.exports = {
    adicionar: async (req, res) => {
        try {
            const novo = await Movie.create(req.body);
            res.status(201).json(novo);
        } catch (e) { res.status(400).json({ erro: "dados estão invalidos" }); }
    },

    mostrar: async (req, res) => {
        try {
            res.json(await Movie.find());
        } catch (e) { res.status(500).json({ erro: "erro na listagem" }); }
    },

    mostrarid: async (req, res) => {
        try {
            const doc = await Movie.findById(req.params.id);
            doc ? res.json(doc) : res.status(404).json({ erro: "não encontrado" });
        } catch (e) { res.status(400).json({ erro: "id errado" }); }
    },

    atualizar: async (req, res) => {
        try {
            const atualizado = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.json(atualizado);
        } catch (e) { res.status(400).json({ erro: "erro ao atualizar" }); }
    },

    apagar: async (req, res) => {
        try {
            await Movie.findByIdAndDelete(req.params.id);
            res.json({ mensagem: "apagado" });
        } catch (e) { res.status(400).json({ erro: "erro ao apagar" }); }
    }
};