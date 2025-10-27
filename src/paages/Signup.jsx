import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiUserPlus, FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      // Auto-login after successful signup
      try {
        const loginRes = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const loginData = await loginRes.json();
        if (!loginRes.ok) {
          setSuccess("Account created. Please login manually.");
          setTimeout(() => navigate("/login"), 1200);
          return;
        }

        const { token, user } = loginData;
        // store role info similar to Login.jsx
        localStorage.setItem("userRole", JSON.stringify(user.roles));
        localStorage.setItem("currentRole", user.roles.includes('admin') ? 'admin' : 'user');
        login(user, token);
        navigate("/dashboard");
      } catch (loginErr) {
        // If auto-login fails, fall back to manual redirect
        setSuccess("Account created. Redirecting to login...");
        setTimeout(() => navigate("/login"), 1200);
      }
    } catch (err) {
      setError("Signup failed. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[350px] text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-full text-white text-xl">
            <FiUserPlus />
          </div>
        </div>
        <h1 className="text-2xl font-semibold mb-1">Create Account</h1>
        <p className="text-gray-500 text-sm mb-6">Sign up to start using Task Manager</p>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}

        <form onSubmit={handleSignup} className="text-left">
          <div className="mb-4">
            <label className="text-sm text-gray-600">Email</label>
            <div className="flex items-center border rounded-md px-2 mt-1">
              <FiMail className="text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full py-2 px-2 text-sm outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-sm text-gray-600">Password</label>
            <div className="flex items-center border rounded-md px-2 mt-1">
              <FiLock className="text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full py-2 px-2 text-sm outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-sm text-gray-600">Confirm Password</label>
            <div className="flex items-center border rounded-md px-2 mt-1">
              <FiLock className="text-gray-400" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full py-2 px-2 text-sm outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-md hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
