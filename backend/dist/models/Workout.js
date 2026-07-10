"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class Workout extends sequelize_1.Model {
}
Workout.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    weeklyPlanId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'weekly_plans',
            key: 'id',
        },
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    dayOfWeek: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 0,
            max: 6,
        },
    },
    startTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false,
    },
    endTime: {
        type: sequelize_1.DataTypes.TIME,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    workoutType: {
        type: sequelize_1.DataTypes.ENUM('circuit', 'class', 'individual'),
        defaultValue: 'class',
        allowNull: false,
    },
    routineId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'routines',
            key: 'id',
        },
    },
}, {
    sequelize: database_1.default,
    tableName: 'workouts',
    timestamps: true,
});
exports.default = Workout;
