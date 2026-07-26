const { loginUser, registerService, getMeService, updateProfileService } = require("../services/authService");
const catchAsync = require("../utils/catchAsync");

const login = catchAsync(async (req, res, next) => {
    const response = await loginUser(req.body);

    res.cookie("authToken", response, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'strict', // Mandatory to prevent CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
        success: true,
        message: "Login Successfully",
        data: {},
        errors: {}
    });
});

const logout = catchAsync(async (req, res, next) => {
    res.clearCookie("authToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
        data: {},
        errors: {}
    });
});

const registerController = catchAsync(async (req, res, next) => {
    const response = await registerService(req.body);

    return res.status(201).json({
        success: true,
        message: "Successfully created the user",
        data: response,
        errors: {}
    });
});

const getMeController = catchAsync(async (req, res, next) => {
    const response = await getMeService(req.user);

    return res.status(200).json({
        success: true,
        message: "Successfully fetched the user",
        data: response,
        errors: {}
    });
});

const updateProfileController = catchAsync(async (req,res,next) => {
    const response = await updateProfileService(req.user , req.body);

    return res.status(200).json({
        success: true,
        message: "Successfully Updated the user",
        data: response,
        errors: {}
    });
})

module.exports = {
    login,
    logout,
    registerController,
    getMeController,
    updateProfileController
};