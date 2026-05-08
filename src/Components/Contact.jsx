// import React from 'react'
import { useState } from "react";
import { toast } from 'react-toastify'; // Import toast
import { motion } from "framer-motion";

const Contact = () => {

    const [isSubmitting, setIsSubmitting] = useState(false); // To disable button during submission

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true); // Disable button

        try {
            const formData = new FormData(event.target);
            formData.append("access_key", "dc416a14-c11d-44c5-b5d3-f324499c6d42");

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                toast.success("Message sent successfully!");
                event.target.reset(); // Clear the form
            } else {
                toast.error(`Failed to send message: ${data.message || "Unknown error"}`);
            }
        } catch (error) {
            toast.error(`An unexpected error occurred: ${error.message}`);
        } finally {
            setIsSubmitting(false); // Re-enable button
        }
    };
    return (
        <motion.div 
        initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1.5 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
        className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='contact'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 font-light'>With Us</span></h1>
            <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi iure mollitia !</p>
            <form onSubmit={onSubmit} action="" className="max-w-2xl mx-auto text-gray-600 pt-8">
                <div className="flex flex-wrap">
                    <div className="w-full md:w-1/2 text-left">Your Name:
                        <input type="text" className="w-full border border-gray-300 rounded py-3 px-4 mt-2" name="Name" placeholder="Your Name" required />
                    </div>
                    <div className="w-full md:w-1/2 text-left md:pl-4">Your Email:
                        <input type="email" className="w-full border border-gray-300 rounded py-3 px-4 mt-2" name="Email" placeholder="Your Email" required />
                    </div>
                </div>
                <div className="my-6 text-left ">
                    Message:
                    <textarea name="Message" className="w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none" placeholder="Message" required></textarea>
                </div>
                <button type="submit" className="bg-blue-600 text-white py-2 px-12 mb-10 rounded" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Message'}</button>
            </form>
        </motion.div>
    )
}

export default Contact