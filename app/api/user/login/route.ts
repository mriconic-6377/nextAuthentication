import connect from "@/dbConfig/dbconfig";
import User from "@/models/userModel";
import bcrypt from "bcrypt";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";



export async function  POST(request: NextRequest){
    await connect();
    try {
        
        const resBody = await request.json();
        const {userName, email, password} = resBody;

        const user = await User.findOne({ email });

        if(!user){
        return NextResponse.json({error: "user not exsist"},{status: 400});

        }
        // check if password is valid
        const ValidPass = await bcrypt.compare(password, user.password);
        if(!ValidPass){
            return NextResponse.json({error: "invalid password"},{status: 400})
        }
        
        // create token data

        const TokenData = {
            id: user._id,
            userName: user.userName,
            email: user.email
        }

        //create token

        const token = await jwt.sign(TokenData, process.env.TOKEN_SECRET!, {expiresIn: "1d"})

        const response = NextResponse.json({message: "your logged in",
             success: true})

             response.cookies.set("token", token, {
                httpOnly: true,
             })


             return response
            
        } catch (error: any) {

    return NextResponse.json(
        {error: error.message},
        {status: 500 })
    }
}