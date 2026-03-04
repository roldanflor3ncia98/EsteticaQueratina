const mysql = require('mysql');
const util = require('util');

let pool;

if (process.env.JAWSDB_URL) {
  
  pool = mysql.createPool(process.env.JAWSDB_URL);
} else {
 
  pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'estetica',
    port: 3306
  });
}

pool.query = util.promisify(pool.query);

module.exports = pool;