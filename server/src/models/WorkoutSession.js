"use strict";

module.exports = (sequelize, DataTypes) => {
  const WorkoutSession = sequelize.define(
    "WorkoutSession",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      startTime: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      endTime: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      activityName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      dayOfWeek: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
          max: 6,
        },
      },
      color: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      complexId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "complexes",
          key: "id",
        },
      },
    },
    {
      tableName: "workout_sessions",
      timestamps: true,
    },
  );

  return WorkoutSession;
};
