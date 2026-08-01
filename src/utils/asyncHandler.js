

const asyncHandler = (func)=>{
    return async function(req, res, next){
        Promise.resolve(func(req, res))
        .catch((error)=> next(error))
    }
}

export default asyncHandler;