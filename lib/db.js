
import mongoose from "mongoose";


const MONGODB_URI = process.env.MONGODB_URI;
if(!MONGODB_URI){
    throw new Error("MONGODB_URI uri is missing")
}


let cached = globalThis.mongoose

if(!cached){
    cached = globalThis.mongoose={
        conn : null,
        promise : null
    }
}

 async function connectDB(){
    if(cached.conn){
        return cached.conn
    }

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URI ,{
            autoIndex : true
        })
    }

    try {
        cached.conn = await cached.promise
        
    } catch (error) {
        cached.promise = null;
        throw  error.message
    }

    return cached.conn
}
export default connectDB