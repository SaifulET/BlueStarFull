import React, { useState } from 'react';
import layer1 from "../assets/Layer_1.png";
import axios from 'axios';

const Modals = () => {
  // State for form values
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    msg: ""
  });

  const [status, setStatus] = useState(""); // for success/error message

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await axios.post("/sendmsg", {  // <-- change this URL to your backend POST API
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ email: "", subject: "", message: "" }); // reset form
      } else {
        setStatus("Failed to send message. Try again!");
      }
    } catch (error) {
      setStatus("Error: " + error.message);
    }
  };

  return (
    <div className="relative bg-black flex justify-center items-center py-24">
      {/* Connect Overlay */}
      <div className="flex flex-col lg:flex-row items-center gap-6 p-5 lg:p-12 bg-black/80 w-[852px] h-[652px] relative rounded-2xl">
        
        {/* Left Side: Logo & Subtitle */}
        <div className="flex flex-col items-center gap-6 w-[366px]">
          <img src={layer1} alt="Logo" className="w-[250px] h-[46.37px]" />
          <p className="text-white font-poppins font-medium text-[16px] leading-[24px] text-center">
            Join Us - in building timeless spaces, creating lasting values.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="flex flex-col items-center gap-6 w-[366px]">
          <div className="flex flex-col items-center gap-3 w-full">
            <h3 className="text-white font-poppins font-semibold text-[28px] leading-[36px] text-center">
              Let's Connect
            </h3>
            <p className="text-white font-poppins font-medium text-[16px] leading-[24px] text-center">
              Have questions or ideas? Connect with us—we're here to help bring your vision to life!
            </p>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            <div className="flex flex-col gap-2">
              <label className="text-white font-poppins text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full h-[52px] px-4 py-3 bg-[#E8F4FF] text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white font-poppins text-sm">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full h-[52px] px-4 py-3 bg-[#E8F4FF] text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white font-poppins text-sm">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full h-[208px] px-4 py-3 bg-[#E8F4FF] text-gray-800 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] bg-[#1890FF] border-2 border-white text-white font-poppins font-medium text-[16px] rounded-md hover:bg-blue-700 transition"
            >
              Connect
            </button>
          </form>

          {/* Status message */}
          {status && <p className="text-white mt-2">{status}</p>}
        </div>
      </div>
    </div>
  );
};

export default Modals;
