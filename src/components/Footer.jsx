import React from 'react'

const Footer = () => {
    return (
        <section className='mt-35 space-y-10'>
            <div className='flex justify-between'>
                <div>
                    <a href='#home' className="flex justify-start text-4xl gap-2 font-bold tracking-tighter"> <img src="/icons/logo.jpg" alt="" /> uifry</a>
                </div>
                <div>
                    <ul className='flex justify-end gap-15 lg:gap-25 font-semibold'>
                        <li><a href='#home'>Home</a></li>
                        <li><a href='#about'>About</a></li>
                        <li><a href='#contact'>Contact</a></li>
                        <li><a href='#faq'>FAQ</a></li>
                    </ul>
                </div>
            </div>
            <hr />
            <div className='flex justify-between mb-10'>
                <span className='text-sm'>
                    All rights reserved ® uifry.com  | Terms and conditions apply!
                </span>
                <div className='flex justify-end gap-6'>
                    <img src="/icons/instagram.png" alt="instagram" />
                    <img src="/icons/flickr.png" alt="flickr" />
                    <img src="/icons/pinterest.png" alt="pinterest" />
                    <img src="/icons/twitter.png" alt="twitter" />
                </div>
            </div>
        </section>
    )
}

export default Footer
