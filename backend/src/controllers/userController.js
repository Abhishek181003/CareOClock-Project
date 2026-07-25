const AppError = require('../Error/AppError');

async function createUserController(req, res) {
    try {
        const user = await createUserService(req.body);
        return res.status(201).json({
            success: true,
            message: "Successfully created the user",
            data: response,
            errors: {}
        });
    } catch (error) {
        // Fallback to 500 if the error isn't our custom AppError
        const statusCode = error.statusCode || 500;

        // Fallback to a generic message if it's an unexpected server error
        const message = error.statusCode ? error.message : "Internal Server Error";

        // Optional but recommended: Log unexpected 500 errors to your console
        if (!error.statusCode) {
            console.error("UNEXPECTED ERROR:", error);
        }

        return res.status(statusCode).json({
            success: false,
            message: message,
            data: {},
            errors: error.message
        });
    }
}

module.exports = {
    createUserController
}