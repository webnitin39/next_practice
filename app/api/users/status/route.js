import connectDB from "@/lib/db";
import User from "@/models/user";


export async function GET(){
    try {
    await connectDB()

    const status = await User.aggregate([
        {
            $group : {
                _id : null,
                totalUsers : {$sum : 1},
                averageAge : {$avg :"$age" },
                maximumAge : {$max : "$age"},
                minimumAge : {$min : "$age"}
            }
        }
    ])
    return Response.json({
        success : true,
        status : status[0] ||{
            totalUsers:0,
            averageAge : 0,
            maximumAge : 0,
            minimumAge : 0
        }
    })


} catch (error) {
    console.error("status api error : ",error)
    return Response.json({
        success : false,
        message : "unable to fatch user statics"
    },{status : 500})
}
}