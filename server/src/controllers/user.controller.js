const bcrypt = require("bcryptjs");
const { User, Employee, PersonalInfo } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const users = await User.findAll({
      include: [
        {
          model: Employee,
          as: "employee",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
      attributes: { exclude: ["password"] },
    });

    res.json(users);
  } catch (error) {
    console.error("Get all users error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      include: [
        {
          model: Employee,
          as: "employee",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json(user);
  } catch (error) {
    console.error("Get user by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { password, role } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Check authorization - only admin can change roles, users can only update their own password
    if (req.user.role !== "ADMIN" && req.user.id !== parseInt(id)) {
      return res.status(403).json({ message: "No autorizado" });
    }

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    if (role && req.user.role === "ADMIN") {
      user.role = role;
    }

    await user.save();

    res.json({ message: "Usuario actualizado exitosamente" });
  } catch (error) {
    console.error("Update user error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    await user.destroy();

    res.json({ message: "Usuario eliminado exitosamente" });
  } catch (error) {
    console.error("Delete user error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
