import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../API/authentication.js";



function SignUp () {
    const [form, setForm ] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            await registerUser(form);
            alert("User Register Successfully🟢🟢");
            navigate('/login');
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
        <div className="min-h-screen w-full bg-linear-to-bl from-blue-600 via-white to-blue-400 flex items-center justify-center ">
            <form 
            onSubmit={handleSubmit}
            className="max-w-sm bg-white/10 border border-white/20 backdrop-blur-lg p-10 space-y-8 rounded-lg shadow-lg">
                <h2 className="text-2xl text-end font-bold bg-linear-to-r from-blue-600 via-white to-blue-800 bg-clip-text text-transparent">🔐SignUp</h2>
                <input type="text" 
                name="username" 
                onChange={handleChange}  
                placeholder="Enter Your UserName" 
                required
                className="w-full p-3 bg-white/10 border border-white/20 backdrop-blur-lg outlline-none focus:ring-2 focus:ring-blue-400  rounded-lg shadow-lg"/>
                <input 
                type="password" 
                name="password" 
                onChange={handleChange} 
                placeholder="Enter Your Password" 
                required
                className="w-full p-3 bg-white/10 border border-white/20 backdrop-blur-lg outline-none focus:ring-2 focus:ring-blue-400 rounded-lg shadow-lg"/>
                <button 
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-lg text-white"
                >
                  SignUp
                </button>
                <p className="text-xs text-gray-500">you already have ana account?{" "}<Link to="/login" className="text-blue-500">Login</Link></p>
            </form>
        </div>
    )
}

export default SignUp;