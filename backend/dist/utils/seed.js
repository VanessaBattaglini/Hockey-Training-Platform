"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = void 0;
const database_1 = __importDefault(require("../config/database"));
const models_1 = require("../models");
const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seed...');
        // Sync database first
        console.log('📊 Syncing database...');
        await database_1.default.sync({ alter: true });
        console.log('✅ Database synced');
        // Check if coach already exists
        let coach = await models_1.User.findOne({ where: { email: 'coach.principal@hockey.com' } });
        if (coach) {
            console.log('ℹ️  Coach already exists:', coach.email);
        }
        else {
            // Create Coach
            coach = await models_1.User.create({
                email: 'coach.principal@hockey.com',
                password: 'CoachPassword123!',
                firstName: 'Carlos',
                lastName: 'Rodríguez',
                role: 'coach',
            });
            console.log('✅ Coach created:', coach.email);
        }
        // Create Team
        let team = await models_1.Team.findOne({ where: { name: 'Hockey Club Rojo' } });
        if (team) {
            console.log('ℹ️  Team already exists:', team.name);
        }
        else {
            team = await models_1.Team.create({
                name: 'Hockey Club Rojo',
                description: 'Equipo de hockey patín de la ciudad',
                coachId: coach.id,
                season: '2024-2025',
            });
            console.log('✅ Team created:', team.name);
        }
        // Check if players already exist
        const existingPlayers = await models_1.Player.count({ where: { teamId: team.id } });
        let players = [];
        if (existingPlayers > 0) {
            console.log(`ℹ️  Team already has ${existingPlayers} players`);
            players = await models_1.Player.findAll({ where: { teamId: team.id } });
        }
        else {
            // Create Players
            players = await Promise.all([
                models_1.Player.create({
                    teamId: team.id,
                    firstName: 'Luis',
                    lastName: 'Martínez',
                    position: 'Forward',
                    number: 10,
                    dateOfBirth: new Date('2005-03-15'),
                    height: 175,
                    weight: 75,
                }),
                models_1.Player.create({
                    teamId: team.id,
                    firstName: 'Ana',
                    lastName: 'González',
                    position: 'Defense',
                    number: 2,
                    dateOfBirth: new Date('2004-07-22'),
                    height: 168,
                    weight: 65,
                }),
                models_1.Player.create({
                    teamId: team.id,
                    firstName: 'Pedro',
                    lastName: 'López',
                    position: 'Forward',
                    number: 7,
                    dateOfBirth: new Date('2006-01-10'),
                    height: 180,
                    weight: 78,
                }),
            ]);
            console.log('✅ Players created:', players.length);
        }
        // Create Goals for players (only if they don't exist)
        for (const player of players) {
            const existingGoal = await models_1.Goal.findOne({ where: { playerId: player.id } });
            if (!existingGoal) {
                await models_1.Goal.create({
                    playerId: player.id,
                    name: 'Aumentar velocidad',
                    targetValue: 30,
                    currentValue: 25,
                    unit: 'km/h',
                    dueDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
                    status: 'active',
                });
            }
        }
        console.log('✅ Goals created/verified');
        // Create Exercises (check if they exist first)
        const exerciseNames = [
            'Sentadillas (Squats)',
            'Flexiones (Push-ups)',
            'Lagartijas explosivas',
            'Burpees',
            'Planchas (Planks)',
            'Desplantes laterales'
        ];
        const exercises = [];
        for (const name of exerciseNames) {
            let exercise = await models_1.Exercise.findOne({ where: { name } });
            if (!exercise) {
                exercise = await models_1.Exercise.create({
                    name: name,
                    description: `Ejercicio: ${name}`,
                    muscleGroups: ['core', 'full body'],
                    sets: 3,
                    reps: 10,
                    restTime: 60,
                });
            }
            exercises.push(exercise);
        }
        console.log('✅ Exercises created/verified:', exercises.length);
        // Create Weekly Plan (check if already exists)
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - startDate.getDay());
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 6);
        let weeklyPlan = await models_1.WeeklyPlan.findOne({
            where: {
                teamId: team.id,
                weekNumber: 1
            }
        });
        if (weeklyPlan) {
            console.log('ℹ️  Weekly Plan already exists');
        }
        else {
            weeklyPlan = await models_1.WeeklyPlan.create({
                teamId: team.id,
                weekNumber: 1,
                startDate,
                endDate,
                description: 'Semana de entrenamiento de fuerza y resistencia',
            });
            console.log('✅ Weekly Plan created');
        }
        // Create Workouts (check if they exist)
        const workoutNames = [
            { name: 'Circuito de Fuerza', dayOfWeek: 1, startTime: '18:00', endTime: '19:30' },
            { name: 'Entrenamiento Cardiovascular', dayOfWeek: 3, startTime: '18:30', endTime: '20:00' },
            { name: 'Tren Superior', dayOfWeek: 5, startTime: '18:00', endTime: '19:30' }
        ];
        const workouts = [];
        for (const wo of workoutNames) {
            let workout = await models_1.Workout.findOne({
                where: {
                    weeklyPlanId: weeklyPlan.id,
                    name: wo.name
                }
            });
            if (!workout) {
                workout = await models_1.Workout.create({
                    weeklyPlanId: weeklyPlan.id,
                    name: wo.name,
                    dayOfWeek: wo.dayOfWeek,
                    startTime: wo.startTime,
                    endTime: wo.endTime,
                    description: `${wo.name} - Entrenamiento grupal`,
                    workoutType: 'class',
                });
            }
            workouts.push(workout);
        }
        console.log('✅ Workouts created/verified:', workouts.length);
        // Assign exercises to workouts (only if not already assigned)
        // Monday Workout - Strength Circuit
        for (const [idx, exerciseIdx] of [[0, 0], [1, 4]].entries()) {
            const [workoutIdx, exIdx] = exerciseIdx;
            const existing = await models_1.WorkoutExercise.findOne({
                where: {
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id
                }
            });
            if (!existing) {
                await models_1.WorkoutExercise.create({
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id,
                    order: idx + 1,
                    sets: 4,
                    reps: 8,
                });
            }
        }
        // Wednesday Workout - Cardio
        for (const [idx, exerciseIdx] of [[0, 3], [1, 4]].entries()) {
            const [workoutIdx, exIdx] = exerciseIdx;
            const existing = await models_1.WorkoutExercise.findOne({
                where: {
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id
                }
            });
            if (!existing) {
                await models_1.WorkoutExercise.create({
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id,
                    order: idx + 1,
                    sets: 3,
                    reps: 15,
                });
            }
        }
        // Friday Workout - Upper Body
        for (const [idx, exerciseIdx] of [[0, 1], [1, 2]].entries()) {
            const [workoutIdx, exIdx] = exerciseIdx;
            const existing = await models_1.WorkoutExercise.findOne({
                where: {
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id
                }
            });
            if (!existing) {
                await models_1.WorkoutExercise.create({
                    workoutId: workouts[workoutIdx].id,
                    exerciseId: exercises[exIdx].id,
                    order: idx + 1,
                    sets: 3,
                    reps: 12,
                });
            }
        }
        console.log('✅ Workout exercises assigned/verified');
        // Create Routines
        const routinesData = [
            {
                name: 'Circuito Piernas',
                description: 'Enfocado en potencia y resistencia de piernas',
                workoutType: 'circuit',
                difficulty: 'intermediate',
                duration: 60,
                targetAudience: ['forwards', 'defenders'],
                isTemplate: true,
                exercises: [
                    { exerciseId: exercises[0].id, order: 1, sets: 4, reps: 8, restSeconds: 90 },
                    { exerciseId: exercises[4].id, order: 2, sets: 3, reps: 12, restSeconds: 60 },
                    { exerciseId: exercises[5].id, order: 3, sets: 3, reps: 15, restSeconds: 45 },
                ]
            },
            {
                name: 'Calentamiento Estándar',
                description: 'Rutina de calentamiento antes de cada entrenamiento',
                workoutType: 'class',
                difficulty: 'beginner',
                duration: 15,
                targetAudience: ['all'],
                isTemplate: true,
                exercises: [
                    { exerciseId: exercises[3].id, order: 1, sets: 1, reps: 20, restSeconds: 30 },
                    { exerciseId: exercises[4].id, order: 2, sets: 1, reps: 30, restSeconds: 30 },
                ]
            },
            {
                name: 'Tren Superior',
                description: 'Ejercicios para brazos, pecho y espalda',
                workoutType: 'circuit',
                difficulty: 'intermediate',
                duration: 45,
                targetAudience: ['all'],
                isTemplate: true,
                exercises: [
                    { exerciseId: exercises[1].id, order: 1, sets: 3, reps: 10, restSeconds: 60 },
                    { exerciseId: exercises[2].id, order: 2, sets: 3, reps: 8, restSeconds: 90 },
                ]
            }
        ];
        for (const routineData of routinesData) {
            let routine = await models_1.Routine.findOne({ where: { name: routineData.name, teamId: team.id } });
            if (routine) {
                console.log(`ℹ️  Routine already exists: ${routine.name}`);
            }
            else {
                routine = await models_1.Routine.create({
                    name: routineData.name,
                    description: routineData.description,
                    teamId: team.id,
                    coachId: coach.id,
                    workoutType: routineData.workoutType,
                    difficulty: routineData.difficulty,
                    duration: routineData.duration,
                    targetAudience: routineData.targetAudience,
                    isTemplate: routineData.isTemplate,
                    isActive: true,
                    usageCount: 0,
                });
                // Add exercises to routine
                if (routineData.exercises && routineData.exercises.length > 0) {
                    for (const ex of routineData.exercises) {
                        await models_1.RoutineExercise.create({
                            routineId: routine.id,
                            exerciseId: ex.exerciseId,
                            order: ex.order,
                            sets: ex.sets,
                            reps: ex.reps,
                            restSeconds: ex.restSeconds,
                        });
                    }
                }
                console.log(`✅ Routine created: ${routine.name}`);
            }
        }
        console.log('✅ Routines created/verified');
        console.log('');
        console.log('🎉 Database seed completed successfully!');
        console.log('');
        console.log('📊 Summary:');
        console.log(`  • Coach: ${coach.email}`);
        console.log(`  • Team: ${team.name}`);
        console.log(`  • Players: ${players.length}`);
        console.log(`  • Exercises: ${exercises.length}`);
        console.log(`  • Workouts: ${workouts.length}`);
        console.log(`  • Routines: 3 (Circuito Piernas, Calentamiento, Tren Superior)`);
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
};
exports.seedDatabase = seedDatabase;
// Run seed if this file is executed directly
if (require.main === module) {
    (async () => {
        try {
            await (0, exports.seedDatabase)();
            await database_1.default.close();
            process.exit(0);
        }
        catch (error) {
            console.error(error);
            process.exit(1);
        }
    })();
}
