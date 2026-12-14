
const path = require("path");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config({
    path: path.join(__dirname, ".env")
});

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

// Import packages
const express = require("express");
const cors = require("cors");

// Import database and routes
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Home route - Display website
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );
        process.exit(1);
    }
};

// Run server
startServer();
