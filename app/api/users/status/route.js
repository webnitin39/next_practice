import connectDB from "@/lib/db";
import User from "@/models/user";


export async function GET() {
    try {
        await connectDB()  // pahle database connect kiya
         await User.createIndexes();

    // data se totaluser averageAge MaxAge or minAge aggregate kiya  
    //     const status = await User.aggregate([
    //         {
    //             $group : {
    //                 _id : null,
    //                 totalUsers : {$sum : 1},
    //                 averageAge : {$avg :"$age" },
    //                 maximumAge : {$max : "$age"},
    //                 minimumAge : {$min : "$age"}
    //             }
    //         }
    //     ])
    //     return Response.json({
    //         success : true,
    //         status : status[0] ||{
    //             totalUsers:0,
    //             averageAge : 0,
    //             maximumAge : 0,
    //             minimumAge : 0
    //         }
    //     })

      

    // } catch (error) {
    //     console.error("status api error : ", error)
    //     return Response.json({
    //         success: false,
    //         message: "unable to fatch user statics"
    //     }, { status: 500 })
    // }



    // age se grouping karke assending order me aggregate karna 
           const ageGroup = await User.aggregate([
            {
                $group :{
                    _id : "$age",
                    totalUsers : {$sum : 1}
                }
               
            },
            {
                 $sort :{
                    _id : 1
                }
            }
           ])

           return Response.json({
            success : true,
            message : "successful fatch ageGroup",
            ageGroup
           })


    }
    catch (error) {
        console.error("aggregate error",error)
        return Response.json({
            success : false,
            message : "aggregate not run "
        },{status : 500})
    
}


}
