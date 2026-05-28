import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../API/authentication.js";



function SignIn () {
    const [form, setForm ] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const res = await loginUser(form);
            localStorage.setItem('token', res.data.token)
            alert("User Login Successfully🟢🟢");
            navigate('/dashboard');
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-bl from-white via-blue-400 to-white">
            <form 
            onSubmit={handleSubmit}
            className="max-w-sm rounded-lg shadow-lg  bg-white/10 border  backdrop-blur-lg p-8 space-y-10">
                <h2 className="text-3xl font-bold bg-linear-to-r from-white via-blue-700 to-white bg-clip-text text-transparent text-center">Login</h2>
                <input 
                type="text" 
                name="username" 
                onChange={handleChange}  
                placeholder="Enter Your UserName"
                className="w-full p-3 bg-white/10 border border-white/20  backdrop-blur-lg outline-none focus:ring-2 focus:ring-blue-400 text-white rounded-lg"/>
                <input 
                type="password" 
                name="password" 
                onChange={handleChange} 
                placeholder="Enter Your Password"
                className="w-full p-3 bg-white/10 border  backdrop-blur-lg outline-none focus:ring-2 focus:ring-blue-400 text-white rounded-lg "/>
                <button 
                type="submit"
                className="w-full bg-linear-to-bl from-white via-blue-400 to-white p-3 rounded-lg shadow-lg text-white">Login</button>
                <p 
                className="text-xs text-white text-center">you don't have account{" "}<Link to="/register" className="text-blue-500 hover:bg-text-800 hover:underline">SignUp</Link></p>
            </form>
        </div>
    )
}

export default SignIn;