import { defaults } from "../defaults.js";

// Test 1: adds missing properties
let obj1 = { name: "Alice" };
let defaults1 = { name: "Unknown", age: 25 };
console.log(defaults(obj1, defaults1));
// Expected: { name: "Alice", age: 25 }

// Test 2: does not overwrite existing properties
let obj2 = { color: "blue" };
let defaults2 = { color: "red", size: "M" };
console.log(defaults(obj2, defaults2));
// Expected: { color: "blue", size: "M" }
