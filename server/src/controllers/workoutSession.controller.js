const { WorkoutSession, Complex } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { dayOfWeek, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (dayOfWeek !== undefined) where.dayOfWeek = parseInt(dayOfWeek);

    const { count, rows: sessions } = await WorkoutSession.findAndCountAll({
      where,
      include: [{ model: Complex, as: "complex" }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [
        ["dayOfWeek", "ASC"],
        ["startTime", "ASC"],
      ],
    });

    res.json({
      data: sessions,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all workout sessions error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await WorkoutSession.findByPk(id, {
      include: [{ model: Complex, as: "complex" }],
    });

    if (!session) {
      return res
        .status(404)
        .json({ message: "Sesión de entrenamiento no encontrada" });
    }

    res.json(session);
  } catch (error) {
    console.error("Get workout session by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getByComplex = async (req, res) => {
  try {
    const { complexId } = req.params;
    const { dayOfWeek } = req.query;

    const where = { complexId };
    if (dayOfWeek !== undefined) where.dayOfWeek = parseInt(dayOfWeek);

    const sessions = await WorkoutSession.findAll({
      where,
      order: [
        ["dayOfWeek", "ASC"],
        ["startTime", "ASC"],
      ],
    });

    res.json(sessions);
  } catch (error) {
    console.error("Get workout sessions by complex error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { complexId, activityName, startTime, endTime, dayOfWeek, color } =
      req.body;

    // Verify complex exists
    const complex = await Complex.findByPk(complexId);
    if (!complex) {
      return res.status(404).json({ message: "Complejo no encontrado" });
    }

    const session = await WorkoutSession.create({
      complexId,
      activityName,
      startTime,
      endTime,
      dayOfWeek,
      color,
    });

    const createdSession = await WorkoutSession.findByPk(session.id, {
      include: [{ model: Complex, as: "complex" }],
    });

    res.status(201).json(createdSession);
  } catch (error) {
    console.error("Create workout session error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { activityName, startTime, endTime, dayOfWeek, color } = req.body;

    const session = await WorkoutSession.findByPk(id);

    if (!session) {
      return res
        .status(404)
        .json({ message: "Sesión de entrenamiento no encontrada" });
    }

    if (activityName) session.activityName = activityName;
    if (startTime) session.startTime = startTime;
    if (endTime) session.endTime = endTime;
    if (dayOfWeek !== undefined) session.dayOfWeek = dayOfWeek;
    if (color) session.color = color;

    await session.save();

    const updatedSession = await WorkoutSession.findByPk(id, {
      include: [{ model: Complex, as: "complex" }],
    });

    res.json(updatedSession);
  } catch (error) {
    console.error("Update workout session error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await WorkoutSession.findByPk(id);

    if (!session) {
      return res
        .status(404)
        .json({ message: "Sesión de entrenamiento no encontrada" });
    }

    await session.destroy();

    res.json({ message: "Sesión de entrenamiento eliminada exitosamente" });
  } catch (error) {
    console.error("Delete workout session error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
