import express, { Request, Response } from "express";
import dotenv from "dotenv";

import userRouter from "./routes/userRoutes";
import connectDB from "./config/db";

dotenv.config();

const app = express();

app.use(express.json());

// HEALTH CHECK
app.get("/health", (req: Request, res: Response) => {

    res.status(200).json({
        success: true,
        message: "User service is running"
    });

});

// USER ROUTES
app.use("/api/users", userRouter);


// START SERVER
const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 3001;
        app.listen(PORT, () => {
            console.log(`User service running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();