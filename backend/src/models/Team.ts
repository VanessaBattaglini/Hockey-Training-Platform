import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import { ITeam } from '../types';

interface TeamAttributes extends ITeam {
  id: string;
}

interface TeamCreationAttributes extends Optional<TeamAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class Team extends Model<TeamAttributes, TeamCreationAttributes> implements TeamAttributes {
  public id!: string;
  public name!: string;
  public description?: string;
  public coachId!: string;
  public season!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Team.init(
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
    coachId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    season: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().getFullYear().toString(),
    },
  },
  {
    sequelize,
    tableName: 'teams',
    timestamps: true,
  }
);

export default Team;
