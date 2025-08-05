import React from "react";

const FeatureCard = ({ icon, title, description, isActive = false }) => {
  return (
    <div className="group relative overflow-hidden">
      {/* Background with gradient and hover effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800/50 to-gray-900/80 rounded-xl backdrop-blur-sm"></div>

      {/* Subtle border glow */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 p-px">
        <div className="rounded-xl bg-gray-800/90 h-full w-full"></div>
      </div>

      {/* Card content */}
      <div className="relative bg-gray-800/40 backdrop-blur-md rounded-xl p-6 border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 h-48 flex flex-col justify-between group-hover:transform group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-purple-500/10">
        {/* Header section */}
        <div className="flex items-start space-x-4 mb-4">
          {/* Enhanced icon container */}
          <div className="relative">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 group-hover:from-purple-600/30 group-hover:to-blue-600/30 group-hover:border-purple-400/50 transition-all duration-300">
              <div className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                {icon}
              </div>
            </div>
            {/* Subtle glow effect */}
            <div className="absolute inset-0 rounded-lg bg-purple-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Title */}
          <div className="flex-1">
            <h3 className="text-white text-lg font-semibold group-hover:text-purple-100 transition-colors duration-300 leading-tight">
              {title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 mb-4">
          <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
            {description}
          </p>
        </div>

        {/* Enhanced pagination dots */}
        <div className="flex items-center justify-center space-x-2 mt-auto">
          <div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-purple-400 shadow-lg shadow-purple-400/50"
                : "bg-gray-500 hover:bg-gray-400"
            }`}
          ></div>
          <div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              !isActive
                ? "bg-white shadow-lg shadow-white/50"
                : "bg-gray-500 hover:bg-gray-400"
            }`}
          ></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full hover:bg-gray-400 transition-colors duration-300"></div>
        </div>

        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent rounded-xl pointer-events-none"></div>

        {/* Hover highlight effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-blue-600/5 to-cyan-600/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default FeatureCard;
