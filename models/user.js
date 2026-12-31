import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name :{
        type :"String",
        required : true,
    },
    email : {
        type : "String",
        required : true,
    },
    age : {
        type : Number,
        required : true,
        
    }
});

UserSchema.index({email : 1});

const User = mongoose.models.User || mongoose.model("User",UserSchema)

export default User