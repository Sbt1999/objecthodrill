
import { values } from "../values.js";

const person = { 
    name: 'John', 
    age: 30, 
    greet: function() { console.log('hi'); } 
};

console.log(values(person)); 