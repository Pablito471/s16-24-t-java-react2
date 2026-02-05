"use strict";

module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define(
    "Employee",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      salary: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
      },
      staffType: {
        type: DataTypes.ENUM(
          "TRAINER",
          "RECEPTIONIST",
          "MANAGER",
          "ADMIN",
          "MAINTENANCE",
        ),
        allowNull: true,
      },
      personalInfoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "personal_info",
          key: "id",
        },
      },
    },
    {
      tableName: "employees",
      timestamps: true,
    },
  );

  return Employee;
};
