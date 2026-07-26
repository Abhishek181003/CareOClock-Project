const jwt = require('jsonwebtoken');
const AppError = require("../Error/AppError");
const { JWT_SECRET } = require('../config/serverConfig');

/*
This middleware help to identify that is user is loggedin or not
*/
async function isLoggedIn(req, res, next) {
    // 1. Read the jwt token of user from the cookie
    const token = req.cookies["authToken"];

    // If token is empty that means user is not logged in
    if (!token) {
        return next(new AppError("Authentication token is missing", 401));
    }
    // 2. verify that that jwt token 
    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        // Since jwt is verified user can acess the resources
        // we will pass user meta data to next middleware

        req.user = {
            email: decoded.email,
            id: decoded.id,
            role: decoded.role
        };
        // 3. If verified then we can that user is logged in and move to next middleware
        next();

    } catch (error) {
        console.log(error);
        return next(new AppError("Invalid or expired authentication token.", 401));
    }
}

function authorize(...roles) {
    // If the middleware is here then it must user is verified using isLoggedIn
    // req object must have user data

    return (req, res, next) => {
        // 1. check if the provided role is in user role or not
        if (!roles.includes(req.user.role)) {
            return next(
                new AppError("You are not authorized.", 403)
            );
        }
        next();
    };
}

module.exports = {
    isLoggedIn,
    authorize
}