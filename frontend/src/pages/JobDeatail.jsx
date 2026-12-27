import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'

const JobDeatail = () => {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

  fetch(`${BASEURL}/jobs/${id}`)
  .then((response)=> {
    if(!response.ok){
      throw new Error("Network Error")
    }
    return response.json()
  })
  .then((data)=>{
    setJob(data)
    setLoading(false)
  })
  .catch((error)=>{
    setError(error.message)
    setLoading(false)
  })
    if(loading) {
  return <div>Loading...</div>
}

if (error) {
  return <div>Error: {error}</div>
}
  return (
 <div className="max-w-3xl mx-auto bg-gray-100 mt-5 rounded-2xl p-6">
      <Link to="/internship" className="text-blue-600">← Back</Link>
      <h1 className="text-3xl font-bold mt-4 capitalize">{job.title}</h1>
      <p className="text-gray-600 mt-2 capitalize">
        {job.city} • {job.job_type} • {job.category}
      </p>
      <p className="font-semibold mt-3">
        Rs. {Number(job.salary).toLocaleString()} / month
      </p>
      <h2 className="text-xl font-bold mt-6">Description</h2>
      <p className="mt-2 break-words">{job.description}</p>
      <Link to={`/applypage/${job.id}`}>
      <button className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 rounded-lg mt-6 cursor-pointer">
        Apply Now
      </button>
      </Link>
    </div>
  )
}

export default JobDeatail