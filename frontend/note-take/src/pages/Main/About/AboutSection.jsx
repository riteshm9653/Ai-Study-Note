import React from "react";

const AboutSection = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800  mt-4   to-blue-900 relative overflow-hidden">
        {/* Background Code Snippets */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-green-400 font-mono text-sm">
            <div>function processNotes() {"{}"}</div>
            <div className="ml-4">const data = await fetch('/api/notes');</div>
            <div className="ml-4">return data.json();</div>
            <div>{"}"}</div>
          </div>
          <div className="absolute top-32 right-20 text-blue-400 font-mono text-sm">
            <div>// AI-powered analysis</div>
            <div>const insights = ai.analyze(notes);</div>
            <div>console.log(insights);</div>
          </div>
          <div className="absolute bottom-20 left-20 text-purple-400 font-mono text-sm">
            <div>git commit -m "Added AI features"</div>
            <div>git push origin main</div>
          </div>
          <div className="absolute bottom-32 right-10 text-yellow-400 font-mono text-sm">
            <div>export default function App() {"{}"}</div>
            <div className="ml-4">return &lt;NotesApp /&gt;;</div>
            <div>{"}"}</div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 min-h-screen flex items-center">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div className="text-white space-y-8 lg:pr-8">
                <div className="space-y-4">
                  <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                    AI-Powered Notes,{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      Seamlessly
                    </span>{" "}
                    Integrated with GitHub
                  </h1>

                  <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-lg">
                    Intelligent note organization, summarization, and GitHub
                    repository synchronization.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Get Started
                  </button>
                  <button className="border-2 border-gray-400 hover:border-white text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Side - Mockup */}
              <div className="relative">
                {/* GitHub Logo Circle */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 lg:left-0 lg:translate-x-0 z-20">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
                    <svg
                      className="w-12 h-12 text-gray-900"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                </div>

                {/* Laptop Mockup */}
                <div className="relative transform hover:scale-105 transition-transform duration-500">
                  {/* Laptop Base */}
                  <div className="bg-gray-800 rounded-t-2xl p-4 shadow-2xl border border-gray-700">
                    {/* Screen */}
                    <div className="bg-gray-900 rounded-lg p-6 aspect-video relative overflow-hidden">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <div className="text-gray-400 text-xs">GitHubNotes</div>
                      </div>

                      {/* Main Interface */}
                      <div className="grid grid-cols-12 gap-4 h-full">
                        {/* Sidebar */}
                        <div className="col-span-3 bg-gray-800 rounded p-2 space-y-2">
                          <div className="text-blue-400 text-xs font-semibold mb-2">
                            📁 Notes
                          </div>
                          <div className="bg-blue-600 text-white text-xs p-1 rounded">
                            📄 Project Ideas
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            📄 Meeting Notes
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            📄 Research
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            📄 TODO
                          </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="col-span-6 relative">
                          {/* Central Node */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                              <span className="text-white text-xs font-bold">
                                AI
                              </span>
                            </div>
                          </div>

                          {/* Connected Nodes */}
                          <div className="absolute top-4 left-8">
                            <div className="w-12 h-8 bg-blue-500 rounded text-white text-xs flex items-center justify-center">
                              Note
                            </div>
                            <svg
                              className="absolute top-8 left-6 w-8 h-8 text-cyan-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                              />
                            </svg>
                          </div>

                          <div className="absolute top-4 right-8">
                            <div className="w-12 h-8 bg-green-500 rounded text-white text-xs flex items-center justify-center">
                              Git
                            </div>
                            <svg
                              className="absolute top-8 right-6 w-8 h-8 text-cyan-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                              />
                            </svg>
                          </div>

                          <div className="absolute bottom-4 left-8">
                            <div className="w-12 h-8 bg-purple-500 rounded text-white text-xs flex items-center justify-center">
                              Sync
                            </div>
                            <svg
                              className="absolute bottom-8 left-6 w-8 h-8 text-cyan-400 rotate-180"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                              />
                            </svg>
                          </div>

                          <div className="absolute bottom-4 right-8">
                            <div className="w-12 h-8 bg-orange-500 rounded text-white text-xs flex items-center justify-center">
                              AI
                            </div>
                            <svg
                              className="absolute bottom-8 right-6 w-8 h-8 text-cyan-400 rotate-180"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                              />
                            </svg>
                          </div>

                          {/* Connection Lines */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            <defs>
                              <linearGradient
                                id="lineGradient"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="100%"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="#06b6d4"
                                  stopOpacity="0.6"
                                />
                                <stop
                                  offset="100%"
                                  stopColor="#8b5cf6"
                                  stopOpacity="0.6"
                                />
                              </linearGradient>
                            </defs>
                            <path
                              d="M 50 30 Q 70 50 50 70"
                              stroke="url(#lineGradient)"
                              strokeWidth="2"
                              fill="none"
                              className="animate-pulse"
                            />
                            <path
                              d="M 130 30 Q 110 50 130 70"
                              stroke="url(#lineGradient)"
                              strokeWidth="2"
                              fill="none"
                              className="animate-pulse"
                            />
                            <path
                              d="M 30 50 Q 50 30 70 50"
                              stroke="url(#lineGradient)"
                              strokeWidth="2"
                              fill="none"
                              className="animate-pulse"
                            />
                            <path
                              d="M 110 50 Q 130 30 150 50"
                              stroke="url(#lineGradient)"
                              strokeWidth="2"
                              fill="none"
                              className="animate-pulse"
                            />
                          </svg>
                        </div>

                        {/* Right Panel */}
                        <div className="col-span-3 bg-gray-800 rounded p-2 space-y-2">
                          <div className="text-green-400 text-xs font-semibold mb-2">
                            🔗 GitHub Sync
                          </div>
                          <div className="bg-gray-700 text-white text-xs p-1 rounded">
                            ✅ Connected
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            📊 Analytics
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            🤖 AI Insights
                          </div>
                          <div className="text-gray-400 text-xs p-1">
                            📈 Progress
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Laptop Keyboard */}
                  <div className="bg-gray-700 h-8 rounded-b-2xl shadow-lg border-t border-gray-600">
                    <div className="h-full bg-gradient-to-b from-gray-600 to-gray-700 rounded-b-2xl"></div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full animate-bounce opacity-60"></div>
                <div className="absolute -bottom-8 -left-4 w-6 h-6 bg-purple-500 rounded-full animate-pulse opacity-60"></div>
                <div className="absolute top-1/2 -right-8 w-4 h-4 bg-green-500 rounded-full animate-ping opacity-60"></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Badge */}
        <div className="fixed bottom-8 right-8 z-20">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
            <span className="text-white font-bold text-sm">ai</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
