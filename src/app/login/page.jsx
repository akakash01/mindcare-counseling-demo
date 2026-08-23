// app/login/page.jsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FcGoogle } from 'react-icons/fc';
import Link from 'next/link';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import { FiEye, FiEyeOff, FiUser } from 'react-icons/fi';

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('');
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Wrong username or password");
        return;
      }

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      toast.success("Login successful");

      // Redirect according to role
      switch (data.user?.role) {
        case "admin":
          router.push("/admin/admin-panel");
          break;

        case "counslor":
          router.push("/profile");
          break;

        case "user":
          router.push("/profile");
          break;

        default:
          toast.error("Invalid user role");
          router.push("/");
      }

    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };


  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] relative overflow-hidden">

      {/* Blurred Pastel Background Bubbles */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#d1c4e9] opacity-30 rounded-full blur-[120px] z-0"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#b3e5fc] opacity-30 rounded-full blur-[120px] z-0"></div>

      {/* Login Form */}
      <form
        onSubmit={handleLogin}
        className="relative z-0 w-full max-w-md p-6 bg-white shadow-xl rounded-3xl space-y-6 border border-gray-100"
        style={{ fontFamily: "var(--font-body, 'Nunito', sans-serif)" }}
      >
        <h2 className="text-3xl font-bold text-center text-gray-800" style={{ fontFamily: "var(--font-heading, 'Quicksand', sans-serif)" }}>
          Login to Your Account
        </h2>

        {/* Email */}
        <div className="relative">
          <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            name="email"
            type="email"
            maxLength={40}
            min={6}
            placeholder="example@gmail.com"
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#81d4fa] transition"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <div
            onChange={(e) => setPassword(e.target.value)}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg cursor-pointer"
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </div>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            min={6}
            maxLength={16}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#81d4fa] transition"
          />
        </div>

        {/* Error */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#64b5f6] hover:bg-[#42a5f5] text-white font-semibold py-3 rounded-xl transition-all duration-300"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              Logging in...
            </div>
          ) : "Login"}
        </button>

        {/* Forgot Password */}
        <div className="text-right">
          <Link href="/login/forgot-password" className="text-[#64b5f6] hover:underline text-sm font-medium">
            Forgot Password?
          </Link>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 text-gray-400">
          <div className="h-px bg-gray-300 flex-1" />
          <span className="text-sm">or</span>
          <div className="h-px bg-gray-300 flex-1" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          className="w-full border border-gray-300 flex items-center justify-center gap-3 py-2 rounded-xl hover:shadow-md transition"
        >
          <FcGoogle className="text-xl" />
          <span>Continue with Google</span>
        </button>

        {/* Footer */}
        <p className="text-sm text-center text-gray-600">
          Don't have an account?{' '}
          <Link href="/register" className="text-[#64b5f6] hover:underline font-medium">
            Register here
          </Link>
        </p>
      </form>
    </div>
  )
}