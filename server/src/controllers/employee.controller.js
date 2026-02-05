const { Employee, PersonalInfo, Address, ProfileImage } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { status, staffType, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status !== undefined) where.status = status === "true";
    if (staffType) where.staffType = staffType;

    const { count, rows: employees } = await Employee.findAndCountAll({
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
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      data: employees,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get all employees error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [
            { model: Address, as: "address" },
            { model: ProfileImage, as: "image" },
          ],
        },
      ],
    });

    if (!employee) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    res.json(employee);
  } catch (error) {
    console.error("Get employee by id error:", error);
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
      salary,
      staffType,
      address,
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

    // Create employee
    const employee = await Employee.create({
      status: true,
      salary,
      staffType,
      personalInfoId: personalInfo.id,
    });

    const createdEmployee = await Employee.findByPk(employee.id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
      ],
    });

    res.status(201).json(createdEmployee);
  } catch (error) {
    console.error("Create employee error:", error);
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
      salary,
      staffType,
      status,
      address,
    } = req.body;

    const employee = await Employee.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
      ],
    });

    if (!employee) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    // Update employee fields
    if (salary !== undefined) employee.salary = salary;
    if (staffType) employee.staffType = staffType;
    if (status !== undefined) employee.status = status;
    await employee.save();

    // Update personal info
    const personalInfo = employee.personalInfo;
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

    const updatedEmployee = await Employee.findByPk(id, {
      include: [
        {
          model: PersonalInfo,
          as: "personalInfo",
          include: [{ model: Address, as: "address" }],
        },
      ],
    });

    res.json(updatedEmployee);
  } catch (error) {
    console.error("Update employee error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id);

    if (!employee) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    // Soft delete - set status to false
    employee.status = false;
    await employee.save();

    res.json({ message: "Empleado desactivado exitosamente" });
  } catch (error) {
    console.error("Delete employee error:", error);
    res
      .status(500)
      .json({ message: "Error en el servidor", error: error.message });
  }
};
