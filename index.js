//express
const express = require('express');
const app = express();
const port = 3000;
app.use(express.static('public'));

//session
const session = require('express-session');
app.use(session({
  secret: process.env.SESSION_SECRET || 'segredo',
  resave: false,
  saveUninitialized: false
}));

//isAdmin disponível em todas as views
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin || false;
  next();
});

//CSRF
const csrfMiddleware = require('./middleware/csrf');
app.use(csrfMiddleware);

//database
const sequelize = require('./database/database');

//view engine
app.set('views', './view');
app.set('view engine', 'ejs');

//Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//conexão com o banco de dados
sequelize.authenticate().then(() => {
  console.log("Conexão com o banco de dados realizada com sucesso!")
}).catch((error) => {
  console.error("Não foi possível conectar ao banco de dados:", error);
});

//importando rotas de admin
const adminController = require('./admin/admin.controller');
app.use(adminController);

//middleware de autenticação
const adminAuth = require('./middleware/adminAuth');

//importando rotas de categorias
const categoriesController = require('./categories/categories.controller');
app.use(categoriesController);
const Category = require('./categories/categorie');

//importando rotas de artigos
const artigosController = require('./artigos/artigos.controller');
app.use(artigosController);
const Article = require('./artigos/artigos');

//sincroniza tabelas com o banco
sequelize.sync().then(() => {
  console.log('Tabelas sincronizadas com sucesso!');
}).catch((error) => {
  console.error('Erro ao sincronizar tabelas:', error);
});

//routes
app.get('/', (req, res) => {
  res.render('index');
});
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});