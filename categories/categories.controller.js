// categories.controller.js
const express = require('express');
const router = express.Router();
const Category = require('./categorie');
const slugify = require('slugify');
const adminAuth = require('../middleware/adminAuth');

router.get('/categories', (req, res) => {
  Category.findAll().then(categories => {
    res.render('categories', { categories });
  });
});

router.get('/admin/categories/new', adminAuth, (req, res) => {
  res.render('admin/categories/new');
});

router.post('/admin/categories/new', adminAuth, (req, res) => {
  var titulo = req.body.titulo;
  if (titulo != undefined) {
    Category.create({
      titulo: titulo,
      slug: slugify(titulo)
    }).then(() => {
      res.redirect('/admin/categories');
    });
  } else {
    res.redirect('/admin/categories/new');
  }
});


router.get('/admin/categories', adminAuth, (req, res) => {
  Category.findAll().then(categories => {
    res.render('categories', { categories });
  });
});

router.get('/admin/categories/edit/:id', adminAuth, (req, res) => {
  Category.findByPk(req.params.id).then(category => {
    if (!category) return res.redirect('/admin/categories');
    res.render('admin/categories/edit', { category });
  });
});

router.post('/admin/categories/edit/:id', adminAuth, (req, res) => {
  Category.findByPk(req.params.id).then(category => {
    if (!category) return res.redirect('/admin/categories');
    category.update({
      titulo: req.body.titulo,
      slug: slugify(req.body.titulo)
    }).then(() => {
      res.redirect('/admin/categories');
    });
  });
});

router.get('/admin/categories/delete/:id', adminAuth, (req, res) => {
  Category.destroy({ where: { id: req.params.id } }).then(() => {
    res.redirect('/admin/categories');
  });
});
module.exports = router; 