const db = require('../database/database');
const bcrypt = require('bcryptjs');

class SqliteUserRepository {

  async create(user) {
    const hash = await bcrypt.hash(user.password, 10);

    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO users (name,email,password,role,active)
         VALUES (?,?,?,?,1)`,
        [user.name, user.email, hash, user.role],
        function (err) {
          if (err) reject(err);
          resolve(this.lastID);
        }
      );
    });
  }

  findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM users WHERE email=?`, [email], (err, row) => {
        if (err) reject(err);
        resolve(row);
      });
    });
  }

  findAll() {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM users`, [], (err, rows) => {
        if (err) reject(err);
        resolve(rows);
      });
    });
  }

  update(user) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users SET name=?, email=?, role=?, active=? WHERE id=?`,
        [user.name, user.email, user.role, user.active, user.id],
        function (err) {
          if (err) reject(err);
          resolve();
        }
      );
    });
  }

  delete(id) {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM users WHERE id=?`, [id], function (err) {
        if (err) reject(err);
        resolve();
      });
    });
  }
}

module.exports = SqliteUserRepository;