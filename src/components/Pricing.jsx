import React from 'react'

const Pricing = () => {

    const cards = [
        {
            plan: "Free",
            title: "Ideal for individuals and getting started.",
            cost: "$0",
            description: "Free forever, great for getting started.",
            features: [
                "Limited Generations(~200/month)",
                "General commercial terms",
                "Access to member gallery",
                "Optional credit top ups",
                "3 concurrent fast jobs"
            ]
        },
        {
            plan: "Pro",
            title: "Best for professionals and growing teams.",
            cost: "$30/mo.",
            description: "Switch to yearly at $200/yr and save $20.",
            features: [
                "Unlimited relaxed generations",
                "General commercial terms",
                "Access to member gallery",
                "optional credit top ups",
                "6 concurrent fast jobs"
            ]
        },
        {
            plan: "Enterprise",
            title: "For high-performing teams in large organisations.",
            cost: "Custom Pricing",
            description: "Tailored pricing for your team's needs",
            features: [
                "60h fast generations",
                "Unlimited relaxed generations",
                "General commercial terms",
                "Access to member gallery",
                "optional credit top ups",
                "12 concurrent fast jobs"
            ]
        }
    ]

    return (
        <section id='pricing' className='mt-25 bg-[#3C3679] text-white p-10 rounded-xl'>
            <div className='flex flex-col text-center space-y-4'>
                <h2 className='font-bold text-5xl'>Purchase a subscription</h2>
                <p className='text-xl text-gray-200 font-semibold'>Choose the plan that works for you</p>
                <div className='space-x-3 my-5'>
                    <span className='font-bold text-lg text-green-500'>Monthly</span>
                    <input
                        type="checkbox"
                        className="toggle border-green-600 bg-green-500 checked:border-orange-500 checked:bg-orange-400 checked:text-orange-800"
                    />
                    <span className='font-bold text-lg text-orange-500'>Yearly</span>
                </div>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-3 gap-10 tracking-tight'>
                {cards.map((card, i) => (
                    <div key={i} className='flex flex-col space-y-5 px-8 py-10 bg-[#FFF7F8] border-[#F3C7CB] text-gray-800 border rounded-lg'>
                        <h3 className='font-bold text-3xl'>{card.plan}</h3>
                        <p className='text-sm font-semibold'>{card.title}</p>
                        <hr className='text-gray-200' />
                        <h3 className='font-semibold text-2xl'>{card.cost}</h3>
                        <p className='text-sm font-semibold'>{card.description}</p>
                        <hr className='text-gray-200' />
                        <ul className="mt-6 space-y-3">
                            {card.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <div className='bg-gray-200 h-4 w-4 text-white flex items-center justify-center rounded-full'>
                                        <img src="/icons/right.png" className="" />
                                    </div>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <div className='mt-auto pt-6'>
                            <button className='w-full border rounded-lg py-5 flex justify-center cursor-pointer font-semibold text-xl text-blue-500 hover:bg-blue-500 hover:text-white'>Get Started</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Pricing
