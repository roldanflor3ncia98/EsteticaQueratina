var express = require('express');
var router = express.Router();
var nodemailer = require('nodemailer');
var novedadesModel = require('../models/novedadesModel');
var cloudinary = require('cloudinary').v2;

// GET /
router.get('/', async function (req, res, next) {
  try {
    var novedades = await novedadesModel.getNovedades();
    novedades = novedades.slice(0, 5);

    novedades = novedades.map(novedad => {
      if (novedad.img_id) {
        const imagen = cloudinary.url(novedad.img_id, {
          width: 460,
          height: 300,
          crop: 'fill'
        });
        return { ...novedad, imagen };
      } else {
        // OJO: en el navegador NO va /public/... sino desde la carpeta public
        return { ...novedad, imagen: '/images/nodisponible.png' };
      }
    });

    res.render('index', { novedades: novedades });
  } catch (error) {
    next(error);
  }
});

// POST /
router.post('/', async function (req, res, next) {
  try {
    var nombre = req.body.nombre;
    var email = req.body.email;
    var tel = req.body.tel;
    var mensaje = req.body.mensaje;

    var obj = {
      to: 'roldanflorencia98@gmail.com',
      subject: 'CONTACTO WEB',
      html:
        nombre +
        ' se contacto a través de la web y quiere más informacion a este correo : ' +
        email +
        '<br> Además, hizo este comentario : ' +
        mensaje +
        '<br> Su tel es : ' +
        tel
    };

    var transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transport.sendMail(obj);

    res.render('index', {
      novedades: [],
      message: 'Mensaje enviado correctamente'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;