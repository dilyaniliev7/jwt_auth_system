import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios"

export default function Home() {
    const [username, setUsername] = useState("")
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    useEffect (() => {
        const checkLoggedInUser = async () => {
            try{
                const token = localStorage.getItem("accessToken");
                if (token) {
                    const config = {
                        headers: {
                            "Authorization":`Bearer ${token}`
                        }
                    };
                    const response = await axios.get("http://127.0.0.1:8000/api/user/", config)
                    setIsLoggedIn(true)
                    setUsername(response.data.username)
                }
                else {
                    setIsLoggedIn(false)
                    setUsername("");
                }
            }
            catch(error){
                setIsLoggedIn(false);
                setUsername("");
            }
        };
        checkLoggedInUser()
    }, [])

    const handleLogout = async () => {
        try {
            const refreshToken = localStorage.getItem("refreshToken");
            if(refreshToken){
                await axios.post("http://127.0.0.1:8000/api/logout/", {"refresh": refreshToken})
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                setIsLoggedIn(false);
                setUsername("")
            }
        }
        catch(error){
            console.log("Failed to logout!")
        }
    }
    return (
        <div>
            {isLoggedIn ? (
                <>
            <h2>Hi, {username}.Thanks for logging in!</h2>
            <button onClick={handleLogout}>Logout</button>
            </>
            ):(
            <h2>Please Login</h2>
        )}
        </div>
    )
}