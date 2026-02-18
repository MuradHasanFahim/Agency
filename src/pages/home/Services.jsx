import React from 'react'
import Heading from '../../components/Heading'
import { FiActivity, FiCompass, FiTruck, FiCalendar } from "react-icons/fi";



const services = [
    {
        icon: FiCalendar,
        title: "Customizable Settings",
        description: "Nibh nullam vitae semper pharetra sit enim id. Ut eu non massa nec. Proin eget semper orci suspendisse in ornare adipiscing phasellus mauris. Velit faucibus at habitasse tempor sit odio ac commodo dui. ",
    },
    {
        icon: FiCompass,
        title: "Developer-Friendly",
        description: "Sed et pulvinar donec sed et, nisl dolor amet. Mollis aliquet volutpat ullamcorper ac sed lectus iaculis. Fringilla sed placerat commodo bibendum integer. Diam ut magna eleifend consectetur. ",
    },
    {
        icon: FiActivity,
        title: "Responsive Design",
        description: "Nunc amet, tempor morbi ligula ut faucibus gravida. Accumsan, suspendisse mus quisque pellentesque id vulputate hendrerit. Donec ipsum nibh elementum platea proin egestas gravida consectetur sit.",
    },
    {
        icon: FiTruck,
        title: "Cloud Integration",
        description: "Pellentesque auctor adipiscing lacus viverra. Neque, nulla in amet eget. Arcu, nibh purus urna amet sagittis quis tellus etiam eget. Ultrices egestas a tristique aliquet odio varius. ",
    },
]

const Services = () => {
    return (
        <div className='max-w-scren-2xl bg-white container mx-auto py-20 px-5'>
            <div className='text-center w:1/2'>
                <Heading
                    subheading="SERVICES"
                    heading="Explore Our Range Of Professional Services Tailored To Meet Your Business Needs"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 md:w-4/5 mx-auto mb-16'>
                {
                    services.map((services, index) => (
                        <div className='flex flex-col items-center text-center p-6 shadow-xl hover:scale-x-105 hover:scale-y-105 hover:rounded-md transition-transform duration-300 cursor-pointer' key={index}>
                            <services.icon className='text-blue-600 text-4xl mb-4' />
                            <p className='text-gray-600 mt-2 md:px-10 '>{services.description}</p>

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

export default Services