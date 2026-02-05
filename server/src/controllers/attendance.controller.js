const { Attendance, Customer, Complex, PersonalInfo } = require("../models");
const { Op } = require("sequelize");

exports.getAll = async (req, res) => {
  try {
    const { date, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (date) where.date = date;

    const { count, rows: attendances } = await Attendance.findAndCountAll({
      where,
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
        { model: Complex, as: "complex" },
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [
        ["date", "DESC"],
        ["time", "DESC"],
      ],
    });

    res.json({
      data: attendances,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all attendances error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const attendance = await Attendance.findByPk(id, {
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
        { model: Complex, as: "complex" },
      ],
    });

    if (!attendance) {
      return res.status(404).json({ message: "Asistencia no encontrada" });
    }

    res.json(attendance);
  } catch (error) {
    console.error("Get attendance by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;
    const { startDate, endDate } = req.query;

    const where = { customerId };
    if (startDate && endDate) {
      where.date = { [Op.between]: [startDate, endDate] };
    }

    const attendances = await Attendance.findAll({
      where,
      include: [{ model: Complex, as: "complex" }],
      order: [
        ["date", "DESC"],
        ["time", "DESC"],
      ],
    });

    res.json(attendances);
  } catch (error) {
    console.error("Get attendances by customer error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getByComplex = async (req, res) => {
  try {
    const { complexId } = req.params;
    const { date } = req.query;

    const where = { complexId };
    if (date) where.date = date;

    const attendances = await Attendance.findAll({
      where,
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
      order: [["time", "DESC"]],
    });

    res.json(attendances);
  } catch (error) {
    console.error("Get attendances by complex error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { customerId, complexId, date, time } = req.body;

    // Verify customer exists
    const customer = await Customer.findByPk(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    // Verify complex exists
    const complex = await Complex.findByPk(complexId);
    if (!complex) {
      return res.status(404).json({ message: "Complejo no encontrado" });
    }

    const attendance = await Attendance.create({
      customerId,
      complexId,
      date: date || new Date().toISOString().split("T")[0],
      time: time || new Date().toTimeString().split(" ")[0],
    });

    const createdAttendance = await Attendance.findByPk(attendance.id, {
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
        { model: Complex, as: "complex" },
      ],
    });

    res.status(201).json(createdAttendance);
  } catch (error) {
    console.error("Create attendance error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const attendance = await Attendance.findByPk(id);

    if (!attendance) {
      return res.status(404).json({ message: "Asistencia no encontrada" });
    }

    await attendance.destroy();

    res.json({ message: "Asistencia eliminada exitosamente" });
  } catch (error) {
    console.error("Delete attendance error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
