var express = require('express');
var router = express.Router();
var usuariosModel = require('../../models/usuariosModel');

// GET homw page// 
router.get('/', function (req, res, next) {
  res.render('admin/login', {
    layout: 'admin/layout'
  });
});

//para destruir variables de session//\
router.get('/logout', function (req, res, next) {
  req.session.destroy(); //id y usuario
  res.render('admin/login', {

  });
})



router.post('/', async (req, res, next) => {
  try {

    var usuario = (req.body.usuario || '').trim();
    var password = (req.body.password || '').trim();

      console.log(req.body)

    var data = await usuariosModel.getUserByUsernameAndPassword(usuario, password);

    console.log(data);

    if (data != undefined) {
req.session.id_usuario = data.id;
req.session.nombre = data.usuario;

      res.redirect('/admin/novedades');
    } else {
      res.render('admin/login', {
        layout: 'admin/layout',
        error: true
      });
    } //cierra else

  } catch (error) {
    console.log(error)
  }
});// cierra post

module.exports = router;
