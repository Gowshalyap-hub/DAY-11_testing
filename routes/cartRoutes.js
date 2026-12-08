
import express from "express";
import Cart from "../model/cart.js";

const router = express.Router();

// 1. CREATE - Add cart item
router.post("/", async (req, res) => {
    try {
        const cart = new Cart(req.body);
        const savedCart = await cart.save();

        res.status(201).json({
            message: "Cart item added successfully",
            data: savedCart
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. READ - Get all cart items
router.get("/", async (req, res) => {
    try {
        const carts = await Cart.find();

        res.status(200).json(carts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. READ - Get cart item by ID
router.get("/:id", async (req, res) => {
    try {
        const cart = await Cart.findById(req.params.id);

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 4. UPDATE - Update cart item
router.put("/:id", async (req, res) => {
    try {
        const updatedCart = await Cart.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedCart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart item updated successfully",
            data: updatedCart
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE - Delete cart item
router.delete("/:id", async (req, res) => {
    try {
        const deletedCart = await Cart.findByIdAndDelete(req.params.id);

        if (!deletedCart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart item deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
