class User {
  constructor(id, name, email, password, role, active = 1) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.active = active;
  }
}

module.exports = User;