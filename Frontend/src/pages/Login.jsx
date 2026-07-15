// User login authentication page
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";
import axios from "axios";
import { API_URL } from "../config.js";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setAuthUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const userInfo = { email, password };

    try {
      console.log("Attempting login with:", userInfo);
      const res = await axios.post(`${API_URL}/user/login`, userInfo);
      
      console.log("Login response:", res.data);
      
      if (res.data && res.data.user) {
        alert("Logged in Successfully!");
        
        // Save user to localStorage and context
        localStorage.setItem("Users", JSON.stringify(res.data.user));
        setAuthUser(res.data.user);
        
        // Navigate to home
        navigate("/");
      } else {
        alert(res.data?.message || "Login failed.");
      }
    } catch (err) {
      console.error("Full error:", err);
      if (err.response) {
        console.log("Error response:", err.response.data);
        alert("Error: " + (err.response.data.message || JSON.stringify(err.response.data)));
      } else if (err.request) {
        console.log("No response received:", err.request);
        alert(`Cannot connect to server. Is backend running on ${API_URL || 'http://localhost:4001'}?`);
      } else {
        console.log("Error:", err.message);
        alert("Login failed: " + err.message);
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-white rounded-lg shadow-xl space-y-6 w-96 border"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="bg-pink-500 text-white px-4 py-2 rounded-md w-full hover:bg-pink-700 duration-300 font-semibold"
        >
          Login
        </button>

        <p className="text-center text-sm">
          Not registered?{" "}
          <Link to="/signup" className="text-blue-500 underline hover:text-blue-700">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;