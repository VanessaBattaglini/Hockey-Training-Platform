"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class PlayerMetric extends sequelize_1.Model {
}
PlayerMetric.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    playerId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'players',
            key: 'id',
        },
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
    weight: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: true,
    },
    reps: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    sets: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    duration: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    notes: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    recordedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
}, {
    sequelize: database_1.default,
    tableName: 'player_metrics',
    timestamps: true,
});
exports.default = PlayerMetric;
