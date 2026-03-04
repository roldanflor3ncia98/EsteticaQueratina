var pool = require('./bd');
var md5 = require('md5');

async function getUserByUsernameAndPassword(user, password) {
  try {
    const u = (user || '').trim();
    const p = (password || '').trim();

    var query = `
      SELECT *
      FROM usuarios
      WHERE TRIM(LOWER(usuario)) = TRIM(LOWER(?))
        AND TRIM(password) = ?
      LIMIT 1
    `;

    var rows = await pool.query(query, [u, md5(p)]);
    return rows[0];
  } catch (error) {
    console.log(error);
  }
}

module.exports = { getUserByUsernameAndPassword }
