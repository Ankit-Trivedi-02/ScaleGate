
import express, { Request, Response } from "express";
import dotenv from "dotenv";

import productRouter from "./routes/productRoutes";
import connectDB from "./config/db";

dotenv.config();

const app = express();

app.use(express.json());

// HEALTH CHECK
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Product service is running"
    });
});

// PRODUCT ROUTES
app.use("/api/products", productRouter);


// START SERVER
const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 3002;
        app.listen(PORT, () => {
            console.log(`Product service running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
