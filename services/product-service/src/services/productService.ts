
import ProductModel from "../models/productModel";

// GET ALL PRODUCTS
export const getAllProducts = async () => {
    return await ProductModel.find();
};

// GET PRODUCT BY ID
export const getProductById = async (id: string) => {
    return await ProductModel.findById(id);
};

// CREATE PRODUCT
export const createProduct = async (
    name: string,
    description: string,
    price: number,
    stock: number,
    category: string
) => {
    const newProduct = new ProductModel({
        name,
        description,
        price,
        stock,
        category
    });

    return await newProduct.save();
};

// UPDATE PRODUCT
export const updateProduct = async (
    id: string,
    updateData: {
        name?: string;
        description?: string;
        price?: number;
        stock?: number;
        category?: string;
    }
) => {
    return await ProductModel.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

// DELETE PRODUCT
export const deleteProduct = async (id: string) => {
    return await ProductModel.findByIdAndDelete(id);
};
