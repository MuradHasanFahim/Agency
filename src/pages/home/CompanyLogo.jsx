import React from 'react';
import Heading from '../../components/Heading';
import { FaApple, FaGoogle, FaAmazon, FaMicrosoft, FaFacebook } from "react-icons/fa";

const logos = [
    { icon: FaApple, name: "Apple" },
    { icon: FaGoogle, name: "Google" },
    { icon: FaAmazon, name: "Amazon" },
    { icon: FaMicrosoft, name: "Microsoft" },
    { icon: FaFacebook, name: "Facebook" },
];

const CompanyLogo = () => {
    return (
        <div className='bg-gray-100 py-20'>
            <div className='max-w-screen-2xl mx-auto px-5'>
                <Heading
                    subheading="Our Trusted Partners"
                    heading="Companies We've Worked With"
                    description="We’ve partnered with leading tech companies to bring the best digital experiences to life."
                />

                {/* Logo Container */}
                <div className='mt-12 flex flex-wrap justify-center items-center gap-8 md:gap-12'>
                    {logos.map((logo, index) => (
                        <div
                            key={index}
                            className='bg-white shadow-md rounded-full w-24 h-24 flex items-center justify-center p-6 transition-transform duration-300 hover:scale-110'
                            title={logo.name}
                        >
                            <logo.icon className='text-blue-600 text-4xl' />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CompanyLogo;
