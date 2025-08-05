import React, { useState } from "react";
import Password from "../../components/input/Password";
import { Link } from "react-router-dom";
import { validateEmail } from "../../utils/helper";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (!name || name.length < 3) {
      setError("Name must be at least 3 characters long");
      return;
    }
    if (!email || !password) {
      setError("Please fill Email and Password");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!password || password.length < 3) {
      setError("Password must be at least 6 characters long");
      return;
    }
    setError(""); //
  };
  return (
    <div>
      <div className=" flex justify-center items-center mt-28  ">
        <div className="w-96 p-6 border border-gray-300  bg-white rounded-lg shadow-md">
          <form onSubmit={{ handleSignUp }}>
            <h4 className="text-2xl mb-6 m-auto w-full">Sign Up</h4>
            <input
              type="text"
              placeholder="Name"
              className="input-box"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Email"
              className="input-box"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Password
              value={password}
              onChange={setPassword}
              placeholder="Password"
            />

            <button
              type="submit"
              className="btn-primary mt-4  font-bold"
              // className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:opacity-75 transition duration-300"
              onClick={(e) => {
                e.preventDefault();
                handleSignUp;
              }}
            >
              SIGN UP
            </button>

            {error && <p className="text-red-500 text-sm mt-2 pb-1">{error}</p>}
            <p className="test-sm text-center mt-4">
              Already have an account ? <span></span>
              <Link
                to="/login"
                className="font-medium text-[#2B85FF] underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
