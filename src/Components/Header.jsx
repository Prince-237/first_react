// import React from 'react'
import Navbar from './Navbar'
// import { motion } from "motion/react"
// import { motion } from "motion/react"
import { motion } from "framer-motion";


const Header = () => {
    return (
        <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{ backgroundImage: "url('/pexels-jetour-georgia-2154700292-33355491.jpg')" }} id='header'>
            <Navbar />
            <motion.div 
            initial={{ opacity: 0, y: 300 }}
            transition={{ duration: 2 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
                <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-width-3xl font-semibold pt-20'>Explore Cars that fit your dreams</h2>
                <div className='space-x-6 mt-16'>
                    <a href="#projects" className='border border-white px-8 py-3 rounded'>Projects</a>
                    <a href="#contact" className='bg-blue-500 px-8 py-3 rounded'>Contact Us</a>
                </div>
            </motion.div>
        </div>
    )
}

export default Header