const express = require('express');
const { login, logout, registerController, getMeController, updateProfileController } = require('../controllers/authController');
const { isLoggedIn } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { registerSchema, loginSchema } = require('../validation/authValidation');

const authRouter = express.Router();

// Creates the base user and assigns the core role.
authRouter.post('/register', validateRequest(registerSchema), registerController);

// Verifies credentials and issues the JWT.
authRouter.post('/login', validateRequest(loginSchema) , login);

// Invalidates the active session.
authRouter.post('/logout', isLoggedIn, logout);

// UnderDev
// Returns the profile of the authenticated user.
authRouter.get('/me', isLoggedIn, getMeController);

//UnderDev
// Updates baseline stats
authRouter.patch('/profile', isLoggedIn, updateProfileController);


module.exports = authRouter;