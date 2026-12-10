const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'zarodogaindul'
});

module.exports = pool;

//Admin Admin
//User User