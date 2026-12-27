import React from 'react'
import { UserPlus, Search, MousePointerClick } from "lucide-react";

const How_It_Work = () => {
  const steps = [
    { title: "Create Your Profile", text: "Sign up and add your skills.", Icon: UserPlus },
    { title: "Find Internships", text: "Search roles that match your skills.", Icon: Search },
    { title: "Apply Easily", text: "Send your application in a few clicks.", Icon: MousePointerClick },
  ];

  return (
    <section className="px-5 py-12">
      <h1 className="text-3xl font-bold text-center">
        How It <span className="text-blue-600">Works</span>
      </h1>
      <p className="text-center text-gray-600 mt-2">
        Start your internship journey in 3 simple steps.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 max-w-5xl mx-auto">
        {steps.map(({ title, text, Icon }, index) => (
          <div
            key={title}
            className="relative bg-blue-50 border border-blue-100 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <span className="absolute -top-5 w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              {index + 1}
            </span>
            <Icon className="w-12 h-12 text-blue-600 mt-3" />
            <h2 className="font-semibold text-lg mt-4">{title}</h2>
            <p className="text-gray-600 mt-2">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default How_It_Work