const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Employee, PersonalInfo, Address } = require("../models");

const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",
  });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email through PersonalInfo -> Employee -> User
    const personalInfo = await PersonalInfo.findOne({ where: { email } });

    if (!personalInfo) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const employee = await Employee.findOne({
      where: { personalInfoId: personalInfo.id },
      include: [{ model: PersonalInfo, as: "personalInfo" }],
    });

    if (!employee) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const user = await User.findOne({
      where: { employeeId: employee.id },
      include: [
        {
          model: Employee,
          as: "employee",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
    });

    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = generateToken(user);

    res.json({
      message: "Login exitoso",
      token,
      user: {
        id: user.id,
        role: user.role,
        email: personalInfo.email,
        firstName: personalInfo.firstName,
        lastName: personalInfo.lastName,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const {
      email,
      password,
      firstName,
      lastName,
      dni,
      phoneNumber,
      role = "USER",
      staffType = "RECEPTIONIST",
      address,
    } = req.body;

    // Check if email already exists
    const existingEmail = await PersonalInfo.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ message: "El email ya está registrado" });
    }

    // Check if DNI already exists
    const existingDni = await PersonalInfo.findOne({ where: { dni } });
    if (existingDni) {
      return res.status(400).json({ message: "El DNI ya está registrado" });
    }

    // Create address if provided
    let addressRecord = null;
    if (address) {
      addressRecord = await Address.create(address);
    }

    // Create personal info
    const personalInfo = await PersonalInfo.create({
      firstName,
      lastName,
      email,
      dni,
      phoneNumber,
      startDate: new Date(),
      addressId: addressRecord?.id,
    });

    // Create employee
    const employee = await Employee.create({
      status: true,
      staffType,
      personalInfoId: personalInfo.id,
    });

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      password: hashedPassword,
      role,
      employeeId: employee.id,
    });

    const token = generateToken(user);

    res.status(201).json({
      message: "Usuario registrado exitosamente",
      token,
      user: {
        id: user.id,
        role: user.role,
        email: personalInfo.email,
        firstName: personalInfo.firstName,
        lastName: personalInfo.lastName,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const personalInfo = await PersonalInfo.findOne({ where: { email } });

    if (!personalInfo) {
      // Don't reveal if email exists
      return res.json({
        message:
          "Si el email existe, recibirás instrucciones para restablecer tu contraseña",
      });
    }

    // TODO: Implement email sending logic
    // For now, just return success message

    res.json({
      message:
        "Si el email existe, recibirás instrucciones para restablecer tu contraseña",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    // TODO: Implement token verification and password reset
    // For now, return not implemented

    res.status(501).json({ message: "Funcionalidad no implementada aún" });
  } catch (error) {
    console.error("Reset password error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
