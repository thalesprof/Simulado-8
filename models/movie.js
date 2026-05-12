const mongoose = require('mongoose');

const filmeschema = new mongoose.Schema({
    titulo: { type: String, required: true },
    genero: { type: String, required: true },
    ano: { type: Number, required: true }
});

module.exports = mongoose.model('filme', filmeschema);