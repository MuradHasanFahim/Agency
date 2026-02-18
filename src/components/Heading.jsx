import React from 'react'



// const Heading = (props) => {
//   return (
//     // <div className='text-center mb-10'>
//     //     <p className='text-blue-600 font-semibold uppercase'>{props.subheading}</p>
//     //     <h2 className='text-3xl lg:text-4xl font-bold text-gray-600'>{props.heading}</h2>
//     //     {
//     //         props.description && <p className='text-gray-600 mt-4'>{props.description}</p>
//     //     }
//     // </div>

    
//   )
// }

const Heading = (props) => {
    // console.log("Props received in Heading:", props);
    return (
      <div className='text-center mb-10'>
        <p className='text-blue-600 font-semibold uppercase'>{props.subheading}</p>
        <h2 className='text-3xl lg:text-4xl font-bold text-gray-600 mt-3 sm:w-3/5 leading-normal lg:leading-snug capitalize mx-auto'>{props.heading}</h2>
        {
          props.description && <p className='text-gray-600 mt-4 sm:w-3/5 text-base mx-auto'>{props.description}</p>
        }
      </div>
    );
  };

export default Heading