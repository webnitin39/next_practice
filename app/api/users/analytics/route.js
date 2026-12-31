import connectDB from "@/lib/db";
import User from "@/models/user";

export async function GET(){
    try {
       await connectDB();

       const result =await User.aggregate([
        {
            $match : {
                age : {$gte : 18}
            }
        },
        {
            $group : {
                _id : "$age",
                totalUser : {$sum : 1}
            }
        },
        {
            $sort : {
                _id :  1
            }
        }
       ])

       return Response.json({
        success : true ,
        message : "success fetch info",
        result,
       })
        
    } catch (error) {
        console.error("fetch error", error);
        return Response.json({
            success : false ,
            message : "fetch failed ",

        },{status : 500})
        
    }
}