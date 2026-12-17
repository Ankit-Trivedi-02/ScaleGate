
import express, { Request, Response } from "express";
import dotenv from "dotenv";

import orderRouter from "./routes/orderRoutes";
import connectDB from "./config/db";

dotenv.config();

const app = express();

app.use(express.json());


// HEALTH CHECK
app.get("/health", (req: Request, res: Response) => {

    res.status(200).json({
        success: true,
        message: "Order service is running"
    });

});


// ORDER ROUTES
app.use("/api/orders", orderRouter);


// START SERVER
const startServer = async () => {

    try {

        await connectDB();

        const PORT = process.env.PORT || 3003;

        app.listen(PORT, () => {
            console.log(`Order service running on port ${PORT}`);
        });

    } catch (error) {

        console.error("Server startup failed:", error);

        process.exit(1);
    }

};

startServer();
