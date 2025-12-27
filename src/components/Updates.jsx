import React from 'react'

const Updates = () => {
    return (
        <section id='updates' className='mt-25'>
            <div>
                <div className='flex text-center flex-col space-y-5'>
                    <h3 className='text-4xl font-semibold'>Our latest updates for you here!</h3>
                    <p>What's happening around the world</p>
                </div>
                <div className='grid grid-cols-3 gap-4 mt-15'>
                    <div className='flex flex-col space-y-5'>
                        <img src="/images/growth.png" alt="growth" />
                        <span>Growth</span>
                        <h5 className='text-2xl font-bold'>15 ways to grow your Saas in 21 days with no money</h5>
                    </div>
                    <div className='flex flex-col space-y-5'>
                        <img src="/images/career.png" alt="career" />
                        <span>Career</span>
                        <h5 className='text-2xl font-bold'>Why everyone is moving towards subscriptions today</h5>
                    </div>
                    <div className='flex flex-col space-y-5'>
                        <img src="/images/design.png" alt="design" />
                        <span>Design</span>
                        <h5 className='text-2xl font-bold'>9 ways to make it quick and never look back again in your life</h5>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Updates
