import React, { useState,useEffect } from 'react'
import JobCard from '../components/JobCard'
import { useParams } from 'react-router-dom'

const SelectedCategoryPage = () => {
    const {name} = useParams()
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const [job, setJob] = useState([])
    const [loading, setLoading] = useState(true)
    const [error,setError] = useState(null)

    useEffect(()=>{
      fetch(`${BASEURL}/jobs`)
      .then((response)=>{
        if(!response.ok){
          throw new Error("Network is not working good")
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
    },[])
    const categoryJobs = job.filter(
  (job) => job.category.trim().toLowerCase() === name.trim().toLowerCase()
);
console.log("URL:", name, "DB:", job.map((j) => j.category))
  return (
    <>
    {categoryJobs.map((job) => (
  <JobCard key={job.id} job={job} />
))}
{categoryJobs.length === 0 && <p className="p-6 text-center">No jobs in this category</p>}
    </>
  )
}

export default SelectedCategoryPage