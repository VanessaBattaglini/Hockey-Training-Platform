import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IGoal } from '../types';

interface GoalAttributes extends IGoal {
  id: string;
}

interface GoalCreationAttributes extends Optional<GoalAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class Goal extends Model<GoalAttributes, GoalCreationAttributes> implements GoalAttributes {
  public id!: string;
  public playerId!: string;
  public name!: string;
  public targetValue!: number;
  public currentValue!: number;
  public unit!: string;
  public dueDate!: Date;
  public status!: 'active' | 'completed' | 'failed';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Goal.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    targetValue: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    currentValue: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    unit: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('active', 'completed', 'failed'),
      defaultValue: 'active',
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'goals',
    timestamps: true,
  }
);

export default Goal;
