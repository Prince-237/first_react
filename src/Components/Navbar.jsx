// import React from 'react'
import { useEffect, useState } from 'react';
import { assets } from '../assets/asset'
import './Navbar.css'
// import { FaArrowDown } from "react-icons/fa";
import { FaTimesCircle } from "react-icons/fa";
import { RiBarChartHorizontalLine } from "react-icons/ri";


const Navbar = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (show) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [show])


    return (
        <div className="absolute top-0 left-0 w-full z-10">
            <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
                <div className="w-24 h-16 flex items-center justify-center">
                    <img
                        src={assets.jetour}
                        alt="Logo"
                        className="h-full w-auto object-contain animate-fade"
                    />
                </div>
                <ul className='hidden md:flex gap-7 text-white'>
                    <a href="#header" className='cursor-pointer hover:text-gray-400'>Home</a>
                    <a href="#about" className='cursor-pointer hover:text-gray-400'>About</a>
                    <a href="#projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
                    <a href="#testi" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
                </ul>
                <button className="hidden md:block bg-white px-8 py-2 rounded-full transition-all">Sign Up</button>
                {/* <FaArrowDown className='md:hidden w-7 cursor-pointer' onClick={()=>setShow(true)} /> */}
                <RiBarChartHorizontalLine className='md:hidden w-7 cursor-pointer text-white text-3xl' onClick={() => setShow(true)} />
            </div>
            {/**-------- mobile menu ------------ */}
            <div className={`md:hidden ${show ? 'fixed w-full' : 'h-0 w-0'} bg-white right-0 top-0 bottom-0 overflow-hidden`}>
                <div className='flex justify-end p-6 cursor-pointer'>
                    <FaTimesCircle className='w-6' onClick={() => setShow(false)} />
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                    <a href="#header" onClick={() => setShow(false)} className='px-4 py-2 rounded-full inline-block'>Home</a>
                    <a href="#about" onClick={() => setShow(false)} className='px-4 py-2 rounded-full inline-block'>About</a>
                    <a href="#project" onClick={() => setShow(false)} className='px-4 py-2 rounded-full inline-block'>Projects</a>
                    <a href="#testi" onClick={() => setShow(false)} className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
                </ul>
            </div>
        </div>
    )
}

export default Navbar



