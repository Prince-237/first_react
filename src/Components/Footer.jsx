// import React from 'react'

import { assets } from "../assets/asset"

const Footer = () => {
  return (
    <div className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden" id="footer">
      <div className="container mx-auto flex flex-col,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,">
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <img className="h-25 w-30 rounded-2xl" src={assets.log} alt="" />
          <p className="mt-4 text-gray-400">Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Voluptatibus accusamus
            error corrupti magnam quasi consectetur.</p>
        </div>
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
          <ul className="text-gray-400 flex flex-col gap-2">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#about" className="hover:text-white">About Us</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#testi" className="hover:text-white">Testimonials</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </ul>
        </div>
        <div className="w-full md:w-1/3">
          <h3 className="text-lg font-bold text-white mb-4">Subscribe to our Newsletter</h3>
          <p className="text-gray-400 mb-4 max-w-80">The Latest news and updates will be sent to your inbox</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Enter your email" className="bg-gray-800 p-2 text-gray-400 md:w-auto w-full rounded border border-gray-600 focus:outline-none focus:ring-2 " />
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500">
        Copyright © 2024 TNPD. All rights reserved.
      </div>
    </div>
  )
}

export default Footer