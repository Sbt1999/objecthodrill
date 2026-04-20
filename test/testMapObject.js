import { mapObject } from "../mapObject.js";

const nums = { a: 1, b: 2, c: 3 };

const doubled = mapObject(nums, (val) => val * 2);

console.log(doubled); // { a: 2, b: 4, c: 6 }


const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' };

const updatedObject = mapObject(testObject, function(value, key) {
    if (key === 'name') {
        return 'Rahushan';
    }
    if (key === 'age') {
        return 25;
    }
    if (key === 'location') {
        return 'Bihar';
    }
    return value;
});

console.log(updatedObject);