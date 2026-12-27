import toast from "react-hot-toast";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { clearToken, getAccessToken } from "../utils/auth";


function Navbar() {
    const[open,setOpen] = useState(false)
    const isLoggedIn = !!getAccessToken()
    const navigate = useNavigate()
const handleLogout = () => {
    clearToken()
    toast.success("LogOut successful!", {
  style: { background: "#16a34a", color: "#fff" },
});
    navigate('/login')
}
    return (
        <>
            <div className="flex justify-between px-5 bg-gray-100 shadow-md">
                <Link to='/'>
                    <h1 className="py-4 md:py-5 text-xl font-bold md:text-2xl">INTERNSHIP HIRING</h1>
                </Link>
                    <button className="md:hidden transition  text-2xl" onClick={() => setOpen(!open)}>
  {open ? <FaTimes /> : <FaBars />}
</button>
                
                <div className="hidden md:flex items-center gap-5">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "font-bold border-b-2 border-blue-400" : "text-gray-700"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink to='/internship' className={({ isActive }) => isActive ? "font-bold border-b-2 border-blue-400" : "text-gray-700"}>
                        Internships
                    </NavLink>
                    <NavLink to='/how_it_work' className={({ isActive }) => isActive ? "font-bold border-b-2 border-blue-400" : "text-gray-700"}>
                        How It Works
                    </NavLink>

                </div>
                <div className="md:flex hidden items-center text-xl gap-2 ">
                    {
                        !isLoggedIn ? (

<>
                            
                    <Link to="/login">
                    <button className="bg-blue-600 text-white font-medium px-5 py-1.5 rounded-lg hover:bg-blue-700">Login</button>
                    </Link>

                    <Link to='/register'>
                    <button className="bg-blue-600 text-white font-medium px-5 py-1.5 rounded-lg hover:bg-blue-700">SignUp</button>
                </Link>
                        </>
                        ):(
                        <button onClick={handleLogout} className="bg-blue-600 text-white font-medium px-5 py-1.5 rounded-lg hover:bg-blue-700">
                        Logout
                        </button>
                        )
                    } 

                </div>
            </div>
            {open && (
    <div className="md:hidden flex flex-col gap-4 px-5 py-4 bg-gray-100" onClick={() => setOpen(false)}>
        <Link to="/">Home</Link>
        <Link to="/internship">Internships</Link>
        <Link to="/how_it_work">How It Works</Link>

        {!isLoggedIn ? (
            <>
                <Link className="bg-blue-500  text-white w-15 px-1 py-1 rounded-md" to="/login">Login</Link>
                <Link className="bg-blue-500  text-white w-15 px-1 py-1 rounded-md" to="/register">SignUp</Link>
            </>
        ) : (
            <button className="text-left text-white w-15 px-1 py-1 rounded-md bg-blue-500" onClick={handleLogout}>Logout</button>
        )}
    </div>
)}
        </>
    )
}

export default Navbar