"use strict";

const { Sequelize, DataTypes } = require("sequelize");
const config = require("../config/database");

const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  },
);

// Import models
const Address = require("./Address")(sequelize, DataTypes);
const ProfileImage = require("./ProfileImage")(sequelize, DataTypes);
const PersonalInfo = require("./PersonalInfo")(sequelize, DataTypes);
const Employee = require("./Employee")(sequelize, DataTypes);
const User = require("./User")(sequelize, DataTypes);
const Customer = require("./Customer")(sequelize, DataTypes);
const Complex = require("./Complex")(sequelize, DataTypes);
const Membership = require("./Membership")(sequelize, DataTypes);
const Attendance = require("./Attendance")(sequelize, DataTypes);
const WorkoutSession = require("./WorkoutSession")(sequelize, DataTypes);

// Define associations

// Address - PersonalInfo (One-to-One)
Address.hasOne(PersonalInfo, { foreignKey: "addressId", as: "personalInfo" });
PersonalInfo.belongsTo(Address, { foreignKey: "addressId", as: "address" });

// Address - Complex (One-to-One)
Address.hasOne(Complex, { foreignKey: "addressId", as: "complex" });
Complex.belongsTo(Address, { foreignKey: "addressId", as: "address" });

// ProfileImage - PersonalInfo (One-to-One)
ProfileImage.hasOne(PersonalInfo, {
  foreignKey: "imageId",
  as: "personalInfo",
});
PersonalInfo.belongsTo(ProfileImage, { foreignKey: "imageId", as: "image" });

// PersonalInfo - Employee (One-to-One)
PersonalInfo.hasOne(Employee, { foreignKey: "personalInfoId", as: "employee" });
Employee.belongsTo(PersonalInfo, {
  foreignKey: "personalInfoId",
  as: "personalInfo",
});

// PersonalInfo - Customer (One-to-One)
PersonalInfo.hasOne(Customer, { foreignKey: "personalInfoId", as: "customer" });
Customer.belongsTo(PersonalInfo, {
  foreignKey: "personalInfoId",
  as: "personalInfo",
});

// Employee - User (One-to-One)
Employee.hasOne(User, { foreignKey: "employeeId", as: "user" });
User.belongsTo(Employee, { foreignKey: "employeeId", as: "employee" });

// Customer - Membership (One-to-Many)
Customer.hasMany(Membership, { foreignKey: "customerId", as: "memberships" });
Membership.belongsTo(Customer, { foreignKey: "customerId", as: "customer" });

// Customer - Attendance (One-to-Many)
Customer.hasMany(Attendance, { foreignKey: "customerId", as: "attendances" });
Attendance.belongsTo(Customer, { foreignKey: "customerId", as: "customer" });

// Complex - Attendance (One-to-Many)
Complex.hasMany(Attendance, { foreignKey: "complexId", as: "attendances" });
Attendance.belongsTo(Complex, { foreignKey: "complexId", as: "complex" });

// Complex - WorkoutSession (One-to-Many)
Complex.hasMany(WorkoutSession, {
  foreignKey: "complexId",
  as: "workoutSessions",
});
WorkoutSession.belongsTo(Complex, { foreignKey: "complexId", as: "complex" });

module.exports = {
  sequelize,
  Sequelize,
  Address,
  ProfileImage,
  PersonalInfo,
  Employee,
  User,
  Customer,
  Complex,
  Membership,
  Attendance,
  WorkoutSession,
};
