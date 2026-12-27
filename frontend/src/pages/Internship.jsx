import React from 'react'
import { useState,useEffect } from 'react';
import JobCard from '../components/JobCard';
import FilterSideBar from '../components/FilterSideBar';
import { useSearchParams } from 'react-router-dom';

const Internship = () => {

  const [params] = useSearchParams();
  const query = (params.get("search") || "").toLowerCase()
  const [job,setJob] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)
  const [selected, setSelected] = useState({ job_type: [], city: [] })

  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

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

const filteredJobs = job.filter((item) =>
  item.title.toLowerCase().includes(query) &&
  Object.entries(selected).every(
    ([field, values]) =>
    values.length === 0 || values.includes(item[field].trim().toLowerCase())
  ))

  if(loading) {
  return <div>Loading...</div>
}

if (error) {
  return <div>Error: {error}</div>
}

  return (
    <div className="md:flex md:justify-between gap-2 md:p-5">
     <FilterSideBar jobs={job} selected={selected} setSelected={setSelected} />

      <div className="flex-1 bg-gray-50 md:p-4">
        <h1 className='flex items-center mt-3 md:mt-0 justify-center text-2xl font-bold'>Internships and Jobs Lists</h1>
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 p-6 md:p-2">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((item) => <JobCard key={item.id} job={item} />)
          ) : (
            <p className="text-center text-2xl col-span-full">No jobs found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Internship