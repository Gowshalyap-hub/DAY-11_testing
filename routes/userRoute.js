import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

//get logged-in user profile
router.get("/profile", authMiddleware, async (req, res) => {

    res.status(200).json({
        msg: "User profile fetched successfully",
        user: req.user
    });
});

//admin-only route
router.get("/admin", authMiddleware, authorizeRoles("Admin"), async (req, res) => {
    res.status(200).json({
        msg: "Admin route accessed successfully",
        user: req.user
    });
});

// member-only route
router.get("/member", authMiddleware, authorizeRoles("User"), async (req, res) => {
    res.status(200).json({
        msg: "Member route accessed successfully",
        user: req.user
    });
});

export default router;