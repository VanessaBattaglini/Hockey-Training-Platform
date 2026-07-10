"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloneRoutine = exports.useRoutine = exports.deleteRoutine = exports.updateRoutine = exports.createRoutine = exports.getRoutine = exports.getRoutines = void 0;
const models_1 = require("../models");
// GET /api/routines - Listar rutinas del equipo
const getRoutines = async (req, res) => {
    try {
        const { teamId, isTemplate, difficulty, page = '1', limit = '10' } = req.query;
        if (!teamId) {
            return res.status(400).json({ success: false, message: 'teamId is required' });
        }
        const where = { teamId, isActive: true };
        if (isTemplate !== undefined)
            where.isTemplate = isTemplate === 'true';
        if (difficulty)
            where.difficulty = difficulty;
        const offset = (parseInt(page) - 1) * parseInt(limit);
        const { count, rows } = await models_1.Routine.findAndCountAll({
            where,
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    include: [{ model: models_1.Exercise, as: 'exercise' }],
                    separate: true,
                    order: [['order', 'ASC']],
                },
            ],
            offset,
            limit: parseInt(limit),
            order: [['createdAt', 'DESC']],
        });
        res.json({
            success: true,
            data: rows,
            pagination: { total: count, page: parseInt(page), limit: parseInt(limit) },
        });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getRoutines = getRoutines;
// GET /api/routines/:id - Obtener detalles de una rutina
const getRoutine = async (req, res) => {
    try {
        const { id } = req.params;
        const routine = await models_1.Routine.findByPk(id, {
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    include: [{ model: models_1.Exercise, as: 'exercise' }],
                    separate: true,
                    order: [['order', 'ASC']],
                },
            ],
        });
        if (!routine) {
            return res.status(404).json({ success: false, message: 'Routine not found' });
        }
        res.json({ success: true, data: routine });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getRoutine = getRoutine;
// POST /api/routines - Crear nueva rutina
const createRoutine = async (req, res) => {
    try {
        const { name, description, teamId, workoutType, difficulty, duration, targetAudience, season, isTemplate, exercises } = req.body;
        const coachId = req.userId;
        if (!coachId) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }
        // Validar que el coach pertenezca al equipo
        const team = await models_1.Team.findByPk(teamId);
        if (!team) {
            return res.status(404).json({ success: false, message: 'Team not found' });
        }
        // Crear rutina
        const routine = await models_1.Routine.create({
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
            const routineExercises = exercises.map((ex) => ({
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
            await models_1.RoutineExercise.bulkCreate(routineExercises);
        }
        // Obtener rutina completa con ejercicios
        const completeRoutine = await models_1.Routine.findByPk(routine.id, {
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    include: [{ model: models_1.Exercise, as: 'exercise' }],
                    separate: true,
                    order: [['order', 'ASC']],
                },
            ],
        });
        res.status(201).json({ success: true, data: completeRoutine });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.createRoutine = createRoutine;
// PATCH /api/routines/:id - Actualizar rutina
const updateRoutine = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, difficulty, duration, targetAudience, season, isTemplate, isActive, exercises } = req.body;
        const coachId = req.userId;
        const routine = await models_1.Routine.findByPk(id);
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
            await models_1.RoutineExercise.destroy({ where: { routineId: id } });
            const routineExercises = exercises.map((ex) => ({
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
            await models_1.RoutineExercise.bulkCreate(routineExercises);
        }
        // Obtener rutina actualizada
        const updatedRoutine = await models_1.Routine.findByPk(routine.id, {
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    include: [{ model: models_1.Exercise, as: 'exercise' }],
                    separate: true,
                    order: [['order', 'ASC']],
                },
            ],
        });
        res.json({ success: true, data: updatedRoutine });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateRoutine = updateRoutine;
// DELETE /api/routines/:id - Eliminar rutina
const deleteRoutine = async (req, res) => {
    try {
        const { id } = req.params;
        const coachId = req.userId;
        const routine = await models_1.Routine.findByPk(id);
        if (!routine) {
            return res.status(404).json({ success: false, message: 'Routine not found' });
        }
        // Verificar que sea el coach propietario (excepto admin)
        if (req.userRole === 'coach' && routine.coachId !== coachId) {
            return res.status(403).json({ success: false, message: 'Can only delete own routines' });
        }
        await routine.destroy();
        res.json({ success: true, message: 'Routine deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.deleteRoutine = deleteRoutine;
// POST /api/routines/:id/use - Usar rutina para crear workout
const useRoutine = async (req, res) => {
    try {
        const { id } = req.params;
        const { weeklyPlanId, dayOfWeek, startTime, endTime } = req.body;
        // Obtener rutina con sus ejercicios
        const routine = await models_1.Routine.findByPk(id, {
            include: [
                {
                    model: models_1.RoutineExercise,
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
        const workout = await models_1.Workout.create({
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
            const workoutExercises = routine.exercises.map((re) => ({
                workoutId: workout.id,
                exerciseId: re.exerciseId,
                order: re.order,
                sets: re.sets,
                reps: re.reps,
                weightKg: re.weightKg,
                restSeconds: re.restSeconds,
            }));
            await models_1.WorkoutExercise.bulkCreate(workoutExercises);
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
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.useRoutine = useRoutine;
// POST /api/routines/:id/clone - Clonar rutina
const cloneRoutine = async (req, res) => {
    try {
        const { id } = req.params;
        const { newName } = req.body;
        const coachId = req.userId;
        const original = await models_1.Routine.findByPk(id, {
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    separate: true,
                },
            ],
        });
        if (!original) {
            return res.status(404).json({ success: false, message: 'Routine not found' });
        }
        // Crear copia
        const cloned = await models_1.Routine.create({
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
            const exercises = original.exercises.map((re) => ({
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
            await models_1.RoutineExercise.bulkCreate(exercises);
        }
        // Obtener rutina clonada completa
        const completeCloned = await models_1.Routine.findByPk(cloned.id, {
            include: [
                {
                    model: models_1.RoutineExercise,
                    as: 'exercises',
                    include: [{ model: models_1.Exercise, as: 'exercise' }],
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
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.cloneRoutine = cloneRoutine;
