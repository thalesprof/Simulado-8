const mongoose = require('mongoose');

const usuarioschema = new mongoose.Schema({
    nome: { 
        type: String, 
        required: true,
        minlength: 3 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'email invalido'] 
    },
    idade: { 
        type: Number, 
        required: true,
        min: 18, 
        max: 100
    },
    senha: { 
        type: String, 
        required: true,
        minlength: 4
    }
});

module.exports = mongoose.model('usuario', usuarioschema);