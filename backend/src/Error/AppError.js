class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        // Capturing the stack trace for easier debugging
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;