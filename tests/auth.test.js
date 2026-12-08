import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import User from "../model/user.js";

const testEmail = "rahul@gmail.com";
const testPassword = "rahul@123";

const registerTestUser = () => request(app)
    .post("/api/auth/register")
    .send({
        name: "Rahul",
        email: testEmail,
        password: testPassword
    });

beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 15000
    });
});

beforeEach(async () => {
    await User.deleteOne({ email: testEmail });
});

afterEach(async () => {
    await User.deleteOne({ email: testEmail });
});

afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
});

describe("Authentication API", () => {

    test("registers a user and stores a hashed password", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul",
                email: "rahul@gmail.com",
                password: "rahul@123"
            });

        expect(response.status).toBe(201);
        expect(response.body.msg).toBe("User registered successfully");
        expect(response.body.user.email).toBe(testEmail);

        const user = await User.findOne({ email: testEmail });
        expect(user).not.toBeNull();
        expect(user.password).not.toBe("rahul@123");
    });

    test("should not register a user with a duplicate email", async () => {
        await registerTestUser();

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Another User",
                email: testEmail,
                password: "another@123"
            });

        expect(response.status).toBe(400);
        expect(response.body.msg).toBe("User already exists");
    });

    test("should reject registration without password", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Rahul User",
                email: "rahul@gmail.com"
            });

        expect(response.status).toBe(400);
        expect(response.body.msg).toBe("Please enter all fields");
    });

    test("should login with correct credentials", async () => {
        await registerTestUser();

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: testEmail,
                password: testPassword
            });

        expect(response.status).toBe(200);
        expect(response.body.msg).toBe("Login successful");
        expect(response.header["set-cookie"]).toBeDefined();
        expect(response.header["set-cookie"].join(";")).toMatch(/HttpOnly/);
    });
test("should reject login with incorrect password", async () => {
    await registerTestUser();

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "rahul@gmail.com",
                password: "wrongpassword"
            });

    expect(response.status).toBe(401);
    expect(response.body.msg).toBe("Invalid credentials");
});
});