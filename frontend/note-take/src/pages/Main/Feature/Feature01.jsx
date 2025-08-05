import React from "react";
import { Link } from "react-router-dom";
import featureIcons from "../../../assets/featureIcons.png";
const Feature01 = () => {
  const steps = [
    {
      id: 1,
      title: "Upload PDF",
      description:
        "Upload your study materials in PDF format to get started with AI-powered learning.",
    },
    {
      id: 2,
      title: "Chat with AI",
      description:
        "Ask questions about your PDFs and get instant AI-generated answers and explanations.",
    },
    {
      id: 3,
      title: "Create Flashcards",
      description:
        "Automatically generate flashcards from your study materials for effective memorization.",
    },
    {
      id: 4,
      title: "GitHub Integration",
      description:
        "Sync your notes with GitHub repositories and collaborate with study groups seamlessly.",
    },
  ];
  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="bg-gray-900 py-16 px-8 flex justify-center">
        <div className="flex items-center max-w-6xl gap-16 flex-col lg:flex-row">
          <div className="max-w-lg text-center lg:text-left">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Smart AI Study Notes with PDF Chat
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              StudyNote AI is the most intelligent way to study, take notes, and
              collaborate. Chat with your PDFs, create flashcards, and sync with
              GitHub.
            </p>
            <Link to="/home">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300">
                Start Learning Now
              </button>
            </Link>
          </div>
          <div className="w-full lg:w-1/2 max-w-2xl">
            <img
              src={featureIcons}
              alt="Feature Hero"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <section className="bg-gray-900 text-center py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-300 mb-12">
            Transform your study experience with AI-powered tools that make
            learning more efficient and collaborative.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.id}
                className="bg-gray-800 rounded-xl p-6 hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">
                    {step.id}
                  </span>
                </div>
                <p className="text-yellow-400 text-sm font-medium mb-2">
                  Step {step.id}
                </p>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="flex items-center max-w-6xl mx-auto gap-16 flex-col lg:flex-row">
          <div className="w-full lg:w-1/2 relative">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm border border-white/20 hover:bg-white hover:text-black transition-colors cursor-pointer">
                Try Demo Now
              </div>

              {/* Mock Interface */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mt-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-white/70 text-sm">
                    StudyNote AI
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/5 rounded p-2">
                    <p className="text-white/90 text-sm">
                      📄 Advanced_ML_Concepts.pdf
                    </p>
                  </div>
                  <div className="bg-blue-500/20 rounded p-2">
                    <p className="text-white text-sm">
                      💬 "Explain neural networks in simple terms"
                    </p>
                  </div>
                  <div className="bg-white/5 rounded p-2">
                    <p className="text-white/80 text-xs">
                      🃏 25 flashcards created • 📝 Summary ready
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-lg text-center lg:text-left">
            <h1 className="text-4xl font-bold mb-6">
              Unleash Your Learning Potential with AI
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              With StudyNote AI, you can be sure your study sessions are
              optimized for maximum retention and understanding.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl text-blue-500 mt-1">✓</span>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Interactive PDF Chat
                  </h3>
                  <p className="text-gray-300">
                    Ask questions directly to your PDFs and get instant
                    AI-powered answers with citations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl text-blue-500 mt-1">✓</span>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Smart Flashcard Generation
                  </h3>
                  <p className="text-gray-300">
                    Automatically create flashcards from your study materials
                    with spaced repetition algorithms.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl text-blue-500 mt-1">✓</span>
                <div>
                  <h3 className="text-xl font-bold mb-2">GitHub Integration</h3>
                  <p className="text-gray-300">
                    Sync your notes with GitHub repositories and collaborate
                    with study groups seamlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <div className="bg-gray-800 hover:bg-gray-700 rounded-lg px-6 py-3 cursor-pointer transition-colors">
                <span className="text-white font-medium">🚀 Get Started</span>
              </div>
              <div className="bg-gray-800 hover:bg-gray-700 rounded-lg px-6 py-3 cursor-pointer transition-colors">
                <span className="text-white font-medium">📱 Mobile App</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature01;
