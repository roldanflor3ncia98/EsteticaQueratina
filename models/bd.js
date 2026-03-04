const mysql = require('mysql');
const util = require('util');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'estetica',  
  port: 3306
});

pool.query = util.promisify(pool.query);

module.exports = pool;
