import User from './User';
import Team from './Team';
import Player from './Player';
import Goal from './Goal';
import WeeklyPlan from './WeeklyPlan';
import Workout from './Workout';
import Exercise from './Exercise';
import WorkoutExercise from './WorkoutExercise';
import PlayerMetric from './PlayerMetric';
import PlayerAttendance from './PlayerAttendance';
import Routine from './Routine';
import RoutineExercise from './RoutineExercise';

// Define associations
User.hasMany(Team, { foreignKey: 'coachId', as: 'teams' });
Team.belongsTo(User, { foreignKey: 'coachId', as: 'coach' });

Team.hasMany(Player, { foreignKey: 'teamId', as: 'players' });
Player.belongsTo(Team, { foreignKey: 'teamId', as: 'team' });

Player.hasMany(Goal, { foreignKey: 'playerId', as: 'goals' });
Goal.belongsTo(Player, { foreignKey: 'playerId', as: 'player' });

Team.hasMany(WeeklyPlan, { foreignKey: 'teamId', as: 'weeklyPlans' });
WeeklyPlan.belongsTo(Team, { foreignKey: 'teamId', as: 'team' });

WeeklyPlan.hasMany(Workout, { foreignKey: 'weeklyPlanId', as: 'workouts' });
Workout.belongsTo(WeeklyPlan, { foreignKey: 'weeklyPlanId', as: 'weeklyPlan' });

Workout.hasMany(WorkoutExercise, { foreignKey: 'workoutId', as: 'exercises' });
WorkoutExercise.belongsTo(Workout, { foreignKey: 'workoutId', as: 'workout' });

Exercise.hasMany(WorkoutExercise, { foreignKey: 'exerciseId', as: 'workouts' });
WorkoutExercise.belongsTo(Exercise, { foreignKey: 'exerciseId', as: 'exercise' });

Player.hasMany(PlayerMetric, { foreignKey: 'playerId', as: 'metrics' });
PlayerMetric.belongsTo(Player, { foreignKey: 'playerId', as: 'player' });

Workout.hasMany(PlayerMetric, { foreignKey: 'workoutId', as: 'metrics' });
PlayerMetric.belongsTo(Workout, { foreignKey: 'workoutId', as: 'workout' });

Exercise.hasMany(PlayerMetric, { foreignKey: 'exerciseId', as: 'metrics' });
PlayerMetric.belongsTo(Exercise, { foreignKey: 'exerciseId', as: 'exercise' });

Player.hasMany(PlayerAttendance, { foreignKey: 'playerId', as: 'attendances' });
PlayerAttendance.belongsTo(Player, { foreignKey: 'playerId', as: 'player' });

Workout.hasMany(PlayerAttendance, { foreignKey: 'workoutId', as: 'attendances' });
PlayerAttendance.belongsTo(Workout, { foreignKey: 'workoutId', as: 'workout' });

// Routine associations
User.hasMany(Routine, { foreignKey: 'coachId', as: 'routines' });
Routine.belongsTo(User, { foreignKey: 'coachId', as: 'coach' });

Team.hasMany(Routine, { foreignKey: 'teamId', as: 'routines' });
Routine.belongsTo(Team, { foreignKey: 'teamId', as: 'team' });

Routine.hasMany(RoutineExercise, { foreignKey: 'routineId', as: 'exercises' });
RoutineExercise.belongsTo(Routine, { foreignKey: 'routineId', as: 'routine' });

Exercise.hasMany(RoutineExercise, { foreignKey: 'exerciseId', as: 'routines' });
RoutineExercise.belongsTo(Exercise, { foreignKey: 'exerciseId', as: 'exercise' });

Workout.belongsTo(Routine, { foreignKey: 'routineId', as: 'routine' });
Routine.hasMany(Workout, { foreignKey: 'routineId', as: 'workouts' });

export {
  User,
  Team,
  Player,
  Goal,
  WeeklyPlan,
  Workout,
  Exercise,
  WorkoutExercise,
  PlayerMetric,
  PlayerAttendance,
  Routine,
  RoutineExercise,
};
