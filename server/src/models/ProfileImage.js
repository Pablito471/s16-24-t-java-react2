"use strict";

module.exports = (sequelize, DataTypes) => {
  const ProfileImage = sequelize.define(
    "ProfileImage",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      filename: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      url: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      mimeType: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "profile_images",
      timestamps: true,
    },
  );

  return ProfileImage;
};
