"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.loginUser = exports.registerUser = void 0;
const models_1 = require("../models");
const auth_1 = require("../middleware/auth");
const registerUser = async (req, res) => {
    try {
        const { email, password, firstName, lastName, role } = req.body;
        // Validate input
        if (!email || !password || !firstName || !lastName) {
            res.status(400).json({
                error: 'Missing required fields: email, password, firstName, lastName',
            });
            return;
        }
        // Check if user already exists
        const existingUser = await models_1.User.findOne({ where: { email } });
        if (existingUser) {
            res.status(409).json({ error: 'Email already registered' });
            return;
        }
        // Create new user
        const newUser = await models_1.User.create({
            email,
            password,
            firstName,
            lastName,
            role: role || 'coach',
        });
        // Generate token
        const token = (0, auth_1.generateToken)(newUser.id, newUser.email, newUser.role);
        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: newUser.id,
                email: newUser.email,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                role: newUser.role,
            },
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: error.message || 'Registration failed' });
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Validate input
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }
        // Find user
        const user = await models_1.User.findOne({ where: { email } });
        if (!user) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }
        // Compare password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }
        // Generate token
        const token = (0, auth_1.generateToken)(user.id, user.email, user.role);
        // Get first team where user is coach (if any)
        let teamId = null;
        if (user.role === 'coach' || user.role === 'admin') {
            const { Team } = require('../models');
            const team = await Team.findOne({ where: { coachId: user.id } });
            if (team) {
                teamId = team.id;
            }
        }
        res.status(200).json({
            message: 'Login successful',
            token,
            teamId,
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: error.message || 'Login failed' });
    }
};
exports.loginUser = loginUser;
const getCurrentUser = async (req, res) => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const user = await models_1.User.findByPk(req.userId);
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }
        res.status(200).json({
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        });
    }
    catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: error.message || 'Failed to get user' });
    }
};
exports.getCurrentUser = getCurrentUser;
