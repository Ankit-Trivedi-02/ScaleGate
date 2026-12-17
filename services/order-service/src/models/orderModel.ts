
import mongoose, { Document, Schema } from "mongoose";

export interface OrderItem {
    productId: mongoose.Types.ObjectId;
    productName: string;
    price: number;
    quantity: number;
}

export interface Address {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
}

export interface Order extends Document {
    userId: mongoose.Types.ObjectId;
    items: OrderItem[];
    shippingAddress: Address;
    totalAmount: number;
    status: "PENDING" | "CONFIRMED" | "CANCELLED";
    createdAt: Date;
    updatedAt: Date;
}

const orderItemSchema = new Schema<OrderItem>(
    {
        productId: {
            type: Schema.Types.ObjectId,
            required: true
        },

        productName: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be an integer"
            }
        }
    },
    {
        _id: false
    }
);

const addressSchema = new Schema<Address>(
    {
        street: {
            type: String,
            required: true,
            trim: true
        },

        city: {
            type: String,
            required: true,
            trim: true
        },

        state: {
            type: String,
            required: true,
            trim: true
        },

        pincode: {
            type: String,
            required: true,
            trim: true
        },

        country: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        _id: false
    }
);

const orderSchema: Schema<Order> = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            required: true
        },

        items: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items: OrderItem[]) => items.length > 0,
                message: "Order must contain at least one item"
            }
        },

        shippingAddress: {
            type: addressSchema,
            required: true
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: ["PENDING", "CONFIRMED", "CANCELLED"],
            default: "PENDING"
        }
    },
    {
        timestamps: true
    }
);

const OrderModel = mongoose.model<Order>(
    "Order",
    orderSchema
);

export default OrderModel;
