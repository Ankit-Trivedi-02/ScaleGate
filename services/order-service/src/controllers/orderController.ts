
import { Request, Response } from "express";
import mongoose from "mongoose";

import * as orderService from "../services/orderService";

import { Address } from "../models/orderModel";


// CREATE ORDER
export const createOrder = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const {
            userId,
            items,
            shippingAddress
        } = req.body;


        // VALIDATE USER ID
        if (
            typeof userId !== "string" ||
            !mongoose.Types.ObjectId.isValid(userId)
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
            return;
        }


        // VALIDATE ITEMS
        if (
            !Array.isArray(items) ||
            items.length === 0
        ) {
            res.status(400).json({
                success: false,
                message: "Order must contain at least one product"
            });
            return;
        }


        for (const item of items) {

            if (
                !item ||
                typeof item.productId !== "string" ||
                !mongoose.Types.ObjectId.isValid(item.productId) ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0
            ) {

                res.status(400).json({
                    success: false,
                    message: "Invalid product ID or quantity"
                });

                return;
            }
        }


        // VALIDATE SHIPPING ADDRESS
        if (
            !shippingAddress ||
            typeof shippingAddress !== "object" ||
            Array.isArray(shippingAddress) ||
            typeof shippingAddress.street !== "string" ||
            !shippingAddress.street.trim() ||
            typeof shippingAddress.city !== "string" ||
            !shippingAddress.city.trim() ||
            typeof shippingAddress.state !== "string" ||
            !shippingAddress.state.trim() ||
            typeof shippingAddress.pincode !== "string" ||
            !shippingAddress.pincode.trim() ||
            typeof shippingAddress.country !== "string" ||
            !shippingAddress.country.trim()
        ) {

            res.status(400).json({
                success: false,
                message: "Invalid shipping address"
            });

            return;
        }


        // CREATE ORDER
        const order = await orderService.createOrder(
            userId,
            items,
            shippingAddress as Address
        );


        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });


    } catch (error) {

        res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong"
        });

    }

};


// GET ALL ORDERS
export const getAllOrders = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const orders = await orderService.getAllOrders();

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });

    }

};


// GET ORDER BY ID
export const getOrderById = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {

            res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });

            return;
        }


        const order = await orderService.getOrderById(id);


        if (!order) {

            res.status(404).json({
                success: false,
                message: "Order not found"
            });

            return;
        }


        res.status(200).json({
            success: true,
            data: order
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Failed to fetch order"
        });

    }

};
