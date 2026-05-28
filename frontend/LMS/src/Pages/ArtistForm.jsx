import { useState } from "react";
import { createArtist } from "../API/artistApi.js"
import { useNavigate } from "react-router-dom";


function ArtistForm () {
    const [form, setForm ] = useState({
        real_name: "",
        nickname: "",
        age: "",
        nationality: "",
        gender: "",
        genre: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            await createArtist(form);
            alert("Artist Created Successfully")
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

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Artists</h2>
                <input type="text" name="real_name" onChange={handleChange} required placeholder="Enter Artist Real Name" />
                <input type="text" name="nickname" onChange={handleChange} required placeholder="Enter Artist nickname"/>
                <input type="date" name="age" onChange={handleChange} required placeholder="Enter Artist age"/>
                <input type="text" name="nationality" onChange={handleChange} required placeholder="Enter Artist nationality"/>
                <input type="text" name="gender" onChange={handleChange} required placeholder="Enter Artist gender"/>
                <input type="text" name="genre" onChange={handleChange} required placeholder="Enter Artist genre"/>

                <button type="submit">Artist</button>
            </form>
        </div>
    )
}

export default ArtistForm;