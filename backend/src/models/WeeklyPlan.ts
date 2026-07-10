import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IWeeklyPlan } from '../types';

interface WeeklyPlanAttributes extends IWeeklyPlan {
  id: string;
}

interface WeeklyPlanCreationAttributes extends Optional<WeeklyPlanAttributes, 'id' | 'createdAt' | 'updatedAt' | 'description'> {}

class WeeklyPlan extends Model<WeeklyPlanAttributes, WeeklyPlanCreationAttributes> implements WeeklyPlanAttributes {
  public id!: string;
  public teamId!: string;
  public weekNumber!: number;
  public startDate!: Date;
  public endDate!: Date;
  public description?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

WeeklyPlan.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    teamId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'teams',
        key: 'id',
      },
    },
    weekNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'weekly_plans',
    timestamps: true,
  }
);

export default WeeklyPlan;
