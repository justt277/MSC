import { useState, useEffect } from "react";
import { createSong, getSongs, patchSong, deleteSong } from "../API/songApi.js"
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


function SongForm () {
    const [form, setForm ] = useState({
        name: "",
        artist: "",
        released_date: "",
        producer: ""
    });
    const [song, setSong ] =useState([]);

    const navigate = useNavigate();

    const fetchSongs = async () => {
        try {
            const res = await getSongs();
            setSong(res.data.gotSongs)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchSongs();
    }, []);
     
    //handle submit
    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            await createSong(form);
            fetchSongs();
            alert("Song Created Successfully")
        } catch (error) {
            console.log(error);
        }
    }
    
    //handle submit
    const handleChange = async (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    //handle update
    const handleUpdate = async (_id, data) => {

       try{ 
        
        await patchSong(_id, data);
        fetchSongs();
        alert("Song Updated Successfully🎵🎵")
        } catch (error) {
            console.log(error)
        }
    }

    //handle delete by _id
    const handleDelete = async (_id) => {
        try {
            await deleteSong(_id);
            alert("Song Deleted Successfully");
            fetchSongs();
        } catch (error) {
            console.log(error);
        }
    }
    return(
        <div className="w-full min-h-screen bg-linear-to-bl from-gray-900 via-gray-800 to-black flex items-center justify-center gap-6">
            <div className="w-1/4 pl-15 text-gray-400">
            <motion.form onSubmit={handleSubmit}
            initial={{
                opacity: 0,
                y: -50
            }}
            animate={{
                opacity: 1,
                y: 0
            }}
            transition={{
                duration: 0.7
            }}
            className="max-w-sm bg-white/10 border border-white/20 backdrop-blur-lg rounded-lg shadow-lg p-8 space-y-8">
                <h2 className="text-2xl font-bold bg-linear-to-r from-green-400 via-gray-700 to-green-400 bg-clip-text text-transparent text-end">🎶Songs</h2>
                <input type="text" 
                name="name" 
                onChange={handleChange} 
                required 
                placeholder="Enter Song Name" 
                className="w-full p-3 rounded-lg shadow-lg bg-white/10 border border-white/20 backdrop-blur-lg outline-none focus:ring-2 focus:ring-green-400"/>
                <input type="text" 
                name="artist" 
                onChange={handleChange} 
                required 
                placeholder="Enter Song artist"
                className="w-full p-3 rounded-lg shadow-lg bg-white/10 border border-white/20 backdrop-blur-lg outline-none focus:ring-2 focus:ring-green-400"
                />
                <input type="date" 
                name="released_date" 
                onChange={handleChange} 
                required 
                placeholder="Enter Song released_date"
                className="w-full p-3 rounded-lg shadow-lg bg-white/10 border border-white/20 backdrop-blur-lg outline-none focus:ring-2 focus:ring-green-400"
                />
                <input type="text" 
                name="producer" 
                onChange={handleChange} 
                required 
                placeholder="Enter Song producer"
                className="w-full p-3 rounded-lg shadow-lg bg-white/10 border border-white/20 backdrop-blur-lg outline-none focus:ring-2 focus:ring-green-400"
                />
              <button 
              type="submit"
              className="w-full bg-green-700 hover:bg-green-600 p-3 text-white font-semibold rounded-lg shadow-green-900">Song</button>
            </motion.form>
            </div>
            <motion.div 
             initial={{
                opacity: 0,
                y: 50
             }}
             animate={{
                opacity: 1,
                y: 0
             }}
             transition={{
                duration: 0.7
             }}
             whileHover={{
                scale: 1.06,
                y:-10
             }}
             className="w-0.5 bg-gray-400 rounded-lg h-200 mr-50"></motion.div>
            <div className="w-1/2 bg-white/10 border border-white/20 backdrop-blur-lg shadow-lg overflow-x-auto rounded-lg ">
            <div 
            className="text-2xl font-bold bg-linear-to-r from-green-400 via-gray-700 to-green-400 bg-clip-text text-transparent p-2">
                Songs
            </div>
                <table className="w-full text-sm text-left">
                    <thead className="bg-white/10 text-gray-200">
                        <tr>
                            <th className="p-3">Song Name</th>
                            <th className="p-3">Artist</th>
                            <th className="p-3">Producer</th>
                            <th className="p-3">released_date</th>
                            <th className="p-3" colSpan={2}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {song.map((s, index) => (
                            <tr key={s._id} 
                            className={`border-t border-white/10 hover:bg-white/10 transition ${
                                index %2 === 0 ? "bg-white/5" : ""
                            }`}>
                                <td className="px-4 py-2">{s.name}</td>
                                <td className="px-4 py-2">{s.artist?.nickname}</td>
                                <td className="px-4 py-2">{s.producer?.name}</td>
                                <td className="px-4 py-2">{s.released_date}</td>
                                <td>
                                    <button onClick={async () => {
                                        const newName = prompt(
                                            "Enter New Song Name",
                                            s.name
                                        );
                                        const newAName = prompt(
                                            "Enter New artist Name",
                                            s.artist?.nickname
                                        );
                                        handleUpdate(s._id, {
                                            name: newName,
                                            nickname: newAName,
                                        })
                                    }}
                                    className="max-w-sm bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-xs transition ml-2 text-white">
                                        Update
                                    </button>
                                    <button onClick={() => handleDelete(s._id)}
                                        className="max-w-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-xs ml-2 text-white">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SongForm;