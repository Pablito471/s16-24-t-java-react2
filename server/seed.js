const bcrypt = require("bcryptjs");
const {
  sequelize,
  Address,
  PersonalInfo,
  Employee,
  User,
} = require("./src/models");

const seedAdmin = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established.");

    // Sync models
    await sequelize.sync({ alter: true });

    // Check if admin already exists
    const existingAdmin = await PersonalInfo.findOne({
      where: { email: "admin@sportify.com" },
    });

    if (existingAdmin) {
      console.log("⚠️  Admin user already exists. Skipping seed.");
      process.exit(0);
    }

    // Create address
    const address = await Address.create({
      country: "Argentina",
      city: "Buenos Aires",
      state: "CABA",
      postalCode: "1000",
      street: "Av. Corrientes",
      streetNumber: "1234",
    });

    // Create personal info
    const personalInfo = await PersonalInfo.create({
      firstName: "Admin",
      lastName: "Sportify",
      phoneNumber: "+54 11 1234-5678",
      email: "admin@sportify.com",
      dni: "12345678",
      birthDate: "1990-01-01",
      startDate: new Date(),
      addressId: address.id,
    });

    // Create employee
    const employee = await Employee.create({
      status: true,
      salary: 100000,
      staffType: "ADMIN",
      personalInfoId: personalInfo.id,
    });

    // Create user with hashed password
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const user = await User.create({
      password: hashedPassword,
      role: "ADMIN",
      employeeId: employee.id,
    });

    console.log("✅ Admin user created successfully!");
    console.log("📧 Email: admin@sportify.com");
    console.log("🔑 Password: admin123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
