// User types
export interface IUser {
  id?: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'coach' | 'viewer';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserLogin {
  email: string;
  password: string;
}

export interface IUserRegister extends IUser {
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: Omit<IUser, 'password'>;
}

// Team types
export interface ITeam {
  id?: string;
  name: string;
  description?: string;
  coachId: string;
  season: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Player types
export interface IPlayer {
  id?: string;
  teamId: string;
  firstName: string;
  lastName: string;
  position: string;
  number: number;
  dateOfBirth: Date;
  height?: number;
  weight?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// Goal types
export interface IGoal {
  id?: string;
  playerId: string;
  name: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  dueDate: Date;
  status: 'active' | 'completed' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}

// Weekly Plan types
export interface IWeeklyPlan {
  id?: string;
  teamId: string;
  weekNumber: number;
  startDate: Date;
  endDate: Date;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Workout types
export interface IWorkout {
  id?: string;
  weeklyPlanId: string;
  name: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  description?: string;
  workoutType: 'circuit' | 'class' | 'individual';
  createdAt?: Date;
  updatedAt?: Date;
}

// Exercise types
export interface IExercise {
  id?: string;
  name: string;
  description?: string;
  muscleGroups: string[];
  sets: number;
  reps: number;
  restTime: number;
  videoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Workout Exercise types
export interface IWorkoutExercise {
  id?: string;
  workoutId: string;
  exerciseId: string;
  order: number;
  sets: number;
  reps: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// Player Metric types
export interface IPlayerMetric {
  id?: string;
  playerId: string;
  workoutId: string;
  exerciseId: string;
  weight?: number;
  reps?: number;
  sets?: number;
  duration?: number;
  notes?: string;
  recordedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

// Player Attendance types
export interface IPlayerAttendance {
  id?: string;
  playerId: string;
  workoutId: string;
  status: 'attended' | 'absent' | 'excused';
  notes?: string;
  recordedAt: Date;
}

// JWT Payload
export interface IJWTPayload {
  userId: string;
  email: string;
  role: string;
}

// Request with user
export interface IAuthRequest {
  userId?: string;
  userRole?: string;
  user?: IUser;
}
