// Fill in undefined properties that match properties on the `defaultProps` parameter object.
// Return `obj`.
// http://underscorejs.org/#defaults

function defaults(obj, defaultProps) {

    
    for(let key in defaultProps){
        if(!obj.hasOwnProperty(key)){
            obj[key] = defaultProps[key];
        }

    }

    return obj;

}

export {defaults}