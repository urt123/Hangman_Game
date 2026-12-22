// .env file theke setting load kore
require('dotenv').config({ quiet: true });
const mysql = require('mysql2/promise');

// Pool: koyekta connection ready rakhe
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  // Shudhu local MySQL-er jonno
  allowPublicKeyRetrieval: true,
});

module.exports = pool;