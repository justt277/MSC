import { useState } from "react";
import { createProducer } from "../API/ProducerApi.js"
import { useNavigate } from "react-router-dom";


function ProducerForm () {
    const [form, setForm ] = useState({
        name: "",
        artist: "",
        released_date: "",
        producer: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            await createProducer(form);
            alert("Producer Created Successfully")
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
                <h2>Producers</h2>
                <input type="text" name="name" onChange={handleChange} required placeholder="Enter Producer Name" />
                <input type="text" name="address" onChange={handleChange} required placeholder="Enter Producer address"/>
                <input type="date" name="gender" onChange={handleChange} required placeholder="Enter Producer gender"/>
                <input type="text" name="email" onChange={handleChange} required placeholder="Enter Producer email"/>
              <button type="submit">Producer</button>
            </form>
        </div>
    )
}

export default ProducerForm;