import toast from "react-hot-toast";
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { authFetch, clearToken, getAccessToken } from '../utils/auth';
const ApplicationPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resume,setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  useEffect(() => {
    fetch(`${BASEURL}/jobs/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network Error")
        }
        return res.json()
      })
      .then((data) => {
        setJob(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div>Loading....</div>
  }
  if (error) {
    return <div>Error:{error}</div>
  }

  const formData = new FormData();
  formData.append("job",id)
  formData.append("resume",resume)
  formData.append("cover_letter", coverLetter);

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setMessage("")
    if(!getAccessToken()){
      toast.error("Please login first")
      navigate("/login")
      return
    } 
    try {
      const res = await authFetch(`${BASEURL}/applications/`,{
        method: "POST",
        body:formData
      });
      
      if(res.status === 401){
        clearToken()
        toast.error("Session expired, please login again")
        navigate('/login')
        return
      }
      const data = await res.json()
      console.log(data)
      if (res.ok) {
        toast.success("Application submitted!")
        setMessage("Application send successfully")
        setTimeout(() => {
                    navigate("/internship")
                }, 2000)
        setResume(null)
        setCoverLetter("")
        e.target.reset()
      }
      else{
        setMessage(data.resume?.[0] || data.detail || "Something went wrong");
      }
    } catch{

       setMessage("Network error, please try again")

    }
  }
  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6">Error: {error}</div>

  return (
    <div className='max-w-5xl mx-auto bg-gray-100 mt-5 rounded-2xl p-6'>

      <h1 className='pt-5 text-center text-3xl font-bold uppercase text-blue-600'><span className='font-semibold text-black'>Apply For </span>{job.title}</h1>
      <form onSubmit={handleSubmit} className=' flex flex-col gap-4 mt-6'>
        <label className='font-semibold'>
          resume (PDF, Max 2MB)
          <input
           type="file"
           accept='.pdf'
           required
           onChange={(e)=> setResume(e.target.files[0])}
           className="block w-full text-sm text-gray-500 border border-gray-300 rounded-lg cursor-pointer file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"

           />
        </label>
         <label className="font-semibold">
          Cover Letter (optional)
          <textarea
            rows={5}
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            className="w-full mt-1 p-2 border bg-white rounded-lg font-normal"
          />
        </label>

        <button className="bg-blue-600 text-white py-3 rounded-lg cursor-pointer hover:bg-blue-700">
          Submit Application
        </button>
      </form>

        {message && <p className="mt-3 text-sm">{message}</p>}
        
    </div>
    
  )
}

export default ApplicationPage