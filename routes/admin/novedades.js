var express = require('express');
var router = express.Router();

// ✅ Model real
var novedadesModel = require('../../models/novedades');

var util = require('util');
var cloudinary = require('cloudinary').v2;

var uploader = util.promisify(cloudinary.uploader.upload);
var destroy = util.promisify(cloudinary.uploader.destroy);

/* LISTAR + BUSCAR */
router.get('/', async function (req, res, next) {
  try {
    const q = (req.query.q || "").trim();

    let novedades;
    if (q === "") {
      novedades = await novedadesModel.getNovedades();
    } else {
      novedades = await novedadesModel.buscarNovedades(q);
    }

    // Preview imagen cloudinary (HTML) para el admin
    novedades = novedades.map((novedad) => {
      if (novedad.img_id) {
        const imagen = cloudinary.image(novedad.img_id, {
          width: 100,
          height: 100,
          crop: 'fill'
        });
        return { ...novedad, imagen };
      }
      return { ...novedad, imagen: '' };
    });

    res.render('admin/novedades', {
      layout: 'admin/layout',
      usuario: req.session.nombre,
      novedades,
      is_search: q !== "",
      q,
      debug: `q="${q}" | resultados=${novedades.length}`
    });

  } catch (error) {
    next(error);
  }
});

/* ELIMINAR */
router.get('/eliminar/:id', async function (req, res, next) {
  try {
    var id = req.params.id;

    var novedad = await novedadesModel.getNovedadById(id);

    if (novedad && novedad.img_id) {
      await destroy(novedad.img_id);
    }

    await novedadesModel.deleteNovedadesById(id);

    res.redirect('/admin/novedades');
  } catch (error) {
    next(error);
  }
});

/* FORM AGREGAR */
router.get('/agregar', (req, res) => {
  res.render('admin/agregar', {
    layout: 'admin/layout'
  });
});

/* GUARDAR AGREGAR */
router.post('/agregar', async (req, res, next) => {
  try {
    var img_id = '';

    if (req.files && Object.keys(req.files).length > 0) {
      const imagen = req.files.imagen;
      img_id = (await uploader(imagen.tempFilePath)).public_id;
    }

    if (req.body.titulo != "" && req.body.subtitulo != "" && req.body.cuerpo != "") {
      await novedadesModel.insertNovedad({
        ...req.body,
        img_id
      });

      res.redirect('/admin/novedades');
    } else {
      res.render('admin/agregar', {
        layout: 'admin/layout',
        error: true,
        message: 'Todos los campos son requeridos'
      });
    }
  } catch (error) {
    next(error);
  }
});

/* FORM MODIFICAR */
router.get('/modificar/:id', async (req, res, next) => {
  try {
    var id = req.params.id;
    var novedad = await novedadesModel.getNovedadById(id);

    res.render('admin/modificar', {
      layout: 'admin/layout',
      novedad
    });
  } catch (error) {
    next(error);
  }
});

/* GUARDAR MODIFICAR */
router.post('/modificar', async (req, res, next) => {
  try {
    let img_id = req.body.img_original;
    let borrar_img_vieja = false;

    if (req.body.img_delete === "1") {
      img_id = null;
      borrar_img_vieja = true;
    } else {
      if (req.files && Object.keys(req.files).length > 0) {
        const imagen = req.files.imagen;
        img_id = (await uploader(imagen.tempFilePath)).public_id;
        borrar_img_vieja = true;
      }
    }

    if (borrar_img_vieja && req.body.img_original) {
      await destroy(req.body.img_original);
    }

    const obj = {
      titulo: req.body.titulo,
      subtitulo: req.body.subtitulo,
      cuerpo: req.body.cuerpo,
      img_id
    };

    await novedadesModel.modificarNovedadById(obj, req.body.id);

    res.redirect('/admin/novedades');
  } catch (error) {
    next(error);
  }
});

module.exports = router;