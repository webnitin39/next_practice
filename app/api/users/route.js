import connectDB from "@/lib/db";
import User from "@/models/user";



export async function GET(request){
    try {
        await connectDB();
        const {searchParams} = new URL(request.url);
        
        const minAge = Number(searchParams.get("minAge"));
        const search = searchParams.get("search") || "";
        const page = Number(searchParams.get("page") || 1);
        const limit = Number(searchParams.get("limit") || 5);
        const sort = searchParams.get("sort") || "createAt";
        const order = searchParams.get("order") === "de" ? -1 :1 ; 

        const filter = {}
       if (minAge !== null) {
           filter.age = { $gte: Number(minAge) };
}
        const skip = (page-1)*limit

        const users = await User.find({...filter , name : {$regex : search , $options : "i"}}).sort({[sort]:order}).skip(skip).limit(limit)


        return Response.json(users)
        
        
    } catch (error) {
        console.error("MongoDB Error:", error);
        return Response.json({
            success : false,
            message : "user request failed"
        },{status : 500})
        
    }
}



export async function POST(request) {
   try {
    await connectDB();
    const body = await request.json()
    const {name , age ,email} = body ;

    if(!name || !age || !email){
        return Response.json({
            success : false,
            message : "all feald are requered"
        },{status : 400})
    }

    const newUser = await User.create({
        name,
        email,
        age,
    })

    return Response.json({
        success : true,
        message : "new user created successfully",
        user : newUser
    },{status : 201});


   } catch (error) {
    console.error("POST Error",error)
    return Response.json({
        message : "Unable to create user",
        success : false ,
        status : 500,
    })
   }

}

export async function PUT(request, { params }) {
    const { id } = await params;
    const updateUser = await request.json();

    return Response.json({
        message: "successfully updated",
        id,
        user: updateUser,
    });
}

export async function PATCH(request) {
    const updateUser = await request.json()

  return Response.json({
    message : "successfuly updated",
     user:updateUser ,

  }) 
}



