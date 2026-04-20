import { keys } from "../keys.js";

const person = { name: 'John', age: 30, city: 'NYC' };
console.log(keys(person)); 
// Should output: ['name', 'age', 'city']