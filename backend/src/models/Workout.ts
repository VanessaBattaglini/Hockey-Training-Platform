import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IWorkout } from '../types';

interface WorkoutAttributes extends IWorkout {
  id: string;
  routineId?: string;
}

interface WorkoutCreationAttributes extends Optional<WorkoutAttributes, 'id' | 'createdAt' | 'updatedAt' | 'description'> {}

class Workout extends Model<WorkoutAttributes, WorkoutCreationAttributes> implements WorkoutAttributes {
  public id!: string;
  public weeklyPlanId!: string;
  public name!: string;
  public dayOfWeek!: number;
  public startTime!: string;
  public endTime!: string;
  public description?: string;
  public workoutType!: 'circuit' | 'class' | 'individual';
  public routineId?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Workout.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    weeklyPlanId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'weekly_plans',
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dayOfWeek: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
        max: 6,
      },
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    workoutType: {
      type: DataTypes.ENUM('circuit', 'class', 'individual'),
      defaultValue: 'class',
      allowNull: false,
    },
    routineId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'routines',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'workouts',
    timestamps: true,
  }
);

export default Workout;
