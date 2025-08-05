import React from "react";
import Team01 from "../../../assets/Team01.png";

const Team = () => {
  return (
    <div>
      <div className="bg-gray-900 py-16 px-8 ">
        <div className="flex items-center  mx-auto gap-16 flex-col lg:flex-row   justify-content-center ">
          <div className="w-3/4 lg:w-1/2 relative">
            <img src={Team01} alt="" />
          </div>

          <div className="max-w-lg text-center lg:text-left  text-blue-300">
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

export default Team;
