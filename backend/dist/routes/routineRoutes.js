"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const routineController_1 = require("../controllers/routineController");
const router = (0, express_1.Router)();
// All routes require authentication
router.use(auth_1.verifyToken);
// GET routes (accessible by all authenticated users)
router.get('/', (req, res) => (0, routineController_1.getRoutines)(req, res));
router.get('/:id', (req, res) => (0, routineController_1.getRoutine)(req, res));
// POST/PATCH/DELETE routes (for coaches and admins)
router.post('/', (req, res) => (0, routineController_1.createRoutine)(req, res));
router.patch('/:id', (req, res) => (0, routineController_1.updateRoutine)(req, res));
router.delete('/:id', (req, res) => (0, routineController_1.deleteRoutine)(req, res));
// Special actions
router.post('/:id/use', (req, res) => (0, routineController_1.useRoutine)(req, res));
router.post('/:id/clone', (req, res) => (0, routineController_1.cloneRoutine)(req, res));
exports.default = router;
