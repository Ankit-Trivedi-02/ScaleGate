import UserModel from "../models/userModel";

export const getAllUsers = async () => {
    return await UserModel.find();
};

export const getUserById = async (id: string) => {
    return await UserModel.findById(id);
};

export const createUser = async (
    name: string,
    email: string
) => {
    const newUser = new UserModel({
        name,
        email
    });

    return await newUser.save();
};

export const updateUser = async (
    id: string,
    name?: string,
    email?: string
) => {

    const updateData: {
        name?: string;
        email?: string;
    } = {};

    if (name !== undefined) {
        updateData.name = name;
    }

    if (email !== undefined) {
        updateData.email = email;
    }

    return await UserModel.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteUser = async (id: string) => {
    return await UserModel.findByIdAndDelete(id);
};