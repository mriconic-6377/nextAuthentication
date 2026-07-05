"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";



export default function loginUp(){
    const router = useRouter();
     
    const [user, setUser] = useState({
        
        email: '',
        password: ''
       })

    const onSignup = async () => {
        try {
            const response = await axios.post("/api/user/login", user)
            console.log("login succesfully");
            router.push('/profile')
            
        } catch (error: any) {
            console.log('login failed', error.message)
            
        }



        
    }



    return <div className="flex flex-col gap-1.5 h-screen justify-center items-center ">
        <label htmlFor="">login page</label>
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
        >login here</button>
        <a
        className="bg-white text-black p-2 rounded-xl cursor-pointer" 
        href="/signUp">for signUp</a>
        </div>
}