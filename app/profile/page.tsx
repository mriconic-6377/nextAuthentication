"use client";
import { useRouter } from "next/navigation";
import axios from "axios";
import React from "react";

export default function profilePage(){
    const router = useRouter();

    const onLogout = async ()=>{
        try {
            await axios.get("/api/user/logout");
            console.log('logout succesfully');
            router.push("/login");

            
        } catch (error: any) {
            console.log(error.message)
            
        }


    }



    return <div className="flex flex-col justify-center items-center h-screen">
        <h1>it is for user :</h1>
        <button 
        className="bg-blue-700 p-2 border-2 rounded-3xl py-2"
      onClick={onLogout}
         > logout</button>
    </div>

}