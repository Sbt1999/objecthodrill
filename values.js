// Return all of the values of the object's own properties.
// Ignore functions
// http://underscorejs.org/#values


function values(obj) {

    let result = [];

    for(let key in obj){
        if(typeof obj[key] != 'function'){

            result.push(obj[key]);
        }
    }

    return result;
}


export {values}