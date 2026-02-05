const {
  Customer,
  PersonalInfo,
  Address,
  ProfileImage,
  Membership,
} = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status !== undefined) where.status = status === "true";

    const { count, rows: customers } = await Customer.findAndCountAll({
      where,
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [
            { model: Address, as: "address" },
            { model: ProfileImage, as: "image" },
          ],
        },
        { model: Membership, as: "memberships" },
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      data: customers,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all customers error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [
            { model: Address, as: "address" },
            { model: ProfileImage, as: "image" },
          ],
        },
        { model: Membership, as: "memberships" },
      ],
    });

    if (!customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    res.json(customer);
  } catch (error) {
    console.error("Get customer by id error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      dni,
      phoneNumber,
      birthDate,
      sports,
      address,
      membershipType,
    } = req.body;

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
      birthDate,
      startDate: new Date(),
      addressId: addressRecord?.id,
    });

    // Create customer
    const customer = await Customer.create({
      status: true,
      sports,
      personalInfoId: personalInfo.id,
    });

    // Create initial membership if type provided
    if (membershipType) {
      await Membership.create({
        membershipType,
        customerId: customer.id,
      });
    }

    const createdCustomer = await Customer.findByPk(customer.id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
        { model: Membership, as: "memberships" },
      ],
    });

    res.status(201).json(createdCustomer);
  } catch (error) {
    console.error("Create customer error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      birthDate,
      sports,
      status,
      address,
    } = req.body;

    const customer = await Customer.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
      ],
    });

    if (!customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    // Update customer fields
    if (sports !== undefined) customer.sports = sports;
    if (status !== undefined) customer.status = status;
    await customer.save();

    // Update personal info
    const personalInfo = customer.personalInfo;
    if (firstName) personalInfo.firstName = firstName;
    if (lastName) personalInfo.lastName = lastName;
    if (email) personalInfo.email = email;
    if (phoneNumber) personalInfo.phoneNumber = phoneNumber;
    if (birthDate) personalInfo.birthDate = birthDate;
    await personalInfo.save();

    // Update address
    if (address && personalInfo.address) {
      await personalInfo.address.update(address);
    } else if (address) {
      const newAddress = await Address.create(address);
      personalInfo.addressId = newAddress.id;
      await personalInfo.save();
    }

    const updatedCustomer = await Customer.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
        { model: Membership, as: "memberships" },
      ],
    });

    res.json(updatedCustomer);
  } catch (error) {
    console.error("Update customer error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    // Soft delete - set status to false
    customer.status = false;
    await customer.save();

    res.json({ message: "Cliente desactivado exitosamente" });
  } catch (error) {
    console.error("Delete customer error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
