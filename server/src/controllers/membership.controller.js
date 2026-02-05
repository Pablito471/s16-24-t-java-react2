const { Membership, Customer, PersonalInfo } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { membershipType, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (membershipType) where.membershipType = membershipType;

    const { count, rows: memberships } = await Membership.findAndCountAll({
      where,
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      data: memberships,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all memberships error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const membership = await Membership.findByPk(id, {
      include: [
        {
          model: Customer,
          as: "customer",
          include: [{ model: PersonalInfo, as: "personalInfo" }],
        },
      ],
    });

    if (!membership) {
      return res.status(404).json({ message: "Membresía no encontrada" });
    }

    res.json(membership);
  } catch (error) {
    console.error("Get membership by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;

    const memberships = await Membership.findAll({
      where: { customerId },
      order: [["startDate", "DESC"]],
    });

    res.json(memberships);
  } catch (error) {
    console.error("Get memberships by customer error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { customerId, membershipType } = req.body;

    // Verify customer exists
    const customer = await Customer.findByPk(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    const membership = await Membership.create({
      customerId,
      membershipType,
    });

    res.status(201).json(membership);
  } catch (error) {
    console.error("Create membership error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { membershipType, startDate, endDate } = req.body;

    const membership = await Membership.findByPk(id);

    if (!membership) {
      return res.status(404).json({ message: "Membresía no encontrada" });
    }

    if (membershipType) membership.membershipType = membershipType;
    if (startDate) membership.startDate = startDate;
    if (endDate) membership.endDate = endDate;

    await membership.save();

    res.json(membership);
  } catch (error) {
    console.error("Update membership error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const membership = await Membership.findByPk(id);

    if (!membership) {
      return res.status(404).json({ message: "Membresía no encontrada" });
    }

    await membership.destroy();

    res.json({ message: "Membresía eliminada exitosamente" });
  } catch (error) {
    console.error("Delete membership error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
