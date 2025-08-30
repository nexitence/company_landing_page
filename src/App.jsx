import React from "react";
import logo from '../src/assets/logo.png';
import robot from '../src/assets/Gemini_Generated_Image_68pa2668pa2668pa-removebg-preview.png';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-10 bg-[#FFFFFF] relative">
      {/* Logo aligned left */}
      <div className="absolute top-6 left-6">
        <img 
          src={logo} 
          alt="Logo" 
          className="h-14"
        />
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-7xl font-bold text-gray-900 leading-tight mt-20">
        Something Amazing is <br /> <span className="text-[#C4D3FF]">Coming Your Way!</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-700 mt-4 text-base md:text-lg">
        We’re working hard to bring you an incredible digital experience. <br />
        Stay connected for updates!
      </p>

      {/* Button */}
      <div className="mt-6">
        <a 
          href="mailto:contact@example.com"
          className="inline-block bg-[#C4D3FF] hover:bg-[#aebafc] text-black font-semibold px-6 py-3 rounded-full shadow-md transition duration-300"
        >
          Contact us →
        </a>
      </div>

      {/* Robot with Gradient Glow */}
      <div className="relative flex items-center justify-center mt-10 w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto">
        {/* Gradient Glow */}
        <div
          className="absolute rounded-full blur-3xl opacity-70 w-[90%] h-[90%]"
          style={{
            background: "linear-gradient(135deg, #C4D3FF, #EDFCFF, #D8D8D8)",
            animation: "gradientMove 8s ease infinite",
            backgroundSize: "400% 400%",
          }}
        ></div>

        {/* Robot Image */}
        <img
          src={robot}
          alt="Robot working"
          className="relative w-full max-w-xs md:max-w-sm lg:max-w-xs drop-shadow-xl"
        />
      </div>
    </div>
  );
}
