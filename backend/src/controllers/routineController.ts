import { Request, Response } from 'express';
import { Routine, RoutineExercise, Exercise, Workout, WorkoutExercise, Team } from '../models';
import { IAuthRequest } from '../types';

// GET /api/routines - Listar rutinas del equipo
export const getRoutines = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { teamId, isTemplate, difficulty, page = '1', limit = '10' } = req.query;

    if (!teamId) {
      return res.status(400).json({ success: false, message: 'teamId is required' });
    }

    const where: any = { teamId, isActive: true };
    if (isTemplate !== undefined) where.isTemplate = isTemplate === 'true';
    if (difficulty) where.difficulty = difficulty;

    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

    const { count, rows } = await Routine.findAndCountAll({
      where,
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          include: [{ model: Exercise, as: 'exercise' }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
      offset,
      limit: parseInt(limit as string),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: { total: count, page: parseInt(page as string), limit: parseInt(limit as string) },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/routines/:id - Obtener detalles de una rutina
export const getRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const routine = await Routine.findByPk(id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          include: [{ model: Exercise, as: 'exercise' }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });

    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    res.json({ success: true, data: routine });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/routines - Crear nueva rutina
export const createRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { name, description, teamId, workoutType, difficulty, duration, targetAudience, season, isTemplate, exercises } = req.body;
    const coachId = req.userId;

    if (!coachId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    // Validar que el coach pertenezca al equipo
    const team = await Team.findByPk(teamId);
    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found' });
    }

    // Crear rutina
    const routine = await Routine.create({
      name,
      description,
      teamId,
      coachId,
      workoutType,
      difficulty,
      duration,
      targetAudience: targetAudience || [],
      season,
      isTemplate: isTemplate || false,
      isActive: true,
      usageCount: 0,
    });

    // Crear ejercicios de la rutina
    if (exercises && Array.isArray(exercises) && exercises.length > 0) {
      const routineExercises = exercises.map((ex: any) => ({
        routineId: routine.id,
        exerciseId: ex.exerciseId,
        order: ex.order,
        sets: ex.sets,
        reps: ex.reps,
        weightKg: ex.weightKg,
        durationSeconds: ex.durationSeconds,
        restSeconds: ex.restSeconds || 60,
        notes: ex.notes,
      }));

      await RoutineExercise.bulkCreate(routineExercises);
    }

    // Obtener rutina completa con ejercicios
    const completeRoutine = await Routine.findByPk(routine.id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          include: [{ model: Exercise, as: 'exercise' }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });

    res.status(201).json({ success: true, data: completeRoutine });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/routines/:id - Actualizar rutina
export const updateRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, difficulty, duration, targetAudience, season, isTemplate, isActive, exercises } = req.body;
    const coachId = req.userId;

    const routine = await Routine.findByPk(id);
    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    // Verificar que sea el coach propietario (excepto admin)
    if (req.userRole === 'coach' && routine.coachId !== coachId) {
      return res.status(403).json({ success: false, message: 'Can only edit own routines' });
    }

    // Actualizar rutina
    await routine.update({
      name: name || routine.name,
      description: description !== undefined ? description : routine.description,
      difficulty: difficulty || routine.difficulty,
      duration: duration || routine.duration,
      targetAudience: targetAudience || routine.targetAudience,
      season: season || routine.season,
      isTemplate: isTemplate !== undefined ? isTemplate : routine.isTemplate,
      isActive: isActive !== undefined ? isActive : routine.isActive,
    });

    // Actualizar ejercicios si se proporcionan
    if (exercises && Array.isArray(exercises)) {
      await RoutineExercise.destroy({ where: { routineId: id } });

      const routineExercises = exercises.map((ex: any) => ({
        routineId: routine.id,
        exerciseId: ex.exerciseId,
        order: ex.order,
        sets: ex.sets,
        reps: ex.reps,
        weightKg: ex.weightKg,
        durationSeconds: ex.durationSeconds,
        restSeconds: ex.restSeconds || 60,
        notes: ex.notes,
      }));

      await RoutineExercise.bulkCreate(routineExercises);
    }

    // Obtener rutina actualizada
    const updatedRoutine = await Routine.findByPk(routine.id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          include: [{ model: Exercise, as: 'exercise' }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });

    res.json({ success: true, data: updatedRoutine });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/routines/:id - Eliminar rutina
export const deleteRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const coachId = req.userId;

    const routine = await Routine.findByPk(id);
    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    // Verificar que sea el coach propietario (excepto admin)
    if (req.userRole === 'coach' && routine.coachId !== coachId) {
      return res.status(403).json({ success: false, message: 'Can only delete own routines' });
    }

    await routine.destroy();

    res.json({ success: true, message: 'Routine deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/routines/:id/use - Usar rutina para crear workout
export const useRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { weeklyPlanId, dayOfWeek, startTime, endTime } = req.body;

    // Obtener rutina con sus ejercicios
    const routine = await Routine.findByPk(id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });

    if (!routine) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    // Crear nuevo workout
    const workout = await Workout.create({
      weeklyPlanId,
      name: routine.name,
      dayOfWeek,
      startTime,
      endTime,
      workoutType: routine.workoutType,
      routineId: id,
      description: routine.description,
    });

    // Copiar ejercicios de la rutina al workout
    if (routine.exercises && routine.exercises.length > 0) {
      const workoutExercises = routine.exercises.map((re: any) => ({
        workoutId: workout.id,
        exerciseId: re.exerciseId,
        order: re.order,
        sets: re.sets,
        reps: re.reps,
        weightKg: re.weightKg,
        restSeconds: re.restSeconds,
      }));

      await WorkoutExercise.bulkCreate(workoutExercises);
    }

    // Actualizar estadísticas de rutina
    await routine.update({
      usageCount: (routine.usageCount || 0) + 1,
      lastUsedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      data: { workoutId: workout.id },
      message: `Routine "${routine.name}" used successfully`,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/routines/:id/clone - Clonar rutina
export const cloneRoutine = async (req: Request & IAuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { newName } = req.body;
    const coachId = req.userId;

    const original = await Routine.findByPk(id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          separate: true,
        },
      ],
    });

    if (!original) {
      return res.status(404).json({ success: false, message: 'Routine not found' });
    }

    // Crear copia
    const cloned = await Routine.create({
      name: newName || `${original.name} (Copy)`,
      description: original.description,
      teamId: original.teamId,
      coachId: coachId || original.coachId,
      workoutType: original.workoutType,
      difficulty: original.difficulty,
      duration: original.duration,
      targetAudience: original.targetAudience,
      season: original.season,
      isTemplate: original.isTemplate,
      isActive: true,
      usageCount: 0,
    });

    // Copiar ejercicios
    if (original.exercises && Array.isArray(original.exercises) && original.exercises.length > 0) {
      const exercises = (original.exercises as any[]).map((re: any) => ({
        routineId: cloned.id,
        exerciseId: re.exerciseId,
        order: re.order,
        sets: re.sets,
        reps: re.reps,
        weightKg: re.weightKg,
        durationSeconds: re.durationSeconds,
        restSeconds: re.restSeconds,
        notes: re.notes,
      }));

      await RoutineExercise.bulkCreate(exercises);
    }

    // Obtener rutina clonada completa
    const completeCloned = await Routine.findByPk(cloned.id, {
      include: [
        {
          model: RoutineExercise,
          as: 'exercises',
          include: [{ model: Exercise, as: 'exercise' }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });

    res.status(201).json({
      success: true,
      data: completeCloned,
      message: `Routine cloned as "${cloned.name}"`,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
