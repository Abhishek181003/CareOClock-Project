const express = require("express");
const {PORT} = require('./config/serverConfig');
const userRouter = require('./routes/userRoute');

const app = express();

app.use(cookieParser()); // This is very important for parsing the cookies from request

// Parser for reading json , urlencoded data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Registering Routes
app.use("/user", userRouter);

app.listen(PORT , ()=>{
    console.log(`server is up on port ${PORT}`);
})