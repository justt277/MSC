import React from "react";
import { Link } from "react-router-dom";
import { FaHeadset, FaProductHunt, FaMusic, FaBook } from "react-icons/fa";


function Sidebar () {
    return(
        <div className="h-screen w-64 bg-gray-900 text-white p-6 flex flex-col">
            <h2 className="text-3xl font-bold text-amber-300 mb-10 text-center tracking-wider">MUSIC</h2>
            <nav className="flex flex-col space-y-5">
                <Link to="/" 
                className="p-3 text-xl">📊Dashboard</Link>
                <Link to="/artist" 
                className="p-2 bg-gray-600 hover:bg-gray-500 text-white text-center rounded-lg font-bold"><FaHeadset color="yellow" size={15}/>Artist</Link>
                <Link to="/producer" 
                className="p-2 bg-gray-600 hover:bg-gray-500 text-white text-center rounded-lg font-bold"><FaProductHunt />Producer</Link>
                <Link to="/song" 
                className="p-2 bg-gray-600 hover:bg-gray-500 text-white text-center rounded-lg font-bold"><FaMusic/>Song</Link>
                <Link to="/report" 
                className="p-2 bg-gray-600 hover:bg-gray-500 text-white text-center rounded-lg font-bold"><FaBook size={15}/>Report</Link>
            </nav>
        </div>
    )
}

export default Sidebar;