import { useState } from "react";
import api from "../api/axios";
import "../styles/Login.css"

function Login(){
    const [username ,setUsername] =useState("");
    const [password, setPasdword] =useState("");
    const handleLogin =async(e) => {
        e.preventDefault(); 
        try{
            const response =await api.post("token/",{
                username,
                password,
            });
            const access = response.data.access;
            localStorage.setItem("token",access);
            alert("Login success!");
            window.lpcation.href = "/posts";    




        } catch(error){
            console.error(error);
            alert("login failed");
        }
        
    };

    return(
        <div className="login-container">
            <form className="login-cart" onSubmit={handleLogin}>
                <h2>Login</h2>
                <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)}

                />

                <input type="password" placeholder="Password" onChange={(e) => setPasdword(e.target.value)}/>
                <input type="submit">Login</input>


            </form>


        </div>

    );
}
export default Login;
