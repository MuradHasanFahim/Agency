import React from 'react';
import Heading from '../../components/Heading';
import { FaLinkedinIn, FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";
import { Link } from 'react-router'; // Replace with 'react-router-dom' if using v6+

const teamMembers = [
    {
        id: 1,
        image: "/images/members/person1.png",
        name: "John Doe",
        role: "CEO",
        linkedIn: "https://linkedin.com/in/johndoe",
        twitter: "https://twitter.com/johndoe",
        instagram: "https://instagram.com/johndoe",
        facebook: "https://facebook.com/johndoe",
    },
    {
        id: 2,
        image: "/images/members/person2.png",
        name: "Jane Smith",
        role: "CTO",
        linkedIn: "https://linkedin.com/in/janesmith",
        twitter: "https://twitter.com/janesmith",
        instagram: "https://instagram.com/janesmith",
        facebook: "https://facebook.com/janesmith",
    },
    {
        id: 3,
        image: "/images/members/person3.png",
        name: "Mark Johnson",
        role: "Designer",
        linkedIn: "https://linkedin.com/in/markjohnson",
        twitter: "https://twitter.com/markjohnson",
        instagram: "https://instagram.com/markjohnson",
        facebook: "https://facebook.com/markjohnson",
    },
    {
        id: 4,
        image: "/images/members/person4.png",
        name: "Emily Carter",
        role: "Developer",
        linkedIn: "https://linkedin.com/in/emilycarter",
        twitter: "https://twitter.com/emilycarter",
        instagram: "https://instagram.com/emilycarter",
        facebook: "https://facebook.com/emilycarter",
    },
];

const TeamSection = () => {
    return (
        <div className='bg-gray-100 max-w-screen-2xl mx-auto py-20 px-5'>
            <Heading subheading='Our Team' heading='Meet the Experts' />
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10'>
                {teamMembers.map((member, index) => (
                    <div key={index} className='bg-white shadow-xl rounded-xl overflow-hidden group transition duration-300 hover:shadow-2xl'>
                        {/* Image with hover effect */}
                        <div className='overflow-hidden'>
                            <img
                                src={member.image}
                                className='w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-90'
                                alt={member.name}
                            />
                        </div>

                        {/* Info */}
                        <div className='p-6 text-center'>
                            <h3 className='text-2xl font-bold text-gray-800 mb-1'>{member.name}</h3>
                            <p className='text-base text-gray-500 font-medium mb-4'>{member.role}</p>

                            {/* Social Icons */}
                            <div className='flex justify-center gap-4 mb-5'>
                                <Link to={member.linkedIn} target='_blank'>
                                    <FaLinkedinIn className='text-gray-600 hover:text-blue-700 text-lg transition duration-300' />
                                </Link>
                                <Link to={member.twitter} target='_blank'>
                                    <FaTwitter className='text-gray-600 hover:text-sky-500 text-lg transition duration-300' />
                                </Link>
                                <Link to={member.instagram} target='_blank'>
                                    <FaInstagram className='text-gray-600 hover:text-pink-500 text-lg transition duration-300' />
                                </Link>
                                <Link to={member.facebook} target='_blank'>
                                    <FaFacebookF className='text-gray-600 hover:text-blue-600 text-lg transition duration-300' />
                                </Link>
                            </div>

                            {/* Contact Button */}
                            <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full text-sm transition duration-300'>
                                Contact {member.name.split(" ")[0]}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamSection;
