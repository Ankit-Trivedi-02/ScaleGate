
import { Request, Response } from "express";
import mongoose from "mongoose";

import * as userService from "../services/userService";

// GET ALL USERS
export const getAllUsers = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const users = await userService.getAllUsers();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};


// GET USER BY ID
export const getUserById = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
            return;
        }

        const user = await userService.getUserById(id);

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};


// CREATE USER
export const createUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { name, email } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim()
        ) {
            res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
            return;
        }

        const user = await userService.createUser(
            name.trim(),
            email.trim()
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        });

    } catch (error: any) {
        if (error.code === 11000) {
            res.status(409).json({
                success: false,
                message: "Email already exists"
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to create user"
        });
    }
};


// UPDATE USER
export const updateUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = String(req.params.id);
        const { name, email } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
            return;
        }

        if (name === undefined && email === undefined) {
            res.status(400).json({
                success: false,
                message: "At least one field is required to update"
            });
            return;
        }

        if (
            name !== undefined &&
            (typeof name !== "string" || !name.trim())
        ) {
            res.status(400).json({
                success: false,
                message: "Name must be a non-empty string"
            });
            return;
        }

        if (
            email !== undefined &&
            (typeof email !== "string" || !email.trim())
        ) {
            res.status(400).json({
                success: false,
                message: "Email must be a non-empty string"
            });
            return;
        }

        const user = await userService.updateUser(
            id,
            name === undefined ? undefined : name.trim(),
            email === undefined ? undefined : email.trim()
        );

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });

    } catch (error: any) {
        if (error.code === 11000) {
            res.status(409).json({
                success: false,
                message: "Email already exists"
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: "Failed to update user"
        });
    }
};


// DELETE USER
export const deleteUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
            return;
        }

        const deleted = await userService.deleteUser(id);

        if (!deleted) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete user"
        });
    }
};
