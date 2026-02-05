"use strict";

module.exports = (sequelize, DataTypes) => {
  const Membership = sequelize.define(
    "Membership",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      startDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      endDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      membershipType: {
        type: DataTypes.ENUM("BASIC", "STANDARD", "PREMIUM", "VIP"),
        defaultValue: "BASIC",
      },
      customerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "customers",
          key: "id",
        },
      },
    },
    {
      tableName: "memberships",
      timestamps: true,
      hooks: {
        beforeCreate: (membership) => {
          if (!membership.startDate) {
            membership.startDate = new Date();
          }
          // Set end date to 1 month after start date
          const endDate = new Date(membership.startDate);
          endDate.setMonth(endDate.getMonth() + 1);
          membership.endDate = endDate;
        },
      },
    },
  );

  return Membership;
};
