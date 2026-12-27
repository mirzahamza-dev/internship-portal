import React from 'react'
import {Link} from 'react-router-dom'
const JobCard = ({job}) => {

  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

  return    (
    <Link to={`/job/${job.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-[1.02] transition-transform p-4 cursor-pointer h-full flex flex-col">
    <div className="flex justify-between items-start gap-2">
  <h2 className="text-lg font-bold capitalize">{job.title}</h2>
  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full capitalize">
    {job.job_type}
  </span>
</div>

<p className="text-gray-600 mt-2 capitalize">{job.city}</p>
<span className="self-start mt-2 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full capitalize">
  {job.category}
</span>
<p className="text-gray-500 text-sm mt-2 line-clamp-2 break-all">{job.description}</p>

<div className="mt-auto pt-4">
  <p className="font-semibold whitespace-nowrap">
    Rs. {Number(job.salary).toLocaleString()}
    <span className="text-gray-500 text-sm font-normal"> / month</span>
  </p>
  <span className="block text-center bg-blue-600 text-white text-sm py-2 rounded-lg mt-3">
    View Details
  </span>
</div>
      </div>
    </Link>
  )
}

export default JobCard