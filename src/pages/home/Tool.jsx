import React from 'react'
import { FiSettings, FiCode, FiSmartphone, FiCloud } from "react-icons/fi";

const Tool = () => {

    const tools = [
        {
            icon: FiSettings,
            title: "Customizable Settings",
            description: "Easily configure tools to fit your project requirements.",
        },
        {
            icon: FiCode,
            title: "Developer-Friendly",
            description: "Optimized for developers with clean and efficient code.",
        },
        {
            icon: FiSmartphone,
            title: "Responsive Design",
            description: "Build tools that look great on any device and screen size.",
        },
        {
            icon: FiCloud,
            title: "Cloud Integration",
            description: "Seamlessly connect with cloud services for better productivity.",
        },
    ]


    return (
        <div className='max-w-screen-2xl container mx-auto py-20 px-5'>
            <div className='text-center mb-10'>
                <p className='text-blue-600 font-bold upprecase'>THE TOOLS</p>
                <h3 className='mt-4 text-3xl lg:text-4xl font-bold text-gray-800'>All In One Solution For Your Project</h3>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16'>
                {
                    tools.map((tool, index) => (
                        <div key={index} className='flex flex-col items-center text-center p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition cursor-pointer'>
                            <tool.icon className='text-blue-600 text-4xl mb-4' />
                            <h3 className='text-lg font-bold text-gray-800'>{tool.title}</h3>
                            <p className='text-gray-600 mt-2'>{tool.description}</p>
                        </div>
                    ))
                }
            </div>
            
            <div className='text-center'>
                <button className='bg-blue-600 text-white px-6 py-3 rounded-md  hover:bg-blue-700 transition'>
                    Explore More
                </button>
            </div>
        </div>
    )
}

export default Tool