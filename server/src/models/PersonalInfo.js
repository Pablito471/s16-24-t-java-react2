"use strict";

module.exports = (sequelize, DataTypes) => {
  const PersonalInfo = sequelize.define(
    "PersonalInfo",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      dni: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      birthDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      startDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      addressId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "addresses",
          key: "id",
        },
      },
      imageId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "profile_images",
          key: "id",
        },
      },
    },
    {
      tableName: "personal_info",
      timestamps: true,
    },
  );

  return PersonalInfo;
};
