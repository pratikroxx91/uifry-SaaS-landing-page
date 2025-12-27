import React from 'react'

const Hero = () => {
    return (
        <section id='home' className='mt-25'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-15 space-y-5'>
                <div className='flex flex-col space-y-10 items-center md:items-start'>
                    <h1 className='font-semibold text-4xl lg:text-6xl leading-tight'>Launch a software businesses website today with us!</h1>
                    <p className='text-base sm:text-lg lg:text-xl mt-4 max-w-3xl'>Launch a business today with our help and get it done with amazing launch features, websites and more with uifry. We help business like yours thrive every day and beyond.</p>
                    <div className='flex items-center gap-6'>
                        <a href='#contact' className="btn font-semibold py-6 px-6 bg-[#FAE0E1] hover:bg-[#E4ACAE]">Contact Now</a>
                        <a className="btn text-xl py-6 px-6 bg-white border-[#FAE0E1]"><img src="/icons/arrow.jpg" alt="arrow" /></a>
                        <span className='font-bold'>Book a Demo Today</span>
                    </div>
                    <div className='flex items-center gap-6'>
                        <img src="/icons/star.jpg" alt="star" />
                        <span>Rated 4.9 out of 1200 reviews</span>
                    </div>
                </div>
                <div className='flex justify-center text-center lg:justify-end'>
                    <div className='relative'>
                        <img src="/images/square.jpg" alt="square" />
                        <img className='absolute top-1 right-28' src="/images/corpgirl.png" alt="corpgirl" />
                        <img className='absolute top-8 right-100 hidden lg:block' src="/images/group.png" alt="square" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
