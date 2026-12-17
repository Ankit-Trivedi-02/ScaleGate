
import axios from "axios";
import mongoose from "mongoose";

import OrderModel from "../models/orderModel";

import {
    OrderItem,
    Address
} from "../models/orderModel";

import { serviceConfig } from "../config/serviceConfig";

interface OrderInputItem {
    productId: string;
    quantity: number;
}


// CREATE ORDER
export const createOrder = async (
    userId: string,
    items: OrderInputItem[],
    shippingAddress: Address
) => {

    // 1. VERIFY USER
    try {

        const userResponse = await axios.get(
            `${serviceConfig.userService.baseURL}/api/users/${userId}`,
            {
                timeout: 5000
            }
        );

        if (
            !userResponse.data.success ||
            !userResponse.data.data
        ) {
            throw new Error("Invalid user service response");
        }

    } catch {
        throw new Error(
            "User not found or User Service unavailable"
        );
    }


    // 2. VERIFY PRODUCTS AND CALCULATE TOTAL
    const orderItems: OrderItem[] = [];

    let totalAmount = 0;

    for (const item of items) {

        let productResponse;

        try {

            productResponse = await axios.get(
                `${serviceConfig.productService.baseURL}/api/products/${item.productId}`,
                {
                    timeout: 5000
                }
            );

        } catch {

            throw new Error(
                `Product ${item.productId} not found or Product Service unavailable`
            );

        }

        const product = productResponse.data.data;

        if (
            !product ||
            !productResponse.data.success
        ) {
            throw new Error("Invalid product service response");
        }

        if (product.stock < item.quantity) {
            throw new Error(
                `Insufficient stock for ${product.name}`
            );
        }

        const itemTotal = product.price * item.quantity;

        totalAmount += itemTotal;

        orderItems.push({
            productId: new mongoose.Types.ObjectId(product._id),
            productName: product.name,
            price: product.price,
            quantity: item.quantity
        });
    }


    // 3. CREATE ORDER
    const newOrder = new OrderModel({

        userId: new mongoose.Types.ObjectId(userId),

        items: orderItems,

        shippingAddress,

        totalAmount,

        status: "PENDING"

    });


    // 4. SAVE ORDER IN MONGODB
    return await newOrder.save();

};


// GET ALL ORDERS
export const getAllOrders = async () => {

    return await OrderModel.find().sort({
        createdAt: -1
    });

};


// GET ORDER BY ID
export const getOrderById = async (id: string) => {

    return await OrderModel.findById(id);

};
