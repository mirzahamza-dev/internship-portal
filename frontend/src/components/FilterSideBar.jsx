import { FaBars, FaTimes } from "react-icons/fa";
import React, { useState } from 'react'
import { Heading2 } from "lucide-react";
const FilterSideBar = ({ jobs, selected, setSelected }) => {
    const [open,setOpen] = useState(false)
    const groups = [
    { title: "Type", field: "job_type" },
    { title: "City", field: "city" },
  ]
  const toggle = (field, value) => {
    const values = selected[field].includes(value)
      ? selected[field].filter((item) => item !== value)
      : [...selected[field], value];

    setSelected({ ...selected, [field]: values });
  };
  return (
    <>
      <button className="md:hidden bg-blue-600 text-white px-4 py-2 rounded-lg m-3" onClick={() => setOpen(!open)}>
      {open ? <p> Close Filter</p> : 'Open Filter'}
    </button>
    <aside className="md:w-64 hidden md:block bg-gray-100 p-4 md:min-h-96">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Filters</h2>
        <button
          onClick={() => setSelected({ job_type: [], city: [] })}
          className="text-sm text-blue-600 cursor-pointer"
        >
          Clear
        </button>
      </div>
      {groups.map(({ title, field }) => (
        <div key={field} className="border-t border-gray-300 mt-4 pt-4">
          <h3 className="font-semibold">{title}</h3>

          {[...new Set(jobs.map((job) => job[field].trim().toLowerCase()))].map((value) => (
            <label key={value} className="flex items-center gap-2 mt-2 capitalize cursor-pointer">
              <input
                type="checkbox"
                checked={selected[field].includes(value)}
                onChange={() => toggle(field, value)}
              />
              {value}
            </label>
          ))}
        </div>
      ))}
    </aside>
    {
      open &&(
        <aside className=" bg-gray-100 p-4 md:hidden">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Filters</h2>
        <button
          onClick={() => setSelected({ job_type: [], city: [] })}
          className="text-sm text-blue-600 cursor-pointer"
        >
          Clear
        </button>
      </div>
      {groups.map(({ title, field }) => (
        <div key={field} className="border-t border-gray-300 mt-4 pt-4">
          <h3 className="font-semibold">{title}</h3>

          {[...new Set(jobs.map((job) => job[field].trim().toLowerCase()))].map((value) => (
            <label key={value} className="flex items-center gap-2 mt-2 capitalize cursor-pointer">
              <input
                type="checkbox"
                checked={selected[field].includes(value)}
                onChange={() => toggle(field, value)}
              />
              {value}
            </label>
          ))}
        </div>
      ))}
    </aside>
      )
    }
    </>
  );
}
export default FilterSideBar;