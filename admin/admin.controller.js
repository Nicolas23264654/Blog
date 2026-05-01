const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');

const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASS = process.env.ADMIN_PASS;

router.get('/admin/login', (req, res) => {
  if (req.session.isAdmin) return res.redirect('/admin/categories');
  res.render('admin/login');
});

router.post('/admin/login', (req, res) => {
  const { usuario, senha } = req.body;
  if (usuario === ADMIN_USER && bcrypt.compareSync(senha, ADMIN_PASS)) {
    req.session.isAdmin = true;
    res.redirect('/admin/categories');
  } else {
    res.render('admin/login', { erro: 'Usuário ou senha inválidos.' });
  }
});

router.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
