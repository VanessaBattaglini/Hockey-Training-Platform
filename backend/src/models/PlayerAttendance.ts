import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { IPlayerAttendance } from '../types';

interface PlayerAttendanceAttributes extends IPlayerAttendance {
  id: string;
}

interface PlayerAttendanceCreationAttributes extends Optional<PlayerAttendanceAttributes, 'id' | 'notes'> {}

class PlayerAttendance extends Model<PlayerAttendanceAttributes, PlayerAttendanceCreationAttributes> implements PlayerAttendanceAttributes {
  public id!: string;
  public playerId!: string;
  public workoutId!: string;
  public status!: 'attended' | 'absent' | 'excused';
  public notes?: string;
  public recordedAt!: Date;
}

PlayerAttendance.init(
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
    status: {
      type: DataTypes.ENUM('attended', 'absent', 'excused'),
      defaultValue: 'attended',
      allowNull: false,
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
    tableName: 'player_attendances',
    timestamps: false,
  }
);

export default PlayerAttendance;
