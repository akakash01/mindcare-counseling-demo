"use client";

import { useState } from "react";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);


    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">🔒 Forgot Password</h2>

                {submitted ? (
                    <p className="text-green-600 text-center">
                        ✅ Reset link has been sent to <strong>{email}</strong>.
                    </p>
                ) : (
                    <form className="space-y-4">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your registered email"
                            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />

                        <button
                            onClick={(e) => { setSubmitted(true) }}
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            Send Reset Link
                        </button>
                    </form>
                )}

                <div className="mt-6 text-center text-sm text-gray-600">
                    Remembered your password?{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Go to Login
                    </a>
                </div>
            </div>
        </div>
    );
}
