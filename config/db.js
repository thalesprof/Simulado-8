const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/catalogoFilmes');
        console.log("mongo funcionando");
    } catch (error) {
        process.exit(1); 
    }
};

module.exports = connectDB;