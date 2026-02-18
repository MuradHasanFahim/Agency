import React from 'react';
import Heading from '../../components/Heading';

const pricingPlans = [
    {
        name: "Freelancer",
        monthlyPrice: 25,
        yearlyPrice: 250,
        saves: "$25 USD per month, paid annually",
        features: ["1 Project", "Basic Support", "Access to all templates", "5GB Storage"],
        color: "amber",
    },
    {
        name: "Professional",
        monthlyPrice: 65,
        yearlyPrice: 650,
        saves: "$55 USD per month, paid annually",
        features: ["5 Projects", "Priority Support", "Access to all templates", "25GB Storage", "Advanced Analytics"],
        color: "blue",
    },
    {
        name: "Agency",
        monthlyPrice: 95,
        yearlyPrice: 950,
        saves: "$95 USD per month, paid annually",
        features: ["Unlimited Projects", "24/7 Support", "Access to all templates", "Unlimited Storage", "Custom Branding", "Team Collaboration"],
        color: "violet",
    },
];

const Pricing = () => {
    const [isYearly, setIsYearly] = React.useState(false);

    return (
        <div className='max-w-screen-2xl mx-auto py-20 px-5'>
            <Heading
                heading='Pricing'
                subheading='Choose your Plans'
                description='Our pricing plans are flexible and designed to fit your needs. Choose the one that works best for you.'
            />

            {/* Toggle Switch */}
            <div className='text-center mb-10'>
                <label className='inline-flex items-center cursor-pointer'>
                    <span className='mr-3 text-xl text-gray-700 font-medium'>
                        {isYearly ? "Yearly Pricing" : "Monthly Pricing"}
                    </span>
                    <div className='relative'>
                        <input
                            type="checkbox"
                            className='sr-only'
                            checked={isYearly}
                            onChange={() => setIsYearly(!isYearly)}
                        />
                        <div className='w-14 h-8 bg-gray-300 rounded-full'></div>
                        <div
                            className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-300 ${
                                isYearly ? 'translate-x-6 bg-green-600' : 'bg-blue-600'
                            }`}
                        ></div>
                    </div>
                </label>
            </div>

            {/* Pricing Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10'>
                {pricingPlans.map((plan, index) => {
                    const colorClasses = {
                        amber: 'bg-amber-500 hover:bg-amber-600 text-white',
                        blue: 'bg-blue-600 hover:bg-blue-700 text-white',
                        violet: 'bg-violet-600 hover:bg-violet-700 text-white',
                    };

                    const borderColor = {
                        amber: 'border-amber-500',
                        blue: 'border-blue-600',
                        violet: 'border-violet-600',
                    };

                    return (
                        <div
                            key={index}
                            className={`bg-white shadow-xl rounded-lg overflow-hidden border-t-4 ${borderColor[plan.color]}`}
                        >
                            <div className='text-center p-6'>
                                <h3 className='font-bold text-3xl text-gray-800 mb-2'>{plan.name}</h3>
                                <p className='text-base text-gray-500 italic mb-4'>Best for {plan.name.toLowerCase()}s</p>

                                <p className='font-bold text-5xl text-gray-800 mb-2'>
                                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                                    <span className='text-lg text-gray-500'> / {isYearly ? "year" : "month"}</span>
                                </p>

                                <p className='text-base text-gray-600 mb-6'>{plan.saves}</p>

                                <button
                                    className={`${colorClasses[plan.color]} px-6 py-2 rounded-full text-lg font-semibold transition duration-300`}
                                >
                                    Choose {plan.name}
                                </button>

                                <div className='mt-6 px-6'>
                                    <ul className="text-left text-gray-600 space-y-2">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center">
                                                <span className={`w-2 h-2 mr-3 rounded-full bg-${plan.color}-500`}></span>
                                                <span className="text-base font-medium">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Pricing;
