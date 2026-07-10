import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface RoutineExerciseAttributes {
  id: string;
  routineId: string;
  exerciseId: string;
  order: number;
  sets: number;
  reps?: number;
  weightKg?: number;
  durationSeconds?: number;
  restSeconds: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface RoutineExerciseCreationAttributes extends Optional<RoutineExerciseAttributes, 'id' | 'createdAt' | 'updatedAt' | 'reps' | 'weightKg' | 'durationSeconds' | 'notes'> {}

class RoutineExercise extends Model<RoutineExerciseAttributes, RoutineExerciseCreationAttributes> implements RoutineExerciseAttributes {
  public id!: string;
  public routineId!: string;
  public exerciseId!: string;
  public order!: number;
  public sets!: number;
  public reps?: number;
  public weightKg?: number;
  public durationSeconds?: number;
  public restSeconds!: number;
  public notes?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

RoutineExercise.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    routineId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'routines', key: 'id' },
    },
    exerciseId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'exercises', key: 'id' },
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    sets: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 10 },
    },
    reps: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 1, max: 100 },
    },
    weightKg: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    durationSeconds: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    restSeconds: {
      type: DataTypes.INTEGER,
      defaultValue: 60,
    },
    notes: {
      type: DataTypes.STRING,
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
    tableName: 'routine_exercises',
    timestamps: true,
  }
);

export default RoutineExercise;
