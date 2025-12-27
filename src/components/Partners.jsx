import React from 'react'

const Partners = () => {
    return (
        <section className='mt-25 hidden lg:block'>
            <div className='border border-gray-400 rounded-lg py-12 px-12 flex items-center justify-around'>
                <div className=''>
                    <h3 className='font-bold text-lg'>Trusted by over 100+ business worldwide</h3>
                </div>
                <div className='h-14 w-14 rounded-full bg-[#3290E8] flex items-center justify-center'>
                    <img src="/icons/intercom.png" alt="intercom" />
                </div>
                <div className='h-14 w-14 rounded-full bg-[#5FCF80] flex items-center justify-center'>
                    <img src="/icons/treehouse.png" alt="treehouse" />
                </div>
                <div className='h-14 w-14 rounded-full flex items-center justify-center'>
                    <img src="/icons/zapier.png" alt="zapier" />
                </div>
                <div className='h-14 w-14 rounded-full bg-[#1FB6FF] flex items-center justify-center'>
                    <img src="/icons/m.png" alt="m" />
                </div>
                <div className='h-14 w-14 rounded-full flex items-center justify-center'>
                    <img src="/icons/vector.png" alt="vector" />
                </div>
                <div className='h-14 w-14 rounded-full bg-linear-to-b from-[#00AAFF] to-[#2255FF] flex items-center justify-center'>
                    <img src="/icons/shazam.png" alt="shazam" />
                </div>
            </div>
        </section>
    )
}

export default Partners
