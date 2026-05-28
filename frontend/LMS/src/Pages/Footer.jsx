import React from "react";
import  {FaInstagram } from "react-icons/fa"


function Footer () {
    return (
        <div>
            <footer className="text-center text-gray-400 text-sm pt-6 border-t border-white/10">
                    {/*hold alt+0169*/}
                <p>© {new Date().getFullYear()}MUSIC System. All rights reserved.</p>
                <div>
                    <p className="text-xs mt-1">
                        <Link to="https://www.instagram.com/_j_u_s_t_1_c_e/">
                        <FaInstagram color="yellow" size={15}/>
                        https://www.instagram.com/_j_u_s_t_1_c_e/
                        </Link>
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Footer