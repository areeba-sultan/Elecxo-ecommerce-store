"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "user",
      JSON.stringify({
        fullName,
        email,
        password,
      })
    );

    router.replace("/login");
  };

  return (
    <main>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-200 to-blue-200">
        <div className="bg-white shadow-md rounded-xl p-10 w-full max-w-md">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Create Your Account
          </h2>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-sky-600 text-white py-2 rounded-lg"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-sky-600">
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}