
import { Request, Response } from "express";
import mongoose from "mongoose";

import * as productService from "../services/productService";

// GET ALL PRODUCTS
export const getAllProducts = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        const products = await productService.getAllProducts();

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};


// GET SINGLE PRODUCT
export const getProductById = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
            return;
        }

        const product = await productService.getProductById(id);

        if (!product) {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch product"
        });
    }
};


// CREATE PRODUCT
export const createProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        const {
            name,
            description,
            price,
            stock,
            category
        } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof description !== "string" ||
            typeof category !== "string" || !category.trim() ||
            typeof price !== "number" ||
            !Number.isFinite(price) || price < 0 ||
            !Number.isInteger(stock) || stock < 0
        ) {
            res.status(400).json({
                success: false,
                message: "Valid name, description, category, price and stock are required"
            });
            return;
        }

        const product = await productService.createProduct(
            name.trim(),
            description.trim(),
            price,
            stock,
            category.trim()
        );

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create product"
        });
    }
};


// UPDATE PRODUCT
export const updateProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
            return;
        }

        const {
            name,
            description,
            price,
            stock,
            category
        } = req.body;

        if (
            name === undefined &&
            description === undefined &&
            price === undefined &&
            stock === undefined &&
            category === undefined
        ) {
            res.status(400).json({
                success: false,
                message: "At least one field is required to update"
            });
            return;
        }

        if (
            (name !== undefined &&
                (typeof name !== "string" || !name.trim())) ||

            (description !== undefined &&
                typeof description !== "string") ||

            (category !== undefined &&
                (typeof category !== "string" || !category.trim())) ||

            (price !== undefined &&
                (typeof price !== "number" ||
                    !Number.isFinite(price) || price < 0)) ||

            (stock !== undefined &&
                (!Number.isInteger(stock) || stock < 0))
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid product fields"
            });
            return;
        }

        const updateData = {
            ...(name !== undefined && { name: name.trim() }),
            ...(description !== undefined && {
                description: description.trim()
            }),
            ...(price !== undefined && { price }),
            ...(stock !== undefined && { stock }),
            ...(category !== undefined && {
                category: category.trim()
            })
        };

        const product = await productService.updateProduct(
            id,
            updateData
        );

        if (!product) {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};


// DELETE PRODUCT
export const deleteProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
            return;
        }

        const deleted = await productService.deleteProduct(id);

        if (!deleted) {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};
