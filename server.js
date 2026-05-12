const express = require('express');
const connectDB = require('./config/db'); 
const rotasFilmes = require('./routes/filmeroutes.js'); 
const rotasUsuarios = require('./routes/usuariosroutes.js'); 

const app = express();

connectDB();

app.use(express.json());

app.use(rotasFilmes);
app.use(rotasUsuarios); 

app.listen(3000, () => {
    console.log("servidor online - http://localhost:3000");
});