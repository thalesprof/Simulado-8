const express = require('express');
const routes = express.Router();
const controller = require('../controllers/usuarioscontrollers.js'); 

routes.post('/users', controller.adicionar);
routes.get('/users', controller.mostrar);
routes.get('/users/:id', controller.mostrarid);
routes.put('/users/:id', controller.atualizar);
routes.delete('/users/:id', controller.apagar);

module.exports = routes;