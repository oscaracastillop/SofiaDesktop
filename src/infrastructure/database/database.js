const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { app } = require('electron');

const dbPath = path.join(app.getPath('userData'), 'database.sqlite');

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL,
      active INTEGER DEFAULT 1
    )
  `);
});

module.exports = db;

const bcrypt = require('bcryptjs');

db.get(`SELECT COUNT(*) as count FROM users`, async (err, row) => {
  if (row.count === 0) {
    const hash = await bcrypt.hash("admin123", 10);
    db.run(`
      INSERT INTO users (name,email,password,role,active)
      VALUES ('Administrador','admin@sofia.com','${hash}','admin',1)
    `);
  }
});