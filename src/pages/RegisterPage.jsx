import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import loginImage from "../assets/login-illustration1.png";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !confirmPassword) {
      setError("All fields are required.");
      toast.error("All fields are required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      toast.error("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      toast.error("Passwords do not match.");
      return;
    }

    try {
      const res = await fetch("http://13.203.198.63:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.status === 200 || res.status === 201) {
        toast.success("Registration successful! Please login.", { autoClose: 3000 });
        setTimeout(() => navigate("/login"), 3000);
      } else {
        setError(data.msg || "Registration failed.");
        toast.error(data.msg || "Registration failed.");
      }
    } catch (err) {
      setError("Server unreachable.");
      toast.error("Server unreachable or error occurred.");
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <div className="w-1/2 bg-[#b9d9ff] hidden md:block">
        <img
          src={loginImage}
          alt="Register Illustration"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full md:w-1/2 bg-[#b9d9ff] flex items-center justify-center relative px-4">
        <div className="absolute top-16 right-16 w-80 h-80 bg-white opacity-20 blur-2xl rounded-full pointer-events-none"></div>

        <div className="relative w-full max-w-md bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-3xl p-10 space-y-6">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-white/60 rounded-full flex items-center justify-center shadow-md">
              <span className="text-2xl">📝</span>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900">Register</h2>
            <p className="text-sm text-gray-700">Create a new account to get started.</p>
          </div>

          {error && (
            <div className="text-red-600 bg-white/30 p-2 rounded text-center text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-md bg-white/70 border border-gray-300 placeholder-gray-500 text-gray-900 outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-md bg-white/70 border border-gray-300 placeholder-gray-500 text-gray-900 outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 rounded-md bg-white/70 border border-gray-300 placeholder-gray-500 text-gray-900 outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-md hover:from-blue-600 hover:to-cyan-600 transition"
            >
              Register
            </button>
          </form>

          <div className="text-center text-sm text-gray-700">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline font-semibold">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

