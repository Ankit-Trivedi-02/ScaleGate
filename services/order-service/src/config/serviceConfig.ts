import dotenv from "dotenv";

dotenv.config();

export const serviceConfig = {
    userService: {
        baseURL: process.env.USER_SERVICE_URL || "http://localhost:3001"
    },

    productService: {
        baseURL: process.env.PRODUCT_SERVICE_URL || "http://localhost:3002"
    }
};
