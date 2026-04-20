// Convert an object into a list of [key, value] pairs.
// http://underscorejs.org/#pairs

function pairs(obj) {

    let pair = [];
    for(let key in obj){
        let result = [];

        result.push(key, obj[key]);
        pair.push(result);  
    }


    return pair;

}

export {pairs}