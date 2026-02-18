import React from 'react'
import Heading from '../../components/Heading'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      logo: "/images/logos/logo1.png",
      quote: "Working with this team transformed our business operations. Their solution saved us countless hours and improved our productivity by 40%.",
      initial: "J",
      name: "John Doe",
      position: "CEO, TechCorpt",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      logo: "/images/logos/logo2.png",
      quote: "The implementation was seamless and the results were immediate. Our customer satisfaction scores have never been higher.",
      initial: "S",
      name: "Jane Smith",
      position: "Marketing Lead, BizSoft",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 3,
      logo: "/images/logos/logo1.png",
      quote: "Their technical expertise and customer service are unmatched. We've expanded our partnership to three additional departments.",
      initial: "A",
      name: "Abdul Haque",
      position: "CTO, TechCorp",
      color: "bg-green-100 text-green-600"
    },
    {
      id: 4,
      logo: "/images/logos/logo2.png",
      quote: "From initial consultation to final delivery, every step was professional and results-driven. Highly recommended!",
      initial: "W",
      name: "Watson Smith",
      position: "Director, BizSoft",
      color: "bg-amber-100 text-amber-600"
    }
  ]

  return (
    <div className='bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 px-4 sm:px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-12 md:mb-16'>
          <Heading 
            heading="Client Testimonials" 
            subheading="Trusted by Industry Leaders"
            subheadingClass="text-blue-600 font-medium text-sm uppercase tracking-wider mb-3"
            headingClass="text-3xl md:text-4xl font-bold text-gray-900"
          />
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Hear what our clients say about their experience working with us
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="carousel carousel-center space-x-4 md:space-x-8 p-4 w-full">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                id={`slide${testimonial.id}`}
                className="carousel-item relative w-full md:w-1/2 flex-shrink-0"
              >
                <div className={`bg-white rounded-xl shadow-sm p-8 w-full h-full flex flex-col transition-all duration-300 hover:shadow-md hover:border-blue-200 border border-transparent`}>
                  <div className='mb-6 flex justify-center'>
                    <img 
                      src={testimonial.logo} 
                      alt={testimonial.name} 
                      className="h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className='flex-grow mb-8'>
                    <p className='text-gray-600 text-lg leading-relaxed italic'>
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className='flex items-center space-x-4'>
                    <div className={`flex-shrink-0 ${testimonial.color} h-14 w-14 rounded-full flex items-center justify-center text-xl font-bold`}>
                      {testimonial.initial}
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-800'>{testimonial.name}</h3>
                      <p className='text-sm text-gray-500'>{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-between transform -translate-y-1/2 px-2 md:px-4">
            <a 
              href={`#slide${testimonials.length}`} 
              className="btn btn-circle bg-white text-blue-600 border-none shadow-lg hover:bg-blue-100 transition-all w-12 h-12 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </a> 
            <a 
              href="#slide2" 
              className="btn btn-circle bg-white text-blue-600 border-none shadow-lg hover:bg-blue-100 transition-all w-12 h-12 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((testimonial) => (
              <a 
                key={`dot-${testimonial.id}`}
                href={`#slide${testimonial.id}`}
                className="w-3 h-3 rounded-full bg-gray-300 hover:bg-blue-600 transition-colors"
                aria-label={`Go to testimonial ${testimonial.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonials