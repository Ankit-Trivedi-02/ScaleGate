
import mongoose, { Document, Schema } from "mongoose";

export interface Product extends Document {
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
}

const productSchema: Schema<Product> = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        stock: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: Number.isInteger,
                message: "Stock must be an integer"
            }
        },

        category: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const ProductModel = mongoose.model<Product>(
    "Product",
    productSchema
);

export default ProductModel;
