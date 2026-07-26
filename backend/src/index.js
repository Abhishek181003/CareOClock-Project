const express = require("express");
const cookieParser = require('cookie-parser')

const {PORT} = require('./config/serverConfig');
const authRouter = require('./routes/authRoute');

const connectDB = require("./config/dbConfig");

const app = express();

app.use(cookieParser()); // This is very important for parsing the cookies from request

// Parser for reading json , urlencoded data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Registering Routes
app.use("/auth", authRouter);

app.use((err, req, res, next) => {
    console.log("Global Error Handler:", err);

    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
        error: {
            statusCode: err.statusCode || 500
        }
    });
});

app.listen(PORT , async ()=>{
    console.log(`server is up on port ${PORT}`);
    await connectDB();
})