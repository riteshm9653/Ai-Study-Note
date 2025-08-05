import React from "react";
import Sidebar from "../Services/Sidebar";
import luffyImg from "../../assets/luffy.webp";
import heroin from "../../assets/heroin.webp";
import naruto from "../../assets/naruto.webp";
import spiderman from "../../assets/spiderman.jpg";

// ...existing code...

import TestimonialCard from "../Services/TestimonialCard ";
import FeatureCard from "../Services/FeatureCard";
import {
  IoLogoOctocat,
  IoChatbubbleOutline,
  IoDocumentTextOutline,
  IoAnalytics,
  IoFlashOutline,
} from "react-icons/io5";

// Import your dummy images (replace with actual paths or public URLs)
// For demonstration, I'm using placeholder URLs. In a real project,
// you'd import them like:
// import avatar1 from './assets/avatar1.jpg';
// import avatar2 from './assets/avatar2.jpg';
// etc.

const testimonials = [
  {
    avatar: luffyImg, // Replace with actual image path
    name: "Luffy D. Monkey",
    rating: 5,
    text: "omv rusttztzanfordemante and your he cerrteptio, al yeed yoyour",
  },
  {
    avatar: naruto, // Replace with actual image path
    name: "Naruto Uzumaki",
    rating: 4,
    text: "Yon al Heer iritzation AI Study Note. to otione siloeriuanhat djation.",
  },
  {
    avatar: heroin, // Replace with actual image path
    name: "Heroin",
    rating: 5,
    text: "Tnaet comt attietenolents sering nizdihno Gorntte, prime sumiry.",
  },
  {
    avatar: spiderman, // Replace with actual image path
    name: "Spiderman",
    rating: 4,
    text: "Wov va su oi codontyertc pojjoe snecl hty hciies Ncicradhog.",
  },
];

const features = [
  {
    icon: <IoChatbubbleOutline className="text-white text-xl" />,
    title: "Chat with PDF",
    description: "Chaw project synchronization dv,costiriand tha core service.",
  },
  {
    icon: <IoDocumentTextOutline className="text-white text-xl" />,
    title: "Track Notes",
    description: "Chaw Noiqa:Study Note pnceotizon pour dooreen ception.",
  },
  {
    icon: <IoAnalytics className="text-white text-xl" />,
    title: "AI Note Summary",
    description: "Tnaet project ey anayep atti ba Djode.",
  },
  {
    icon: <IoFlashOutline className="text-white text-xl" />,
    title: "Flash Card Service",
    description: "Flash Card Scrwale:as and requies yon bkialound begtlen.",
  },
];

const Testimonial = () => {
  return (
    <div className="flex h-screen m-auto  p-4 font-inter  w-full mx-auto bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 border-t border-gray-700">
      {/* Main Container */}
      <div className="bg-[#1C1C1E] rounded-3xl shadow-lg flex   w-full  justify-center items-center overflow-hidden  justify-between items-center">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Header */}
          <header className="flex justify-between items-center mb-10">
            <div className="text-white">
              <h1 className="text-3xl font-bold">Seamless AI Study Note</h1>
              <h2 className="text-xl text-octocat-light-gray mt-1">KRN Team</h2>
            </div>
            /*
            <div className="flex items-center space-x-4">
              <button className="text-octocat-light-gray hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </button>
              <button className="text-octocat-light-gray hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </button>
              */
            </div>
          </header>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Testimonials Section */}
            <div className="lg:col-span-2 xl:col-span-2">
              <h3 className="text-white text-xl font-semibold mb-4">
                Testimonials
              </h3>
              <div className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard key={index} {...testimonial} />
                ))}
              </div>
            </div>

            {/* Features Section */}
            <div className="lg:col-span-1 xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
