import React from 'react'
import Heading from '../../components/Heading'

const NewSet = () => {
  return (
    <div className='max-w-screen-2xl mx-auto py-20 px-5'>
       <Heading heading='Stay updated with our newsection ' description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. .'/>

       <div className='flex flex-col md:flex-row justify-center space-x-2'>
        <button className='text-white bg-blue-600 p-2  rounded-md font-semibold cursor-pointer'>Subscribe Now</button>
        <button className='bg-white  shadow-md text-blue-600 font-semibold p-2 rounded-md border-gray-500 border-2 cursor-pointer' >Learn More</button>
      </div>
    </div>
    
  )
}

export default NewSet