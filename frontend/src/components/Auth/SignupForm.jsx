import { useState } from 'react';
import { Link } from 'react-router-dom'; // Use Link for navigation
import { GoogleIcon, GithubIcon } from './icons'; // Assume you have these SVG icons
import axios from 'axios';


export function SignupForm() {
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    // ✅ check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // ✅ call backend API
      const res = await axios.post("http://localhost:5000/api/signup", {
        userName: formData.userName,
        userEmail: formData.userEmail,
        password: formData.password,
        role: formData.role,
      });

      alert(res.data.message); // e.g. "User registered successfully"
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg p-8 rounded-xl">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Create Your Account
        </h2>
        <p className="text-gray-400 text-center mb-6">
          Join the Eventura community!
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

        {/* Signup Form */}
        <form onSubmit={handleSignup}>
          <input 
            type="text" 
            name="userName"
            placeholder="Your Name"
            required
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            onChange={handleChange}
          />
          <input 
            type="email" 
            name="userEmail" 
            placeholder="Email Address"
            required
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            onChange={handleChange}
          />
          <input 
            type="password" 
            name="password"
            placeholder="Password"
            required
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            onChange={handleChange}
          />
          {/* A 'Confirm Password' field is a best practice for signup forms */}
          <input 
            type="password"
            name="confirmPassword" 
            placeholder="Confirm Password"
            required
            className="w-full bg-transparent border border-gray-600 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            onChange={handleChange}
          />

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
          
          <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold p-3 rounded-lg transition-colors">
            Create Account
          </button>
        </form>

        {/* Link to Login Page */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?
          <Link to="/LoginForm" className="font-semibold text-cyan-400 hover:underline ml-2">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}