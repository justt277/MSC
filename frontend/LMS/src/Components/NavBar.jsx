import { useNavigate, useLocation } from "react-router-dom";



function NavBar() {
    const naviagate = useNavigate();
    const location = useLocation();


    const handleLogout = () => {
        localStorage.removeItem("token");
        naviagate('/', {replace: true});
    };

    const getTitle = () => {
        switch (location.pathname) {
            case '/dashboard':
                return "Dashboard";
            case '/song':
                return "Song";
            case '/artist':
                return "Artist";
            case '/producer':
                return "Producer";
            case '/report':
                return "Report"        
            default:
                return "MUSIC";
        }
    }

    return(
        <nav 
        className="w-full bg-white/10 border border-white/20 backdrop-blur-lg text-white shadow-lg px-6 py-4 flex justify-between items-center ">
            <h1 className="text-xl font-semibold text-gray-200">
                {getTitle()}
            </h1>

            <div className="flex items-center gap-4">
                <button 
                onClick={handleLogout}
                className="w-30 bg-red-500 hover:bg-red-600 p-2 rounded-lg shadow-lg text-lg font-semibold">
                    LogOut
                </button>
            </div>
        </nav>
    )
}

export default NavBar;