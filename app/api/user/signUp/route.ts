import connect from "@/dbConfig/dbconfig";
import User from "@/models/userModel";
import bcrypt from "bcrypt";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {

    try {
        await connect()

        const reqBody = await request.json();
        const { username, email, password } = reqBody;

        const user = await User.findOne({ email });

        if (user) {

            return NextResponse.json({ error: ' user already exists' }, { status: 400 })
        }

        const AddSalt = await bcrypt.genSalt(10);
        const HashedPass = await bcrypt.hash(password, AddSalt)

        const NewUser = new User({
            userName: username,
            email,
            password: HashedPass,
        })

        const SaveUser = await NewUser.save()

        return NextResponse.json(
            {
                message: "user created succesfully",
                success: true,
                SaveUser
            })


    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 })

    }

}
