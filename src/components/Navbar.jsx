import React from 'react'

const Navbar = () => {
    return (
        <section id='home'>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a href='#about'>About</a></li>
                            <li><a href='#updates'>Updates</a></li>
                            <li><a href='#pricing'>Pricing</a></li>
                            <li><a href='#contact'>Contact</a></li>
                        </ul>
                    </div>
                    <a href='' className="flex justify-center text-4xl gap-2 font-bold tracking-tighter"> <img src="/icons/logo.jpg" alt="" /> uifry</a>
                </div>
                <div className="navbar-start hidden md:flex font-semibold">
                    <ul className="menu menu-horizontal px-1 flex lg:gap-10 md:gap-4 text-lg">
                        <li><a href='#about'>About</a></li>
                        <li><a href='#updates'>Updates</a></li>
                        <li><a href='#pricing'>Pricing</a></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a href='#contact' className="btn hidden md:flex font-semibold py-6 px-6 bg-[#FAE0E1] hover:bg-[#E4ACAE]">Contact Now</a>
                </div>
            </div>
        </section>
    )
}

export default Navbar
