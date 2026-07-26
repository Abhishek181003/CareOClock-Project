const mongoose = require('mongoose');
const dns = require('dns');
const { MONGO_URI } = require('./serverConfig');

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
]);

async function connectDB() {
    try {
        console.log("Connecting to the MongoDB Server...");
        await mongoose.connect(MONGO_URI);
        console.log("Successfully Connected with MongoDB Server...");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
}

module.exports = connectDB;

