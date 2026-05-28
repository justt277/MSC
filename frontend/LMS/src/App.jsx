import React from "react";
import { Routes , Route, Navigate} from "react-router-dom"
import SignIn from "./Pages/SignIn.jsx";
import SignUp from "./Pages/SignUp.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import ArtistForm from "./Pages/ArtistForm.jsx";
import SongForm from "./Pages/SongForm.jsx";
import ProducerForm from "./Pages/ProdeucerForm.jsx";
import ReportPage from "./Pages/Report.jsx";



function App() {
  return(
    <div >
      <Routes>
        <Route path="/" element={<Navigate to="/login"/>}/>
        <Route path="/login" element={<SignIn />}/>
        <Route path="/register" element={<SignUp/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/artist" element={<ArtistForm />}/> 
        <Route path="/song" element={<SongForm />}/> 
        <Route path="/producer" element={<ProducerForm />}/> 
        <Route path="/report" element={<ReportPage />}/> 
      </Routes>
    </div>
  )
}

export default App