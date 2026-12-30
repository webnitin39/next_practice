import User from "@/models/user";
import connectDB from "@/lib/db";


export async function PATCH(request,{params}){
    
    try {
        await connectDB()
        
        const {id} =await params
        const body = await request.json()

        const updateUser = await User.findByIdAndUpdate(
            id,
            body,
            {new : true, runValidators:true}
        );

        if(!updateUser){
            return Response.json({
                message : "user not found",
                
            },{ststus :404})
        }

        return Response.json({
            message : "user update successfully",
            success : true,
            user : updateUser
        })


        
    } catch (error) {
        console.error("PATCH Error",error)

        return Response.json({
            success : false,
            message : "update failed",

        },{status :500})
    }
}


export async function DELETE(request,{params}){

    try {
        await connectDB()
        const {id} =await params ;

        const DeleteUser =await User.findByIdAndDelete(id);

        if(!DeleteUser){
            return Response.json({
                message: "user not found",
                success : false,
            },{status : 404})
        }

        return Response.json({
            message : "user deleted successfully",
            success : true,
            user : DeleteUser,
        })
        
    } catch (error) {
    console.error("Error : " ,error)

    return Response.json({ success: false, message: "Delete failed" },
      { status: 500 })
        
    }

}