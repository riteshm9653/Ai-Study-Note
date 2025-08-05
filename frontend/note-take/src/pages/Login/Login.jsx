import React, { useState } from "react";
import Password from "../../components/input/Password";
import { Link } from "react-router-dom";
import { validateEmail } from "../../utils/helper";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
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
    setError(""); // Clear any previous errors
    //Login API
    // Handle login logic here
    console.log("Logging in with:", { email, password });
  };
  return (
    <div className=" flex justify-center items-center mt-28  ">
      <div className="w-96 p-6 border border-gray-300  bg-white rounded-lg shadow-md">
        <form onSubmit={{ handleLogin }}>
          <h4 className="text-2xl mb-6 m-auto w-full">Login</h4>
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
              handleLogin(e);
            }}
          >
            LOGIN
          </button>

          {error && <p className="text-red-500 text-sm mt-2 pb-1">{error}</p>}
          <p className="test-sm text-center mt-4">
            Not Registered yet ?{" "}
            <Link to="/signup" className="font-medium text-[#2B85FF] underline">
              Create an Account{" "}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
