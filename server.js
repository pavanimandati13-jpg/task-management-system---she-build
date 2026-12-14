
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
    path: path.join(__dirname, ".env")
});

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Management API is running successfully!"
    });
});

// Task routes
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();
