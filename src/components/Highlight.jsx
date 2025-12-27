import React from 'react'

const Highlight = () => {
    return (
        <section className='mt-25'>
            <div className='bg-[#3C3679] text-white min-h-50 rounded-lg flex items-center justify-around'>
                <div className='grid flex-col gap-5 lg:grid-cols-3'>
                    <div className='flex items-center gap-5'>
                        <span className='bg-[#FAE0E1] h-12 w-12 rounded-md flex items-center justify-center'>
                            <img src="/icons/ticksquare.png" alt="ticksquare" />
                        </span>
                        <span className='w-80'>Work smarter with tools optimized for speed and clarity</span>
                    </div>
                    <div className='flex items-center gap-5'>
                        <span className='bg-[#F3DEB3] h-12 w-12 rounded-md flex items-center justify-center'>
                            <img src="/icons/ticksquare.png" alt="ticksquare" />
                        </span>
                        <span className='w-80'>Tailor the platform with 100+ flexible customisation options</span>
                    </div>
                    <div className='flex items-center gap-5'>
                        <span className='bg-[#CBCFFA] h-12 w-12 rounded-md flex items-center justify-center'>
                            <img src="/icons/ticksquare.png" alt="ticksquare" />
                        </span>
                        <span className='w-80'>Automate repetitive tasks and save hours every week</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Highlight
