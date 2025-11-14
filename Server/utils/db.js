const mysql = require('mysql2');


const pool = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Your MySQL username
    password: 'manager', // Your MySQL password
    database: 'assignment' // Name of your database
});
module.exports = pool;
