import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IPlayerMetric } from '../types';

interface PlayerMetricAttributes extends IPlayerMetric {
  id: string;
}

interface PlayerMetricCreationAttributes extends Optional<PlayerMetricAttributes, 'id' | 'createdAt' | 'updatedAt' | 'weight' | 'reps' | 'sets' | 'duration' | 'notes'> {}

class PlayerMetric extends Model<PlayerMetricAttributes, PlayerMetricCreationAttributes> implements PlayerMetricAttributes {
  public id!: string;
  public playerId!: string;
  public workoutId!: string;
  public exerciseId!: string;
  public weight?: number;
  public reps?: number;
  public sets?: number;
  public duration?: number;
  public notes?: string;
  public recordedAt!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PlayerMetric.init(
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
    weight: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    reps: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    sets: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    recordedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'player_metrics',
    timestamps: true,
  }
);

export default PlayerMetric;
