"use strict";

module.exports = (sequelize, DataTypes) => {
  const Complex = sequelize.define(
    "Complex",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      apertureDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      cuit: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      addressId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "addresses",
          key: "id",
        },
      },
    },
    {
      tableName: "complexes",
      timestamps: true,
    },
  );

  return Complex;
};
