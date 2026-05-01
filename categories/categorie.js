const sequelize = require('sequelize');
const connection = require('../database/database');
const Category = connection.define('categorias', {
    titulo: {
        type: sequelize.STRING,
        allowNull: false
    },slug : {
        type: sequelize.STRING,
        allowNull: false
    }
});

module.exports = Category;