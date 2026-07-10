"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class WorkoutExercise extends sequelize_1.Model {
}
WorkoutExercise.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    workoutId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'workouts',
            key: 'id',
        },
    },
    exerciseId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'exercises',
            key: 'id',
        },
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    sets: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    reps: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize: database_1.default,
    tableName: 'workout_exercises',
    timestamps: true,
});
exports.default = WorkoutExercise;
