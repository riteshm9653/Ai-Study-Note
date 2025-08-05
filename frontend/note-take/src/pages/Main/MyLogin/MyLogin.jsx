import React, { useState } from "react";

const MyLogin = () => {
  const [isLogin, setIsLogin] = useState(true); // Default to login state

  // Inline SVG for the GitHub logo
  const GithubIcon = () => (
    <svg className="w-5 h-5 mr-3" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.94.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#1C1C1E] text-white flex items-center justify-center font-sans p-4">
      {/* Background overlay with a subtle GitHub logo */}
      <div className="fixed inset-0 overflow-hidden">
        <svg
          className="absolute w-full h-full opacity-5 scale-[1.5] sm:scale-100"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.94.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
      </div>

      <div className="relative max-w-md w-full bg-[#2C2C2E] p-8 rounded-2xl shadow-xl border border-gray-700">
        <div className="flex flex-col items-center mb-6">
          <GithubIcon />
          <h2 className="text-xl font-semibold mt-2">GitHub AI Note Taking</h2>
        </div>

        <h1 className="text-3xl font-bold text-center text-teal-400">
          {isLogin ? "Welcome Back!" : "Join Us Today"}
        </h1>
        <p className="text-gray-400 text-center mt-2">
          {isLogin
            ? "Log in to continue your seamless study experience."
            : "Connect your GitHub account to supercharge your notes with AI."}
        </p>

        <button className="flex items-center justify-center w-full bg-gray-800 text-white font-semibold py-3 px-4 mt-6 rounded-lg hover:bg-gray-700 transition-colors border border-gray-600">
          <GithubIcon />
          Sign {isLogin ? "in" : "up"} with GitHub
        </button>

        <p className="relative text-center my-6 text-gray-500 after:content-[''] after:absolute after:top-1/2 after:left-0 after:right-0 after:border-t after:border-gray-700">
          <span className="relative z-10 px-4 bg-[#2C2C2E]">
            or use your email
          </span>
        </p>

        <form className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-gray-400 mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your Name"
                required
                className="w-full bg-gray-800 text-white p-3 rounded-lg border border-gray-700 focus:outline-none focus:border-teal-400"
              />
            </div>
          )}

          <div>
            <label className="block text-gray-400 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full bg-gray-800 text-white p-3 rounded-lg border border-gray-700 focus:outline-none focus:border-teal-400"
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-1">Password</label>
            <input
              required
              type="password"
              placeholder={
                isLogin ? "Enter your password" : "Create a password"
              }
              className="w-full bg-gray-800 text-white p-3 rounded-lg border border-gray-700 focus:outline-none focus:border-teal-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-400 text-gray-900 font-semibold py-3 px-4 rounded-lg hover:bg-teal-300 transition-colors"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-teal-400 font-semibold cursor-pointer hover:underline"
          >
            {isLogin ? "Sign Up" : "Login now"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default MyLogin;
