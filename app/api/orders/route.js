import connectDB from "@/lib/db";
import User from "@/models/user";
import Order from "@/models/Order";



export async function DELETE(request){
    try {
        await connectDB();
        
        const body = await request.json()
        const orders = await Order.findByIdAndDelete(body._id)

        return Response.json({
            success : true,
            message : "order DELETE succcessfully",
            orders,
        })


        
    } catch (error) {
        console.error("get function error" , error)
        return Response.json({
            success : false,
            message : "user order not fetched",

        },{status : 500})
    }
}




export async function GET(){
    try {
        await connectDB();
        const orders = await Order.find().populate("userId","name  email")

        return Response.json({
            success : true,
            message : "order fetch succcessfully",
            orders,
        })


        
    } catch (error) {
        console.error("get function error" , error)
        return Response.json({
            success : false,
            message : "user order not fetched",

        },{status : 500})
    }
}


export async function POST(request){
    try {
        await connectDB();
        
        const body = await request.json()
        const user =await User.findById(body.userId)
        
       
        if(!user){
            return Response.json({
                message : "user not found",
                success : false
            },{status : 404})
        }

        const order = await Order.create({
            product : body.product,
            price : body.price,
            userId : user._id
        })
        

        return Response.json({
            success : true,
            message : "order create successfullly",
            order,
        },{status:201})




        
    } catch (error) {
        console.error("post method failed",error)
        return Response.json({
            success : false,
            message : "failed",

        },{status:500})
    }
}