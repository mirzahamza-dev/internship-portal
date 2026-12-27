import React from 'react'
import { Link } from 'react-router-dom';
import SelectedCategoryPage from '../pages/SelectedCategoryPage';
import { Code, Palette, Megaphone, Database } from "lucide-react";
const Category = () => {

    const categories = [
        { name: "Web Development", Icon: Code },
        { name: "Graphic Design", Icon: Palette },
        { name: "Digital Marketing", Icon: Megaphone },
        { name: "Data Science", Icon: Database },
    ]

    return (
        <>
            <div className='md:flex py-3 justify-center'>
                <h1 className='font-bold text-center md:text-2xl'>Find Your Jobs By <span className='text-blue-600'>Category</span></h1>
            </div>
            <div className='md:grid md:grid-cols-4 gap-5 px-2 pb-5 mt-6'>
                {categories.map(({ name, Icon }) => (
        <Link key={name} to={`/category/${encodeURIComponent(name)}`}>
                    <div
                    key={name}
                    className="bg-blue-50 mt-2 border mx-4 md:mx-0 border-blue-100 rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-md hover:-translate-y-1 transition"
                    >
                        <Icon className="w-9 h-9 text-blue-600" />
                        <p className="font-semibold">{name}</p>
                    </div>
                </Link>
                ))}

            </div>
        </>
    )
}

export default Category