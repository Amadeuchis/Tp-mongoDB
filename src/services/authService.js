const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Registrar usuario
async function registerUser(data) {
  const { nombre, email, password } = data;

  // Verificar si el usuario ya existe
  const userExist = await User.findOne({ email });
  if (userExist) {
    throw new Error("El usuario ya está registrado");
  }

  // Hashear contraseña
  const hashedPassword = await bcrypt.hash(password, 10);

  // Crear nuevo usuario
  const newUser = await User.create({
    nombre,
    email,
    password: hashedPassword,
  });

  return newUser;
}

// Login
async function loginUser(email, password) {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Credenciales inválidas");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Credenciales inválidas");
  }

  // Crear token JWT
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { user, token };
}

module.exports = {
  registerUser,
  loginUser,
};