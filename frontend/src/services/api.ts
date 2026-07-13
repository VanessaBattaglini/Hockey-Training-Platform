/**
 * API Service
 * Cliente HTTP para comunicarse con el backend
 */

const API_URL = 'http://localhost:3000/api';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'coach' | 'viewer';
}

interface Team {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

interface Player {
  id: string;
  firstName: string;
  lastName: string;
  position?: string;
  teamId: string;
  createdAt: string;
  updatedAt: string;
}

interface Workout {
  id: string;
  date: string;
  duration: number;
  notes?: string;
  playerId?: string;
  teamId: string;
  createdAt: string;
  updatedAt: string;
}

interface Routine {
  id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  usageCount: number;
  lastUsedAt?: string;
  teamId: string;
  createdAt: string;
  updatedAt: string;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: this.getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error en la solicitud');
      }

      return data;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(email: string, password: string, firstName: string, lastName: string) {
    return this.request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, firstName, lastName }),
    });
  }

  async getCurrentUser() {
    return this.request<User>('/auth/me', {
      method: 'GET',
    });
  }

  // Teams endpoints
  async getTeams() {
    return this.request<Team[]>('/teams', {
      method: 'GET',
    });
  }

  async getTeam(id: string) {
    return this.request<Team>(`/teams/${id}`, {
      method: 'GET',
    });
  }

  async createTeam(name: string, description?: string) {
    return this.request<Team>('/teams', {
      method: 'POST',
      body: JSON.stringify({ name, description }),
    });
  }

  async updateTeam(id: string, name: string, description?: string) {
    return this.request<Team>(`/teams/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name, description }),
    });
  }

  async deleteTeam(id: string) {
    return this.request<void>(`/teams/${id}`, {
      method: 'DELETE',
    });
  }

  // Players endpoints
  async getPlayers(teamId: string) {
    return this.request<Player[]>(`/teams/${teamId}/players`, {
      method: 'GET',
    });
  }

  async getPlayer(id: string) {
    return this.request<Player>(`/players/${id}`, {
      method: 'GET',
    });
  }

  async createPlayer(teamId: string, firstName: string, lastName: string, position?: string) {
    return this.request<Player>(`/teams/${teamId}/players`, {
      method: 'POST',
      body: JSON.stringify({ firstName, lastName, position }),
    });
  }

  async updatePlayer(id: string, firstName?: string, lastName?: string, position?: string) {
    return this.request<Player>(`/players/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ firstName, lastName, position }),
    });
  }

  async deletePlayer(id: string) {
    return this.request<void>(`/players/${id}`, {
      method: 'DELETE',
    });
  }

  // Workouts endpoints
  async getWorkouts(teamId: string) {
    return this.request<Workout[]>(`/teams/${teamId}/workouts`, {
      method: 'GET',
    });
  }

  async getWorkout(id: string) {
    return this.request<Workout>(`/workouts/${id}`, {
      method: 'GET',
    });
  }

  async createWorkout(
    teamId: string,
    date: string,
    duration: number,
    notes?: string,
    playerId?: string
  ) {
    return this.request<Workout>(`/teams/${teamId}/workouts`, {
      method: 'POST',
      body: JSON.stringify({ date, duration, notes, playerId }),
    });
  }

  async updateWorkout(id: string, date?: string, duration?: number, notes?: string) {
    return this.request<Workout>(`/workouts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ date, duration, notes }),
    });
  }

  async deleteWorkout(id: string) {
    return this.request<void>(`/workouts/${id}`, {
      method: 'DELETE',
    });
  }

  // Routines endpoints
  async getRoutines(teamId: string) {
    return this.request<Routine[]>(`/teams/${teamId}/routines`, {
      method: 'GET',
    });
  }

  async getRoutine(id: string) {
    return this.request<Routine>(`/routines/${id}`, {
      method: 'GET',
    });
  }

  async createRoutine(teamId: string, name: string, description?: string, isPublic = false) {
    return this.request<Routine>(`/teams/${teamId}/routines`, {
      method: 'POST',
      body: JSON.stringify({ name, description, isPublic }),
    });
  }

  async updateRoutine(
    id: string,
    name?: string,
    description?: string,
    isPublic?: boolean
  ) {
    return this.request<Routine>(`/routines/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name, description, isPublic }),
    });
  }

  async deleteRoutine(id: string) {
    return this.request<void>(`/routines/${id}`, {
      method: 'DELETE',
    });
  }

  async useRoutine(routineId: string, workoutDate: string) {
    return this.request<Workout>(`/routines/${routineId}/use`, {
      method: 'POST',
      body: JSON.stringify({ workoutDate }),
    });
  }

  async cloneRoutine(routineId: string, newName: string) {
    return this.request<Routine>(`/routines/${routineId}/clone`, {
      method: 'POST',
      body: JSON.stringify({ name: newName }),
    });
  }
}

export const apiClient = new ApiClient();

export type { User, Team, Player, Workout, Routine, LoginData, ApiResponse };
