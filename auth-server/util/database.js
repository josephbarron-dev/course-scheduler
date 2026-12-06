const mysql = require('mysql2/promise')
require('dotenv').config()

// Same pool setup as server/util/database.js
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    // Keep idle connections alive so the remote class server doesn't drop them
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    idleTimeout: 60000,
})

module.exports = pool
