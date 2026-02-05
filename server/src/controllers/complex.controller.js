const { Complex, Address, WorkoutSession, Attendance } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: complexes } = await Complex.findAndCountAll({
      include: [{ model: Address, as: "address" }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      data: complexes,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all complexes error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const complex = await Complex.findByPk(id, {
      include: [
        { model: Address, as: "address" },
        { model: WorkoutSession, as: "workoutSessions" },
      ],
    });

    if (!complex) {
      return res.status(404).json({ message: "Complejo no encontrado" });
    }

    res.json(complex);
  } catch (error) {
    console.error("Get complex by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { title, apertureDate, phoneNumber, cuit, address } = req.body;

    // Check if CUIT already exists
    if (cuit) {
      const existingCuit = await Complex.findOne({ where: { cuit } });
      if (existingCuit) {
        return res.status(400).json({ message: "El CUIT ya está registrado" });
      }
    }

    // Create address if provided
    let addressRecord = null;
    if (address) {
      addressRecord = await Address.create(address);
    }

    // Create complex
    const complex = await Complex.create({
      title,
      apertureDate,
      phoneNumber,
      cuit,
      addressId: addressRecord?.id,
    });

    const createdComplex = await Complex.findByPk(complex.id, {
      include: [{ model: Address, as: "address" }],
    });

    res.status(201).json(createdComplex);
  } catch (error) {
    console.error("Create complex error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, apertureDate, phoneNumber, cuit, address } = req.body;

    const complex = await Complex.findByPk(id, {
      include: [{ model: Address, as: "address" }],
    });

    if (!complex) {
      return res.status(404).json({ message: "Complejo no encontrado" });
    }

    // Check CUIT uniqueness if changing
    if (cuit && cuit !== complex.cuit) {
      const existingCuit = await Complex.findOne({ where: { cuit } });
      if (existingCuit) {
        return res.status(400).json({ message: "El CUIT ya está registrado" });
      }
    }

    // Update complex fields
    if (title) complex.title = title;
    if (apertureDate) complex.apertureDate = apertureDate;
    if (phoneNumber) complex.phoneNumber = phoneNumber;
    if (cuit) complex.cuit = cuit;
    await complex.save();

    // Update address
    if (address && complex.address) {
      await complex.address.update(address);
    } else if (address) {
      const newAddress = await Address.create(address);
      complex.addressId = newAddress.id;
      await complex.save();
    }

    const updatedComplex = await Complex.findByPk(id, {
      include: [{ model: Address, as: "address" }],
    });

    res.json(updatedComplex);
  } catch (error) {
    console.error("Update complex error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const complex = await Complex.findByPk(id);

    if (!complex) {
      return res.status(404).json({ message: "Complejo no encontrado" });
    }

    await complex.destroy();

    res.json({ message: "Complejo eliminado exitosamente" });
  } catch (error) {
    console.error("Delete complex error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
