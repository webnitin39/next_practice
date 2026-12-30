
import connectDB from "@/lib/db";


export async function GET(){
    try {
        await connectDB();
        

        return Response.json({
            success : true,
            message : "mongodb connected successfully"

        })
        
        
    } catch (error) {
        console.error("MongoDB Error:", error);
        return Response.json({
            success : false,
            message : "mongodb connection failed"
        },{status : 500})
        
    }
}