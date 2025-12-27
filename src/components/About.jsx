import React from 'react'

const About = () => {
    return (
        <section id='about' className='mt-25'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-25'>
                <div className='flex justify-center'>
                    <div className='relative'>
                        <img src="/images/gray.png" alt="gray" />
                        <img className='absolute bottom-1 right-2' src="/images/corpman.png" alt="corpman" />
                        <img className='absolute top-8 right-65 hidden lg:block' src="/images/group2.png" alt="group2" />
                    </div>
                </div>
                <div className='flex flex-col space-y-10 px-6 items-center md:items-start'>
                    <h2 className='font-semibold text-2xl lg:text-4xl'>Let your business thrive under our supervision!</h2>
                    <p className='text-lg'>Launch and scale your business with powerful tools designed to simplify your workflow.
                        From onboarding to daily operations, we help you run your business efficiently so you can focus on growth.
                        Let our platform support you every step of the way.</p>

                    <div className='flex items-center gap-6'>
                        <img src="/icons/tick.png" alt="tick" />
                        <span>Intuitive and easy-to-use interface</span>
                    </div>
                    <div className='flex items-center gap-6'>
                        <img src="/icons/tick.png" alt="tick" />
                        <span>Built for faster decision-making</span>
                    </div>

                    <div className='flex items-center gap-6'>
                        <a className="btn font-semibold py-6 px-6 bg-[#FAE0E1] hover:bg-[#E4ACAE]">Get Started Now</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
