var pool = require('./bd');

// LISTAR
async function getNovedades() {
  var query = 'select * from novedades';
  var rows = await pool.query(query);
  return rows;
}

// ELIMINAR
async function deleteNovedadesById(id) {
  var query = 'delete from novedades where id = ?';
  var rows = await pool.query(query, [id]);
  return rows;
}

// INSERTAR
async function insertNovedad(obj) {
  try {
    var query = 'insert into novedades set ?';
    var rows = await pool.query(query, [obj]);
    return rows;
  } catch (error) {
    throw error;
  }
}

// TRAER 1 NOVEDAD (PARA MODIFICAR)
async function getNovedadById(id) {
  var query = 'select * from novedades where id = ?';
  var rows = await pool.query(query, [id]);
  return rows[0];
}

// MODIFICAR (UPDATE)
async function modificarNovedadById(obj, id) {
  try {
    var query = 'update novedades set ? where id = ?';
    var rows = await pool.query(query, [obj, id]);
    return rows;
  } catch (error) {
    throw error;
  }
}

//Buscar//
async function buscarNovedades(busqueda) {
  var query = "select * from novedades where titulo like ? OR subtitulo like ? OR cuerpo like ?";
  var rows = await pool.query(query, [
    "%" + busqueda + "%",
    "%" + busqueda + "%",
    "%" + busqueda + "%"
  ]);
  return rows;
}

module.exports = {
  getNovedades,deleteNovedadesById,insertNovedad,getNovedadById,modificarNovedadById,buscarNovedades
};