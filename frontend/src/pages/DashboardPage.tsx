/**
 * DashboardPage
 * Página principal del dashboard
 */

import React, { useState, useEffect } from 'react';
import { AppLayout } from '../components/AppLayout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTheme } from '../context/ThemeContext';
import { apiClient, type Team, type Workout, type User } from '../services/api';
import '../styles/DashboardPage.css';

interface DashboardPageProps {
  onLogout?: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onLogout,
}) => {
  const { theme, toggleMode } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Get current user
      const userResponse = await apiClient.getCurrentUser();
      if (userResponse.success && userResponse.data) {
        setUser(userResponse.data);
      }

      // Get teams
      const teamsResponse = await apiClient.getTeams();
      if (teamsResponse.success && teamsResponse.data) {
        setTeams(teamsResponse.data);

        // Get recent workouts from first team
        if (teamsResponse.data.length > 0) {
          const workoutsResponse = await apiClient.getWorkouts(teamsResponse.data[0].id);
          if (workoutsResponse.success && workoutsResponse.data) {
            setRecentWorkouts(workoutsResponse.data.slice(0, 5));
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊', active: true },
    { label: 'Equipos', href: '/teams', icon: '👥' },
    { label: 'Entrenamientos', href: '/workouts', icon: '⚡' },
    { label: 'Rutinas', href: '/routines', icon: '📋' },
  ];

  if (loading) {
    return (
      <AppLayout
        userName={user?.firstName || 'Usuario'}
        userRole={user?.role || 'member'}
        navItems={navItems}
        onLogout={onLogout}
        themeToggle={
          <button
            onClick={toggleMode}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.25rem',
            }}
          >
            {theme.mode === 'light' ? '🌙' : '☀️'}
          </button>
        }
      >
        <div className="dashboard-container">
          <div className="loading">Cargando...</div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      userName={user?.firstName || 'Usuario'}
      userRole={user?.role || 'member'}
      navItems={navItems}
      onLogout={onLogout}
      themeToggle={
        <button
          onClick={toggleMode}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.25rem',
          }}
        >
          {theme.mode === 'light' ? '🌙' : '☀️'}
        </button>
      }
    >
      <div className="dashboard-container">
        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError('')} className="error-close">
              ✕
            </button>
          </div>
        )}

        {/* Welcome Section */}
        <section className="dashboard-section">
          <h1 className="dashboard-title">
            ¡Bienvenido, {user?.firstName}! 🏒
          </h1>
          <p className="dashboard-subtitle">
            Gestiona tus equipos, entrenamientos y rutinas de entrenamiento
          </p>
        </section>

        {/* Stats Grid */}
        <section className="dashboard-grid">
          <Card title="Equipos" variant="elevated">
            <div className="stat-value">{teams.length}</div>
            <p className="stat-label">Equipos activos</p>
            <Button variant="primary" size="sm" fullWidth>
              Ver Equipos
            </Button>
          </Card>

          <Card title="Entrenamientos" variant="elevated">
            <div className="stat-value">{recentWorkouts.length}</div>
            <p className="stat-label">Entrenamientos recientes</p>
            <Button variant="primary" size="sm" fullWidth>
              Ver Entrenamientos
            </Button>
          </Card>

          <Card title="Próximos" variant="elevated">
            <div className="stat-value">—</div>
            <p className="stat-label">Entrenamientos esta semana</p>
            <Button variant="secondary" size="sm" fullWidth>
              Calendario
            </Button>
          </Card>

          <Card title="Estadísticas" variant="elevated">
            <div className="stat-value">↑</div>
            <p className="stat-label">Rendimiento del equipo</p>
            <Button variant="secondary" size="sm" fullWidth>
              Analítica
            </Button>
          </Card>
        </section>

        {/* Teams Section */}
        {teams.length > 0 && (
          <section className="dashboard-section">
            <h2 className="section-title">Mis Equipos</h2>
            <div className="teams-grid">
              {teams.map((team) => (
                <Card key={team.id} title={team.name} variant="outlined" hoverable>
                  <p style={{ color: 'var(--color-text_secondary)', fontSize: '0.875rem' }}>
                    {team.description || 'Sin descripción'}
                  </p>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <Button variant="primary" size="sm">
                      Ver
                    </Button>
                    <Button variant="secondary" size="sm">
                      Editar
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Recent Workouts Section */}
        {recentWorkouts.length > 0 && (
          <section className="dashboard-section">
            <h2 className="section-title">Entrenamientos Recientes</h2>
            <Card variant="elevated">
              <div className="workouts-list">
                {recentWorkouts.map((workout) => (
                  <div key={workout.id} className="workout-item">
                    <div className="workout-info">
                      <p className="workout-date">
                        📅 {new Date(workout.date).toLocaleDateString('es-ES')}
                      </p>
                      <p className="workout-duration">
                        ⏱️ {workout.duration} minutos
                      </p>
                    </div>
                    {workout.notes && (
                      <p className="workout-notes">{workout.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </section>
        )}

        {/* Empty State */}
        {teams.length === 0 && (
          <section className="dashboard-section">
            <Card title="Comienza Ahora" variant="elevated">
              <div className="empty-state">
                <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏒</p>
                <p style={{ marginBottom: '1rem', color: 'var(--color-text_secondary)' }}>
                  Aún no tienes equipos. Crea tu primer equipo para comenzar.
                </p>
                <Button variant="primary">Crear Primer Equipo</Button>
              </div>
            </Card>
          </section>
        )}

        {/* Quick Actions */}
        <section className="dashboard-section">
          <h2 className="section-title">Acciones Rápidas</h2>
          <div className="quick-actions">
            <Button variant="primary">➕ Nuevo Equipo</Button>
            <Button variant="primary">➕ Nuevo Entrenamiento</Button>
            <Button variant="primary">➕ Nueva Rutina</Button>
            <Button variant="secondary">📊 Ver Reportes</Button>
          </div>
        </section>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
