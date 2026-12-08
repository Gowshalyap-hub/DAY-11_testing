
import request from "supertest";
import mongoose from "mongoose";

import app from "../app.js";
import Cart from "../model/cart.js";



beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
});

afterEach(async () => {
    await Cart.deleteMany({});
});

afterAll(async () => {
    await mongoose.connection.close();
});

// 1. CREATE - POST
describe("Cart API Testing", () => {

    test("POST - Create a cart item", async () => {
        const response = await request(app)
            .post("/api/cart")
            .send({
                name: "Laptop",
                description: "HP Laptop",
                price: 55000,
                category: "Electronics"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.data.name).toBe("Laptop");
    });

    // 2. READ - GET ALL
    test("GET - Get all cart items", async () => {
        await Cart.create({
            name: "Book",
            price: 500,
            category: "Books"
        });

        const response = await request(app)
            .get("/api/cart");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(1);
    });

    // 3. READ - GET BY ID
    test("GET - Get cart item by ID", async () => {
        const cart = await Cart.create({
            name: "Mobile",
            price: 20000,
            category: "Electronics"
        });

        const response = await request(app)
            .get(`/api/cart/${cart._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Mobile");
    });

    // 4. UPDATE - PUT
    test("PUT - Update cart item", async () => {
        const cart = await Cart.create({
            name: "Old Laptop",
            price: 40000,
            category: "Electronics"
        });

        const response = await request(app)
            .put(`/api/cart/${cart._id}`)
            .send({
                name: "New Laptop",
                price: 60000,
                category: "Electronics"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.data.name).toBe("New Laptop");
    });

    // 5. DELETE
    test("DELETE - Delete cart item", async () => {
        const cart = await Cart.create({
            name: "Watch",
            price: 1500,
            category: "Other"
        });

        const response = await request(app)
            .delete(`/api/cart/${cart._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message)
            .toBe("Cart item deleted successfully");

        const deletedCart = await Cart.findById(cart._id);
        expect(deletedCart).toBeNull();
    });

});
