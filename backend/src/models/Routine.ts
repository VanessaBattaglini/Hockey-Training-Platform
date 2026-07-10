import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface RoutineAttributes {
  id: string;
  name: string;
  description?: string;
  teamId: string;
  coachId: string;
  workoutType: 'circuit' | 'class' | 'individual';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  targetAudience: string[];
  season?: string;
  isTemplate: boolean;
  isActive: boolean;
  usageCount: number;
  lastUsedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface RoutineCreationAttributes extends Optional<RoutineAttributes, 'id' | 'createdAt' | 'updatedAt' | 'description' | 'season' | 'lastUsedAt' | 'usageCount' | 'isTemplate' | 'isActive'> {}

class Routine extends Model<RoutineAttributes, RoutineCreationAttributes> implements RoutineAttributes {
  public id!: string;
  public name!: string;
  public description?: string;
  public teamId!: string;
  public coachId!: string;
  public workoutType!: 'circuit' | 'class' | 'individual';
  public difficulty!: 'beginner' | 'intermediate' | 'advanced';
  public duration!: number;
  public targetAudience!: string[];
  public season?: string;
  public isTemplate!: boolean;
  public isActive!: boolean;
  public usageCount!: number;
  public lastUsedAt?: Date;
  public exercises?: any[];
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Routine.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [3, 255] },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    teamId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'teams', key: 'id' },
    },
    coachId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    workoutType: {
      type: DataTypes.ENUM('circuit', 'class', 'individual'),
      allowNull: false,
      defaultValue: 'circuit',
    },
    difficulty: {
      type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
      allowNull: false,
      defaultValue: 'beginner',
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 5, max: 300 },
    },
    targetAudience: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    season: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isTemplate: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    usageCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    lastUsedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'routines',
    timestamps: true,
  }
);

export default Routine;
