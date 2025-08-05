// src/components/Sidebar.jsx
import React from "react";
import { IoLogoOctocat } from "react-icons/io5"; // Install react-icons if you use this

// You'll need to install react-icons: npm install react-icons

const Sidebar = () => {
  return (
    <div className="w-20  bg-octocat-dark  flex flex-col  h-80  items-center py-8 rounded-l-2xl  bottom-7   top-6 right-0 fixed mx-2">
      <div className="mb-16">
        <IoLogoOctocat className="text-white text-4xl" />
      </div>
      {/* Assuming a mobile-like UI on the left */}
      <div className="w-16 h-28 bg-octocat-gray rounded-xl flex items-center justify-center mb-8 relative overflow-hidden">
        {/* Inner circle with some abstract design */}
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full absolute"></div>
        <div className="w-8 h-8 bg-black rounded-full absolute opacity-50"></div>
        <div className="relative z-10 text-white text-sm">
          {/* You could place a small icon or text here if needed */}
        </div>
      </div>
      <div className="flex flex-col items-center">
        <IoLogoOctocat className="text-white text-4xl" />
        <span className="text-white text-sm mt-1">Octocat</span>
      </div>
    </div>
  );
};

export default Sidebar;
