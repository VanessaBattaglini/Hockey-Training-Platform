"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class Routine extends sequelize_1.Model {
}
Routine.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        validate: { len: [3, 255] },
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    teamId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: 'teams', key: 'id' },
    },
    coachId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
    },
    workoutType: {
        type: sequelize_1.DataTypes.ENUM('circuit', 'class', 'individual'),
        allowNull: false,
        defaultValue: 'circuit',
    },
    difficulty: {
        type: sequelize_1.DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
        allowNull: false,
        defaultValue: 'beginner',
    },
    duration: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 5, max: 300 },
    },
    targetAudience: {
        type: sequelize_1.DataTypes.JSON,
        allowNull: false,
        defaultValue: [],
    },
    season: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isTemplate: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
    },
    isActive: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true,
    },
    usageCount: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
    },
    lastUsedAt: {
        type: sequelize_1.DataTypes.DATE,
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
    tableName: 'routines',
    timestamps: true,
});
exports.default = Routine;
