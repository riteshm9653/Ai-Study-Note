import React from "react";
import { FileText, ListTodo, PenTool, Clipboard, Bot } from "lucide-react";

// Main component for the services page
const Servicepage = () => {
  const handleCardClick = (serviceName) => {
    console.log(`${serviceName} card clicked!`);
    // You can add more interactive functionality here, like navigating to a new page or opening a modal.
    // For now, it just logs to the console.
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-['Inter']">
      {/* Main content container */}
      <div className="max-w-7xl mx-auto text-center">
        {/* Header section with GitHub logo */}
        <div className="flex items-center justify-center space-x-2 mb-4">
          {/* GitHub Octocat SVG icon */}
          <svg viewBox="0 0 45 42" fill="#fff" className="w-10 h-10">
            <path d="M22.2703 1.24186C10.6179 1.24186 1.22754 10.5345 1.22754 21.9783C1.22754 30.3047 6.48313 37.2334 14.3793 40.5857C15.4174 40.773 15.7787 40.1838 15.7787 39.6558C15.7787 39.1876 15.728 37.8345 15.6891 36.175C10.3717 37.3623 8.83139 32.9452 8.83139 30.4448C8.18652 28.0253 9.43096 25.1837 9.43096 25.1837C8.35267 22.5247 10.4063 22.0464 10.4063 22.0464C12.7417 22.2155 14.1483 24.5439 14.1483 24.5439C16.2553 26.9856 19.7041 26.3407 20.1723 25.9516C20.2493 24.5551 20.8393 23.799 21.4392 23.3696C16.4956 22.8717 11.3933 20.9276 11.3933 14.8537C11.3933 13.1631 12.0019 11.7505 13.0088 10.6589C12.7904 10.1609 12.1291 8.19534 13.2256 5.76475C15.4432 5.76475 17.802 6.98347 21.0897 8.84202C21.9836 8.59309 22.9147 8.46863 23.8457 8.46863C24.7768 8.46863 25.7079 8.59309 26.6018 8.84202C29.8895 6.98347 32.2483 5.76475 34.4659 5.76475C35.5624 8.19534 34.9011 10.1609 34.6827 10.6589C35.6896 11.7505 36.2982 13.1631 36.2982 14.8537C36.2982 20.9401 31.1837 22.8642 26.2336 23.3696C26.8815 24.0144 27.4299 25.003 27.4299 26.7626C27.4299 28.9313 27.3792 31.994 27.3792 36.0388C27.3792 37.7961 27.3285 39.1939 27.3285 39.6621C27.3285 40.1838 27.6898 40.773 28.7279 40.5857C36.6241 37.2334 41.8797 30.3047 41.8797 21.9783C41.8797 10.5345 32.4893 1.24186 22.2703 1.24186Z" />
          </svg>
          <h2 className="text-white text-2xl font-semibold">GitHub</h2>
        </div>
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 md:mb-12">
          GitHub AI Note Services
        </h1>

        {/* Grid of service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Chat with Documents */}
          <div
            onClick={() => handleCardClick("Chat with Documents")}
            className="group cursor-pointer bg-gray-800 rounded-3xl shadow-lg p-6 text-white flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:bg-gray-700"
          >
            {/* Icon for Chat with Documents */}
            <div className="bg-purple-600 rounded-full p-4 mb-4 transform transition-transform duration-300 group-hover:scale-110">
              <FileText size={32} className="text-white" />
            </div>
            <h3 className="font-semibold text-xl mb-1">Chat with Documents</h3>
            <p className="text-sm text-gray-400">
              Ask questions and get summaries from your PDFs and other documents
              using AI.
            </p>
            <button className="px-5 py-2 mt-2   text -sm font-semibold text-gray-800  bg-white  border-gray-300 rounded-lg shadow-sm hover:bg-blue-400  active:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-all duration-200 disabled:opacity-50">
              Link
            </button>
          </div>

          {/* Card 2: Track Notes */}
          <div
            onClick={() => handleCardClick("Track Notes")}
            className="group cursor-pointer bg-gray-800 rounded-3xl shadow-lg p-6 text-white flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:bg-gray-700"
          >
            {/* Icon for Track Notes */}
            <div className="bg-cyan-600 rounded-full p-4 mb-4 transform transition-transform duration-300 group-hover:scale-110">
              <ListTodo size={32} className="text-white" />
            </div>
            <h3 className="font-semibold text-xl mb-1">Track Notes</h3>
            <p className="text-sm text-gray-400">
              Keep a detailed log of your notes and tasks, seamlessly integrated
              with your GitHub repos.
            </p>
            <button className="px-5 py-2 mt-2   text -sm font-semibold text-gray-800  bg-white  border-gray-300 rounded-lg shadow-sm hover:bg-blue-400  active:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-all duration-200 disabled:opacity-50">
              Link
            </button>
          </div>

          {/* Card 3: AI Note Summary */}
          <div
            onClick={() => handleCardClick("AI Note Summary")}
            className="group cursor-pointer bg-gray-800 rounded-3xl shadow-lg p-6 text-white flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:bg-gray-700"
          >
            {/* Icon for AI Note Summary */}
            <div className="bg-orange-600 rounded-full p-4 mb-4 transform transition-transform duration-300 group-hover:scale-110">
              <PenTool size={32} className="text-white" />
            </div>
            <h3 className="font-semibold text-xl mb-1">AI Note Summary</h3>
            <p className="text-sm text-gray-400">
              Generate concise and accurate summaries of your notes, code, and
              project files.
            </p>
            <button className="px-5 py-2 mt-2   text -sm font-semibold text-gray-800  bg-white  border-gray-300 rounded-lg shadow-sm hover:bg-blue-400  active:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-all duration-200 disabled:opacity-50">
              Link
            </button>
          </div>

          {/* Card 4: Flash Card Service */}
          <div
            onClick={() => handleCardClick("Flash Card Service")}
            className="group cursor-pointer bg-gray-800 rounded-3xl shadow-lg p-6 text-white flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:bg-gray-700"
          >
            {/* Icon for Flash Card Service */}
            <div className="bg-blue-600 rounded-full p-4 mb-4 transform transition-transform duration-300 group-hover:scale-110">
              <Clipboard size={32} className="text-white" />
            </div>
            <h3 className="font-semibold text-xl mb-1">Flash Card Service</h3>
            <p className="text-sm text-gray-400">
              Create flashcards from your notes to help you study and retain key
              information.
            </p>
            <button className="px-5 py-2 mt-2   text -sm font-semibold text-gray-800  bg-white  border-gray-300 rounded-lg shadow-sm hover:bg-blue-400  active:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-all duration-200 disabled:opacity-50">
              Link
            </button>
          </div>
        </div>
      </div>

      {/* Floating AI button in the bottom right corner */}
      <div className="fixed bottom-4 right-4">
        <div className="bg-blue-500 hover:bg-blue-600 transition-colors duration-200 rounded-full w-14 h-14 flex items-center justify-center cursor-pointer shadow-lg transform hover:scale-110">
          <Bot size={28} className="text-white" />
        </div>
      </div>
    </div>
  );
};

// Main App component
export default Servicepage;
