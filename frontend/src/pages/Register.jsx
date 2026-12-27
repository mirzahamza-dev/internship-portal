import toast from "react-hot-toast";
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {


    const [form, setForm] = useState({username:"",email:"",password:"",password2:""})
    const [message,setMessage] = useState("")
    const navigate = useNavigate()
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        setMessage("")

        try {
            const res = await fetch(`${BASEURL}/register/`,{
                method:"POST",
                headers:{
                    'Content-Type': 'application/json'
            },
            body:JSON.stringify(form)
            })
            const data = await res.json()
            if(res.ok){
                toast.success("Account Created successful!: Now Redireacting to Login ", {
  style: { background: "#16a34a", color: "#fff" },
});
                setMessage("Account Created: redirecting to Login")
                setTimeout(() => {
                    navigate("/login")
                }, 1000);
            }
            else{
                setMessage(data.username || data.password || JSON.stringify(data))
            }
        } catch (error) {
            error(error)
            toast.success("SignUp Failed!", {
  style: { background: "#16a34a", color: "#fff" },
});
            setMessage("Signup failed")
        }
    }

  return (

    <div>
        
       <div className='flex  min-h-screen items-center justify-center p-6'>
            <div className='max-w-full bg-gray-100 p-15 p-y rounded-3xl shadow-lg'>
                    <h2 className="text-2xl font-bold mb-4 ">SignUp</h2>
                <form onSubmit={handleSubmit} className="space-y-3 flex flex-col gap-2">
                    <input
                     name="username"
                     onChange={handleChange}
                     value={form.username}
                     placeholder="Username"
                     required
                     className='border border-black rounded-md'
                     />
                     <input type="email"
                     name="email"
                     onChange={handleChange}
                     value={form.email}
                     placeholder="Email"
                     required
                     className='border border-black rounded-md'
                     />
                     <input type="password"
                     name="password"
                     onChange={handleChange}
                     value={form.password}
                     placeholder="Password"
                     required
                     className='border border-black rounded-md'
                     />
                     <input type="password"
                     name="password2"
                     onChange={handleChange}
                     value={form.password2}
                     placeholder="2nd Password"
                     required
                     className='border border-black rounded-md'
                     />
                     <button className="w-full bg-blue-500 text-white py-2 rounded">
                         Create Account</button>
                </form>
                {message && <p className="mt-3 text-sm">{message}</p>}
    </div>
</div>
</div>

  )
}
export default Register