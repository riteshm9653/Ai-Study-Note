import React from "react";

const HeroSection = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 relative overflow-hidden  max-w-full ">
      {/* Background hexagonal elements */}
      <div className="absolute inset-0 overflow-hidden ">
        {/* Large hexagons */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 opacity-10">
          <div className="w-full h-full border-2 border-blue-400 transform rotate-45 rounded-lg"></div>
        </div>
        <div className="absolute top-1/2 right-1/6 w-24 h-24 opacity-15">
          <div className="w-full h-full border-2 border-blue-500 transform rotate-12 rounded-lg"></div>
        </div>
        <div className="absolute bottom-1/3 right-1/3 w-20 h-20 opacity-20">
          <div className="w-full h-full border-2 border-cyan-400 transform -rotate-12 rounded-lg"></div>
        </div>

        {/* Hexagonal shapes */}
        <div className="absolute top-1/3 right-1/5 w-16 h-16 opacity-20">
          <svg viewBox="0 0 24 24" className="w-full h-full text-blue-400">
            <polygon
              points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
        <div className="absolute top-1/2 right-1/4 w-12 h-12 opacity-25">
          <svg viewBox="0 0 24 24" className="w-full h-full text-cyan-400">
            <polygon
              points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
        <div className="absolute bottom-1/4 right-1/6 w-8 h-8 opacity-30">
          <svg viewBox="0 0 24 24" className="w-full h-full text-blue-300">
            <polygon
              points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Fixed width container */}
      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                AI-Powered Notes,
                <br />
                <span className="text-white">Seamlessly</span>
                <br />
                <span className="text-white">Integrated with GitHub</span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-md">
                Leverage the power of AI to organize, summarize and collaborate
                on your related notes. Keep everything everything in sync with
                your GitHub repositories.
              </p>
            </div>

            <div className="space-y-4">
              <a href="/">
                <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Get Started - Free Trial
                </button>
              </a>

              <div className="pt-2">
                <a
                  href="#"
                  className="text-gray-300 hover:text-white underline text-lg transition-colors duration-300"
                >
                  Learn More about Features
                </a>
              </div>
            </div>

            {/* GitHub Logo - positioned at bottom left */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                <svg
                  className="w-7 h-7 text-gray-900"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="order-1 lg:order-1  w-full flex justify-center">
            <div className="hidden  lg:block  relative w-full max-w-md mx-auto lg:max-w-lg">
              {/* Browser Window Mockup */}
              <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden relative">
                {/* Browser Header */}
                <div className="bg-gray-700 px-4 py-3 flex items-center space-x-2">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-gray-600 rounded px-3 py-1 text-sm text-gray-300 flex items-center">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-xs">github.repositories</span>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Main Content */}
                <div className="bg-gray-900 p-4 lg:p-6 relative rounded-b-lg w-full">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-semibold text-lg">
                      AI Summarization
                    </h3>
                    <button className="text-gray-400 hover:text-white text-sm">
                      Clear Totes
                    </button>
                  </div>

                  {/* Code Editor Mockup */}
                  <div className="bg-gray-800 rounded-lg p-4 mb-6 font-mono text-xs lg:text-sm  text-gray-300">
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <span className="text-gray-500 mr-2">1</span>
                        <span className="text-blue-400">import</span>
                        <span className="text-white ml-1">React</span>
                        <span className="text-gray-400 ml-1">from</span>
                        <span className="text-green-400 ml-1">'react'</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 mr-2">2</span>
                        <span className="text-white"></span>
                      </div>
                      <div className="flex items-center ml-4">
                        <span className="text-gray-500 mr-2">3</span>
                        <span className="text-yellow-400">const</span>
                        <span className="text-white ml-1">App</span>
                        <span className="text-gray-400 ml-1">=</span>
                        <span className="text-blue-400 ml-1">()</span>
                        <span className="text-gray-400 ml-1"></span>
                        <span className="text-white ml-1"></span>
                      </div>
                      <div className="flex items-center ml-8">
                        <span className="text-gray-500 mr-2">4</span>
                        <span className="text-red-400">return</span>
                        <span className="text-white ml-1">(</span>
                      </div>
                      <div className="flex items-center ml-12">
                        <span className="text-gray-500 mr-2">5</span>
                        <span className="text-gray-400">&lt;</span>
                        <span className="text-blue-400">div</span>
                        <span className="text-gray-400">&gt;</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Chat Interface */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">AI</span>
                      </div>
                      <div className="bg-gray-800 rounded-lg px-4 py-2 flex-1">
                        <div className="w-20 h-2 bg-gray-600 rounded"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="bg-blue-600 rounded-lg px-4 py-2 flex-1">
                        <div className="w-16 h-2 bg-blue-500 rounded"></div>
                      </div>
                    </div>
                  </div>

                  {/* Interactions Checklist */}
                  <div className="space-y-2">
                    <div className="text-gray-400 text-sm">Interactions:</div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                          defaultChecked
                        />
                        <span className="text-white">Solid</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                        />
                        <span className="text-gray-400">Inssila</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                        />
                        <span className="text-gray-400">Markdown</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                        />
                        <span className="text-gray-400">Outma</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                        />
                        <span className="text-gray-400">βlndl</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="interaction"
                          className="text-blue-500"
                        />
                        <span className="text-gray-400">ubtrrns</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Character Avatar - positioned inside the mockup */}
                <div className="absolute top-20 -right-6 lg:-right-12 z-10">
                  <div className="relative">
                    {/* Character head */}
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full relative">
                      <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-gray-800 rounded-full"></div>
                    </div>
                    {/* Character body */}
                    <div className="w-12 h-16 lg:w-16 lg:h-20 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-t-2xl mt-1"></div>
                    {/* Character legs */}
                    <div className="w-8 h-6 lg:w-10 lg:h-8 bg-blue-600 mx-auto rounded-b-lg"></div>
                    {/* Character arms */}
                    <div className="absolute top-12 lg:top-14 -left-2 w-3 h-8 lg:w-4 lg:h-10 bg-yellow-400 rounded-full transform -rotate-12"></div>
                    <div className="absolute top-12 lg:top-14 -right-2 w-3 h-8 lg:w-4 lg:h-10 bg-yellow-400 rounded-full transform rotate-12"></div>
                  </div>
                </div>

                {/* Side Panel */}
                <div className="hidden lg:block absolute top-16 -right-32 xl:-right-40 bg-white rounded-lg p-4 w-32 shadow-xl z-20">
                  <div className="space-y-2 text-xs">
                    <div className="text-gray-800 font-medium text-sm">
                      Watersons
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">13/56 Untrucmp</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-gray-600">10 Genuf/Relaunp</span>
                    </div>
                    <div className="text-gray-800 font-medium mt-3">Danilo</div>
                    <div className="text-gray-800 font-medium">Confirma</div>
                    <div className="text-gray-800 font-medium">Nossa</div>
                    <div className="text-gray-600">Markdown</div>
                    <div className="text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
