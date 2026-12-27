import React, { useState } from 'react'
import heroimg from '../assets/heroimg.jpg'
import Category from '../components/Category'
import { useNavigate } from 'react-router-dom'
const Home = () => {
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  const handleSearch = (e)=>{
    e.preventDefault();
  navigate(`/internship?search=${encodeURIComponent(search)}`)
  }


  return (
    <>
      <div className='md:flex bg-white md:justify-between'>
        <div className=' py-5 md:py-20 sm:text-center text-center md:text-left px-4'>
          <h1 className='text-3xl py-5 md:py-0 md:text-6xl font-bold'>Find Your First Internship & Start Your Career</h1>
          <p className='py-5 text-xl font-semibold'>Explore exciting internship opportunities, develop your skills and take the first step towards your dream career.</p>
<form onSubmit={handleSearch} className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 mt-6">
  <input
    type="search"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search internships..."
    className="w-full sm:w-80 border border-gray-300 rounded-lg px-4 py-2"
  />
  <button className="bg-blue-600 text-white rounded-lg px-6 py-2 cursor-pointer hover:bg-blue-700">
    Search
  </button>
</form>
        </div>
        <div className='md:py-5'>
          <img src={heroimg} alt="" className="w-70 mx-auto md:w-full mix-blend-multiply brightness-105" />
        </div>
      </div>
      <Category />
    </>
  )

}

export default Home