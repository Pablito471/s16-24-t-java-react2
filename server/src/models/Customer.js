"use strict";

module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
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
      sports: {
        type: DataTypes.STRING,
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
      tableName: "customers",
      timestamps: true,
    },
  );

  return Customer;
};
