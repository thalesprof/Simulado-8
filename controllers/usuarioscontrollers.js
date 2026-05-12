const User = require('../models/User');

module.exports = {
    adicionar: async (req, res) => {
        try {
            res.status(201).json(await User.create(req.body));
        } catch (e) { res.status(400).json({ erro: "erro no cadastro" }); }
    },

    mostrar: async (req, res) => {
        res.json(await User.find());
    },

    mostrarid: async (req, res) => {
        try {
            const user = await User.findById(req.params.id);
            user ? res.json(user) : res.status(404).json({ erro: "não encontrado" });
        } catch (e) { res.status(400).json({ erro: "id errado" }); }
    },

    atualizar: async (req, res) => {
        try {
            const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.json(user);
        } catch (e) { res.status(400).json({ erro: "erro ao atualizar" }); }
    },

    apagar: async (req, res) => {
        try {
            await User.findByIdAndDelete(req.params.id);
            res.json({ mensagem: "apagado" });
        } catch (e) { res.status(400).json({ erro: "erro ao apagar" }); }
    }
};