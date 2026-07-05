"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";



export default function signUp(){
    const router = useRouter() 
    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''

    })

    const onSignup = async () => {

        try {
            const response = await axios.post("/api/user/signUp", user);
            console.log("signup success", response.data);
            router.push("/login");


            
        } catch (error: any) {
            console.log("sighUp failed", error.message)
        
        }
    }



    return <div className="flex flex-col gap-1.5 h-screen justify-center items-center ">
        <label htmlFor="">signUp page</label>
        <hr />
        <input
        id="email"
         type="Email" 
        placeholder="enter your email" 
        className="p-3 border-2"
        value={user.email}
        onChange={(e) => setUser({...user, email: e.target.value})}
         />
         <hr />
        <input type="username" 
        placeholder="enter your username" 
        className="p-3 border-2"
        value={user.username}
        onChange={(e) => setUser({...user, username: e.target.value})}
        />
        <hr />
        <input
        id="password"
        type="password" 
        placeholder="enter your password" 
        className="p-3 border-2"
        value={user.password}
        onChange={(e) => setUser({...user, password: e.target.value})}
        />
        <button 
        className="bg-white text-black p-2 rounded-xl cursor-pointer"
        onClick={onSignup}
        >signUp from here</button>
        <a
        className="bg-white text-black p-2 rounded-xl cursor-pointer" 
        href="/login">for login</a>
        </div>
}