"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRole = exports.verifyToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
// Generate JWT token
const generateToken = (userId, email, role) => {
    const payload = {
        userId,
        email,
        role,
    };
    return jsonwebtoken_1.default.sign(payload, JWT_SECRET, { expiresIn: '7d' });
};
exports.generateToken = generateToken;
// Verify JWT token middleware
const verifyToken = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.userId = decoded.userId;
        req.userRole = decoded.role;
        next();
    }
    catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};
exports.verifyToken = verifyToken;
// Optional: Verify specific roles
const verifyRole = (allowedRoles) => {
    return (req, res, next) => {
        try {
            const token = req.headers.authorization?.split(' ')[1];
            if (!token) {
                res.status(401).json({ error: 'No token provided' });
                return;
            }
            const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
            if (!allowedRoles.includes(decoded.role)) {
                res.status(403).json({ error: 'Insufficient permissions' });
                return;
            }
            req.userId = decoded.userId;
            next();
        }
        catch (error) {
            res.status(401).json({ error: 'Invalid token' });
        }
    };
};
exports.verifyRole = verifyRole;
