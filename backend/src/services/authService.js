const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRY } = require('../config/serverConfig');
const AppError = require('../Error/AppError');
const { findUserByEmail, createUser, findUserById, updateUserById } = require("../repositories/userRepository");

async function loginUser(userDetails) {
    const { email, password } = userDetails;

    // 1. Fetch user via Repository, explicitly requesting the password hash
    const user = await findUserByEmail(email, { includePassword: true });

    if (!user) {
        throw new AppError("No user found with the given email", 404);
    }

    // 2. Validate password
    const isPasswordValidated = await bcrypt.compare(password, user.password);

    if (!isPasswordValidated) {
        throw new AppError("Invalid password, please try again", 401);
    }

    // 3. Generate and return JWT
    const token = jwt.sign({
        email: user.email,
        id: user._id,
        role: user.role
    }, JWT_SECRET, { expiresIn: JWT_EXPIRY });

    return token;
}

async function registerService(userData) {
    // 1. Check for existing user
    const existingUser = await findUserByEmail(userData.email , {includePassword : false});
    if (existingUser) {
        // 409 Conflict is the correct standard for duplicate resources, NOT 500.
        throw new AppError("User already exists with this email", 409);
    }

    // 2. Delegate creation to the Repository
    const newUser = await createUser(userData);

    return newUser;
}

async function getMeService(userMetaData) {
    // 1. Fetch via Repository
    const user = await findUserById(userMetaData.id);

    if (!user) {
        throw new AppError("User not found", 401);
    }

    return user;
}

async function updateProfileService(userMetaData, updateData) {
    // 1. Defensive Programming: Strictly strip out protected fields.
    // A user cannot change their role, email, password, AI risk score, or PIN via this generic endpoint.
    const protectedFields = [
        'role',
        'email',
        'password',
        'riskScore',
        'accessPin',
        'accessPinExpiresAt',
        'assignedDoctors',
        'assignedCaregivers',
        'assignedPatients'
    ];

    protectedFields.forEach(field => {
        if (updateData[field] !== undefined) {
            delete updateData[field];
        }
    });

    // 2. If the user tried to update ONLY protected fields, the object is now empty.
    if (Object.keys(updateData).length === 0) {
        throw new AppError("No valid fields provided for update", 400);
    }

    // 3. Delegate the actual database operation to the Repository layer
    // We pass the cleaned updateData to ensure the database only mutates safe fields (e.g., name, height, emergencyContact).
    const updatedUser = await updateUserById(userMetaData.id, updateData);

    // 4. Handle edge case where user was deleted or suspended between token generation and this request
    if (!updatedUser) {
        throw new AppError("User not found or update failed", 404);
    }

    return updatedUser;
}
module.exports = {
    loginUser,
    registerService,
    getMeService,
    updateProfileService
};