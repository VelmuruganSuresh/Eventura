import { useState } from 'react';
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom'; // Use Link for navigation
import { GoogleIcon, GithubIcon } from './icons'; // Assume you have these SVG icons

export function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userEmail: "",
    password: "",
  });
  const [error, setError] = useState("");

  // handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle login submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        userEmail: formData.userEmail,
        password: formData.password,
      });

      if (res.data.success && res.data.accessToken) {
        // ✅ Save token in localStorage
        localStorage.setItem("token", res.data.accessToken);

        alert("Login successful!");
        navigate("/dashboard"); // redirect to dashboard
      } else {
        setError(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Server error. Please try again.");
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg p-8 rounded-xl">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Welcome Back
        </h2>
        <p className="text-gray-400 text-center mb-6">
          Sign in to continue to Eventura
        </p>

        {/* Social Login Buttons */}
        <div className="flex flex-col gap-3 mb-6">
           <button className="w-full flex items-center justify-center gap-3 bg-gray-700/50 hover:bg-gray-700 p-3 rounded-lg transition-colors">
            <GoogleIcon /> Continue with Google
          </button>
           <button className="w-full flex items-center justify-center gap-3 bg-gray-700/50 hover:bg-gray-700 p-3 rounded-lg transition-colors">
            <GithubIcon /> Continue with GitHub
          </button>
        </div>
        
        <div className="flex items-center my-4">
          <hr className="flex-grow border-t border-gray-600" />
          <span className="px-4 text-gray-400">OR</span>
          <hr className="flex-grow border-t border-gray-600" />
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            name="userEmail"
            placeholder="Email Address"
            required
            value={formData.userEmail}
            onChange={handleChange}
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <input 
            type="password" 
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
          
          <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold p-3 rounded-lg transition-colors">
            Log In
          </button>
        </form>

        {/* Link to Signup Page */}
        <p className="text-center text-gray-400 mt-6">
          Don't have an account?
          <Link to="/SignupForm" className="font-semibold text-cyan-400 hover:underline ml-2">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}