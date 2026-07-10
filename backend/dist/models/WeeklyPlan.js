"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class WeeklyPlan extends sequelize_1.Model {
}
WeeklyPlan.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    teamId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'teams',
            key: 'id',
        },
    },
    weekNumber: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    startDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    endDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
}, {
    sequelize: database_1.default,
    tableName: 'weekly_plans',
    timestamps: true,
});
exports.default = WeeklyPlan;
