import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IExercise } from '../types';

interface ExerciseAttributes extends IExercise {
  id: string;
}

interface ExerciseCreationAttributes extends Optional<ExerciseAttributes, 'id' | 'createdAt' | 'updatedAt' | 'description' | 'videoUrl'> {}

class Exercise extends Model<ExerciseAttributes, ExerciseCreationAttributes> implements ExerciseAttributes {
  public id!: string;
  public name!: string;
  public description?: string;
  public muscleGroups!: string[];
  public sets!: number;
  public reps!: number;
  public restTime!: number;
  public videoUrl?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Exercise.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    muscleGroups: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    sets: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 3,
    },
    reps: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10,
    },
    restTime: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 60,
    },
    videoUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'exercises',
    timestamps: true,
  }
);

export default Exercise;
