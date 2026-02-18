import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import bannerImg from '../../assets/banner.png'
import { FaRegPlayCircle } from "react-icons/fa";


const Hero = () => {

    const [showModel, setShowModel] = React.useState(false);

    function openModel() {
        setShowModel(true);
    }
    function closeModel() {
        setShowModel(false);
    }






    return (
        <div className='bg-gray-300'>
            <div className='max-w-screen-2xl container mx-auto py-20 px-5 flex flex-col lg:flex-row justify-between items-center '>
                {/* left side */}
                <div className='lg:w-1/2 text-center lg:text-left '>
                    <h1 className='capitalize text-4xl font-bold text-gray-800 mb-4'>Creative web design for business </h1>
                    <p className='text-lg text-gray-600 mb-6'>Jhon thousands of business already growing with pur solution. Lets help you take your business to the next level!</p>
                    <div className='flex flex-col lg:flex-row space-x-2 justify-center lg:justify-start'>
                        <button className=' bg-blue-600 text-white px-6 py-3 rounded-md flex justify-center items-center space-x-2 hover:bg-blue-700 transition '>
                            <span className='font-bold'>Get Started</span>
                            <FaArrowRight />
                        </button>

                        <button className='border border-blue-600  px-6 py-3 rounded-md hover:bg-blue-600 hover:text-white text-blue-600 transition'>Contact Us</button>

                    </div>
                </div>

                {/* right side */}
                <div className='lg:w-1/2 mt-10 lg:mt-0 flex justify-end relative'>
                    <div className='relative group'>
                        <img src={bannerImg} alt="" className='rounded-lg shadow-md' />
                        <button onClick={openModel} className=' absolute inset-0 flex justify-center items-center rounded-lg group-hover:opacity-75'><FaRegPlayCircle className='text-white text-5xl hover:text-blue-600' /></button>

                    </div>


                </div>

                {

                    showModel && (<div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-1'>
                        <div className='bg-white p-5 rounded-lg shadow-lg relative max-w-xl w-full'>
                            <button onClick={closeModel} className='absolute top-3 right-3 text-3 text-white bg-black text-lg hover:text-white px-2 rounded-full'>&times;</button>
                            <iframe className='w-full aspect-video'width="560" height="315" src="https://www.youtube.com/embed/x4rFhThSX04?si=KCi8hnYmNKCbpPJh" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                        </div>

                    </div>)
                }
            </div>
        </div>
    )
}

export default Hero