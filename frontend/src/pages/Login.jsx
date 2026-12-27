import React, { useState } from 'react'
import toast from "react-hot-toast";
import { saveToken, clearToken, authFetch, getAccessToken } from '../utils/auth'
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

    const [form, setForm] = useState({ username: "", password: "" });
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        try {

            const res = await fetch(`${BASEURL}/token/`, {
                method: "POST",
                headers:
                    { "Content-Type": "application/json", },
                body: JSON.stringify(form)
            })
            const data = await res.json()
            if (res.ok) {
                saveToken(data)
                setMessage("Login SuccessFully")
                toast.success("Login successful!", {
  style: { background: "#16a34a", color: "#fff" },
});
                setTimeout(() => {
                    navigate("/internship")
                }, 400)
            }
            else {
                setMessage(data.detail || "Login Failed: Please Try Again")
                toast.error("Invalid username or password");
            }
        }
        catch (error) {
            setMessage("An error occurred: Please Try Again")
        }
    }

    return (

        <div className='flex min-h-screen items-center justify-center p-6'>
            <div className='max-w-full bg-gray-100 p-15 p-y rounded-3xl shadow-lg'>
                <h2 className='px-4 py-2 font-bold text-2xl text-center rounded-md'>Login</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="username"
                        name='username'
                        onChange={handleChange}
                        value={form.username}
                        placeholder='Username'
                        required
                        className='w-full mt-2 p-2 bg-white border rounded-2xl'
                    />
                    <input
                        type="password"
                        name='password'
                        onChange={handleChange}
                        value={form.password}
                        placeholder='Password'
                        required
                        className='w-full p-2 border bg-white mt-2 rounded-2xl'
                    />
                    <button className='w-full hover:bg-blue-600 bg-blue-500 text-white py-3 mt-2 rounded-4xl'>
                        Login
                    </button>
                </form>
                {message && <p className="mt-3 text-sm">{message}</p>}
                <div className="mt-4 text-sm">
                    Don't have an account?{" "}
                <Link to='/register'
                 className="text-blue-800 hover:underline">

                Sign Up
                </Link>

                </div>
            </div>
        </div>

    )
}

export default Login