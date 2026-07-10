import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IWorkoutExercise } from '../types';

interface WorkoutExerciseAttributes extends IWorkoutExercise {
  id: string;
}

interface WorkoutExerciseCreationAttributes extends Optional<WorkoutExerciseAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class WorkoutExercise extends Model<WorkoutExerciseAttributes, WorkoutExerciseCreationAttributes> implements WorkoutExerciseAttributes {
  public id!: string;
  public workoutId!: string;
  public exerciseId!: string;
  public order!: number;
  public sets!: number;
  public reps!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

WorkoutExercise.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    workoutId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'workouts',
        key: 'id',
      },
    },
    exerciseId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'exercises',
        key: 'id',
      },
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    sets: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    reps: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'workout_exercises',
    timestamps: true,
  }
);

export default WorkoutExercise;
