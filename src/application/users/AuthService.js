const bcrypt = require('bcryptjs');

class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async login(email, password) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new Error("Usuario no encontrado");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Contraseña incorrecta");

    if (!user.active) throw new Error("Usuario desactivado");

    return user;
  }
}

module.exports = AuthService;