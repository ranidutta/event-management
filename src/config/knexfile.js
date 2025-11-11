require('dotenv').config();
const knex = require("knex");

const db = knex({
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "event@2025",
    database: process.env.DB_NAME || "event_mgmt",
  },
  pool: { min: 2, max: 10 },
});

module.exports = db;