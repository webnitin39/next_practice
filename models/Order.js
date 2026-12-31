import mongoose from "mongoose";
import User from "./user";


const OrderSchema = new mongoose.Schema({
    product : {
        type : String,
        required: true,
         },
    price :{
        type : Number,
        required : true,

    },
    userId :{
      type : mongoose.Schema.Types.ObjectId,
      required : true,
      ref : User
    }
})

const Order = mongoose.models.Order || mongoose.model("Order",OrderSchema)

export default Order