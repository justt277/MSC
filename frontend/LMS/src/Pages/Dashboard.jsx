import {React} from "react";
import Sidebar from "../Components/SideBar";
import NavBar from "../Components/NavBar";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaMusic, FaHeadphonesAlt } from "react-icons/fa";



function Dashboard(){
    const container = {
        hidden: { opacity: 0},
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            },
        },
    };

    const card = {
        hidden: {opacity: 0, y:25},
        show: {
           opacity:1, y: 0
        }
    }

    return(
        <div className="flex min-h-screen w-full  bg-linear-to-br from-gray-900 via-gray-800 to-black text-white">
            <Sidebar />
           {/* <div className="w-0.5 bg-white rounded-full h-100"></div>*/}
           <div className="flex-1 flex flex-col">
            <NavBar/>
             <div className="p-6 space-y-10">
                <motion.div 
                className=""
                initial={{ opacity: 0, y: -30}}
                animate={{ opacity: 1, y: 0}}
                transition={{duration: 1}}>
                
                    <h1 className="text-4xl font-bold tracking-wider">
                        📊MUSIC DASHBOARD
                    </h1>
                    <p className="text-gray-300 mt-2">
                        Escape Real-World Reality 
                    </p>
                </motion.div>

                <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-col-1 md:grid-cols-3 gap-6">
                    {/*1st card*/}
                    <motion.div
                    variants={card}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 border border-white/20 backdrop-blur-lg rounded-lg p-6 shadow-lg w-80">
                        <p className="text-gray-300">Artists💖</p>
                        <h2 className="text-4xl font-bold text-blue-400 mt-2">
                            Juice Wrld
                        </h2>
                    </motion.div>
                   {/*2nd card*/}
                    <motion.div
                     variants={card}
                     whileHover={{ scale: 1.05}}
                     className="w-80 bg-white/10 border border-white/20 backdrop-blur-lg rounded-xl shadow-xl p-6">
                    <p className="text-gray-300"><FaMusic/>Songs</p>
                    <h2 className="text-4xl font-bold text-green-400 mt-2">
                        Wishing Well
                    </h2>
                    <p className="text-xs text-end text-gray-300 mt-3">#5 on the Billboard Hot 100 in July 2020</p>
                  </motion.div>
                   {/*3rd card*/}
                   <motion.div
                    variants={card}
                    whileHover={{scale: 1.05}}
                    className="w-80 p-6 bg-white/10 border border-white/20 backdrop-blur-lg rounded-lg shadow-lg">
                    <p className="text-gray-300"><FaHeadphonesAlt/>Producer</p>
                    <h2 className="text-3xl font-bold text-cyan-400 mt-2">
                        Dr. Luke and Chopsquad DJ.
                    </h2>
                 </motion.div>
                 
                 {/*WELLCOME LYRICS*/}
                 <motion.div
                 variants={card}
                 whileHover={{ scale: 1.02}}
                 className="w-300 bg-white/20 border border-white/20 backdrop-blur-lg rounded-lg shadow-lg">
                    <div className="flex gap-6 ">
                        <div className="w-1/2 p-6 bg-gray-800  rounded-lg">
                         <p className="text-gray-300 leading-7 text-justify text-xs">
                            Mm-mm, mm-mm-mm-mm, mm-mm-mm, uh
                            I can't breathe (Chopsquad), I can't breathe, 999
                            Waiting for the exhale
                            I toss my pain with my wishes in a wishing well
                            I can't breathe, I'm waiting for the exhale
                            Toss my pain with my wishes in a wishing well
                            Still no luck, but oh, well
                            I still try even though I know I'm gon' fail
                            Stress on my shoulders like a anvil
                            Perky got me itching like a anthill
                            Drugs killing me softly, Lauryn Hill
                            Sometimes I don't know how to feel
                            Ring-ring, phone call from depression
                            You used my past and my memories as a weapon
                            On the other line, I talk to addiction, huh
                            Speaking of the devil, all the drugs, I miss them
                            This can't be real, is it fiction?
                            Somethin' feels broke, need to fix it
                            I cry out for help, do they listen?
                            I'ma be alone until it's finished
                            This is the part where I tell you I'm fine, but I'm lyin'
                            I just don't want you to worry
                            This is the part where I take all my feelings and hide 'em
                            'Cause I don't want nobody to hurt me
                            I can't breathe, I'm waiting for the exhale
                            Toss my pain with my wishes in a wishing well
                            Still no luck, but oh, well
                            I still try even though I know I'm gon' fail
                            It's stress on my shoulders like a anvil
                            Perky got me itching like a anthill
                            Drugs killing me softly, Lauryn Hill
                            Sometimes I don't know how to feel
                            Sometimes I don't know how to feel
                         </p>
                        </div>
                        <div className="w-1/2 bg-gray-800 rounded-lg p-6 ">
                        <p className="text-gray-300 leading-7 text-justify text-xs">
                          Let's be for real
                          If it wasn't for the pills, I wouldn't be here
                          But if I keep taking these pills, I won't be here, yeah
                          I just told y'all my secret, yeah
                          It's tearing me to pieces
                          I really think I need them
                          I stopped taking the drugs and now the drugs take me
                          This is the part where I tell you I'm fine, but I'm lyin'
                          I just don't want you to worry
                          This is the part where I take all my feelings and hide 'em
                          'Cause I don't want nobody to hurt me
                          I can't breathe, I'm waiting for the exhale
                          Toss my pain with my wishes in a wishing well
                          Still no luck, but oh, well
                          I still try even though I know I'm gon' fail
                          It's stress on my shoulders like a anvil
                          Perky got me itching like a anthill
                          Drugs killing me softly, Lauryn Hill
                          Sometimes I don't know how to feel
                        </p>
                    </div>
                    </div>
                 </motion.div>

                </motion.div>

                
                
                <footer className="text-center text-gray-400 text-sm pt-6 border-t border-white/10">
                    {/*hold alt+0169*/}
                    <p>© {new Date().getFullYear()}MUSIC System. All rights reserved.</p>
                    <div>
                    <p className="text-xs mt-1">
                        <Link to="https://www.instagram.com/_j_u_s_t_1_c_e/">
                        https://www.instagram.com/_j_u_s_t_1_c_e/
                        </Link>
                    </p>
                    </div>
                </footer>
             </div>
            </div>
        </div>
    )
}


export default Dashboard;