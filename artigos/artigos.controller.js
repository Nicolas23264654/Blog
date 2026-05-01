const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const Category = require('../categories/categorie');
const Article = require('./artigos');
const slugify = require('slugify');

router.get('/artigos', (req, res) => {
  Article.findAll({ include: [{ model: Category }] }).then(artigos => {
    res.render('artigos', { artigos });
  });
});

router.get('/artigos/new', (req, res) => {
  Category.findAll().then(categories => {
    res.render('artigos/new', { categories });
  });
});

router.post('/artigos/save', (req, res) => {
  const { titulo, conteudo, categoria } = req.body;
  if (titulo && conteudo && categoria) {
    Article.create({
      titulo: titulo,
      slug: slugify(titulo, { lower: true }),
      corpo: conteudo,
      categoryId: categoria
    }).then(() => {
      res.redirect('/artigos');
    });
  } else {
    res.redirect('/artigos/new');
  }
});

router.get('/admin/artigos/new', adminAuth, (req, res) => {
  Category.findAll().then(categories => {
    res.render('admin/artigos/new', { categories });
  });
});

router.post('/admin/artigos/save', adminAuth, (req, res) => {
  const { titulo, conteudo, categoria } = req.body;
  if (titulo && conteudo && categoria) {
    Article.create({
      titulo: titulo,
      slug: slugify(titulo, { lower: true }),
      corpo: conteudo,
      categoryId: categoria
    }).then(() => {
      res.redirect('/artigos');
    });
  } else {
    res.redirect('/admin/artigos/new');
  }
});

module.exports = router;