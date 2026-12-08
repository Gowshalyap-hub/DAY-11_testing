import { add, subtract, multiply, divide } from "../utils/calculator.js";

describe("Calculator testing", () => {
    
    // Test for addition
    test("should return the sum of two numbers", () => {
        expect(add(10,20)).toBe(30);
    });

    // Test for subtraction
    test("should subtract two numbers", () => {
        expect(subtract(20,10)).toBe(10);
    });

    // Test negative numbers
    test("should add negative numbers", () => {
        expect(add(-10,-20)).toBe(-30);
    });

    // Test for multiplication
    test("should multiply the two numbers", () => {
        expect(multiply(10,20)).toBe(200);
    });

    // Test for division
    test("should divide two numbers", () => {
        expect(divide(20,10)).toBe(2);
    });
    
})

// beforeAll(() => {
//     console.log("Before all tests");
// });

// afterAll(() => {
//     console.log("After all tests");
// });
