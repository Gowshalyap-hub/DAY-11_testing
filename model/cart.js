import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ""
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        enum: ["Electronics", "Clothing", "Books", "Home", "Other"],
        default: "Other"
    }
}, {
    timestamps: true
});

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
