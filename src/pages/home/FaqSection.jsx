import React from 'react'
import Heading from '../../components/Heading'

const faqs = [
    {
        id: 1,
        question: "Who should use the app?",
        answer: "Our app is designed for freelancers, professionals, and agencies looking to streamline their workflow, manage projects efficiently, and deliver quality results. It's ideal for anyone in need of project management and collaboration tools."
    },
    {
        id: 2,
        question: "What is included with my subscription?",
        answer: "Your subscription includes access to all the tools for project management, communication features, real-time collaboration, and unlimited access to templates, along with customer support based on your plan."
    },
    {
        id: 3,
        question: "How do I get paid?",
        answer: "Payments are processed through secure payment gateways such as PayPal, Stripe, or bank transfer. You can track your earnings directly through your account dashboard."
    },
    {
        id: 4,
        question: "Is my personal information safe?",
        answer: "Yes! We take your privacy seriously. We use encryption and secure payment methods to ensure your data and personal information are protected at all times."
    },
    {
        id: 5,
        question: "How can we get in touch?",
        answer: "You can contact us via email at support@ourapp.com, or through our live chat available on the website. Our support team is always ready to assist you with any queries you may have."
    }
];

const FaqSection = () => {
    const [expandedFAQ, setExpandedFAQ] = React.useState(null)

    const toggleFAQ = (id) => {
        setExpandedFAQ(expandedFAQ === id ? null : id)
    }

    return (
        <div className='bg-gradient-to-b from-gray-50 to-gray-100 py-20 px-5'>
            <div className='max-w-screen-xl mx-auto'>
                <Heading 
                    subheading='faqs' 
                    heading='Frequently Asked Questions' 
                    subheadingClass="text-blue-500 font-medium"
                    headingClass="text-3xl md:text-4xl font-bold text-gray-800"
                />

                <div className='w-full max-w-4xl mx-auto mt-12 space-y-4'>
                    {faqs.map((faq) => (
                        <div 
                            key={faq.id}
                            className={`bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 border border-gray-100 hover:shadow-md ${
                                expandedFAQ === faq.id ? 'ring-2 ring-blue-500' : ''
                            }`}
                        >
                            <button
                                className='w-full p-6 text-left flex justify-between items-center focus:outline-none'
                                onClick={() => toggleFAQ(faq.id)}
                                aria-expanded={expandedFAQ === faq.id}
                                aria-controls={`faq-${faq.id}`}
                            >
                                <h3 className='text-lg md:text-xl font-semibold text-gray-800'>{faq.question}</h3>
                                <span className={`ml-4 shrink-0 transition-transform duration-300 text-blue-500 ${
                                    expandedFAQ === faq.id ? 'rotate-180' : ''
                                }`}>
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        className="h-6 w-6" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                    >
                                        <path 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            strokeWidth={2} 
                                            d="M19 9l-7 7-7-7" 
                                        />
                                    </svg>
                                </span>
                            </button>

                            <div
                                id={`faq-${faq.id}`}
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                                    expandedFAQ === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                            >
                                <div className='px-6 pb-6 pt-2 text-gray-600'>
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FaqSection