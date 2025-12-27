import React from 'react'

const Contact = () => {
    return (
        <section id='contact' className='mt-25'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-25'>
                <div className='flex flex-col space-y-10 items-center md:items-start'>
                    <h2 className='font-semibold text-2xl lg:text-4xl'>Grow your business with data-driven insights</h2>
                    <p className='text-lg'>Make smarter decisions with real-time analytics designed to guide your business growth.
                        Track performance, understand customer behavior, and take confident steps toward scaling your operations.
                        Everything you need to grow — in one platform.</p>
                    <div className='space-y-5'>
                        <h5 className='font-bold'>We help every business grow smarter</h5>
                        <input className='border border-gray-400 rounded-md w-100 h-15 font-semibold px-10' type="text" placeholder='Full Name' />
                        <input className='border border-gray-400 rounded-md w-100 h-15 font-semibold px-10' type="text" placeholder='Email Address' />
                        <div className='flex items-center gap-6'>
                            <a className="btn font-semibold w-100 py-6 px-6 bg-[#FAE0E1] hover:bg-[#E4ACAE]">Contact Now</a>
                        </div>
                    </div>

                </div>
                <div className='flex justify-center'>
                    <div className='relative'>
                        <img src="/images/gray.png" alt="gray" />
                        <img className='absolute bottom-0 right-28' src="/images/corpgirl2.png" alt="corpgirl2" />
                        <img className='absolute top-30 left-50 hidden lg:block' src="/images/group3.png" alt="group3" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
