import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name :{
        type :"string",
        required : true,
    },
    email : {
        type : "string",
        required : true,
    },
    age : {
        type : Number,
        required : true,
        unique : true,
    }
});

const User = mongoose.models.User || mongoose.model("User",UserSchema)

export default User