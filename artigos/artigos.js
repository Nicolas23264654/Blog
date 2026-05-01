const sequelize = require('sequelize');
const connection = require('../database/database');
const Category = require('../categories/categorie');
const Article = connection.define('artigos', {
    titulo: {
        type: sequelize.STRING,
        allowNull: false
    },slug : {
        type: sequelize.STRING,
        allowNull: false
    }, corpo: {
        type: sequelize.TEXT,
        allowNull: false
    }
});

Category.hasMany(Article); //uma categoria tem muitos artigos
Article.belongsTo(Category); //artigo pertence a uma categoria
module.exports = Article;