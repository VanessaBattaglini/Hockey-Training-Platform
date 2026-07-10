"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class RoutineExercise extends sequelize_1.Model {
}
RoutineExercise.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    routineId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: 'routines', key: 'id' },
    },
    exerciseId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: 'exercises', key: 'id' },
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 },
    },
    sets: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, max: 10 },
    },
    reps: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        validate: { min: 1, max: 100 },
    },
    weightKg: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: true,
    },
    durationSeconds: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    restSeconds: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 60,
    },
    notes: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    createdAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
}, {
    sequelize: database_1.default,
    tableName: 'routine_exercises',
    timestamps: true,
});
exports.default = RoutineExercise;
