'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';

export default function Register() {
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState('');
    const router = useRouter();

    if (loading) return <PageLoader />;

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            {/* // <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] relative overflow-hidden"> */}

            {/* Blurred Pastel Background Bubbles */}
            {/* <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#d1c4e9] opacity-30 rounded-full blur-[120px] z-0"></div>
            <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#b3e5fc] opacity-30 rounded-full blur-[120px] z-0"></div> */}

            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
                <form
                    className="animate-fade-in-up w-full max-w-md shadow-lg rounded-2xl p-6 space-y-5 border border-gray-100"
                >
                    <h2 className="text-2xl font-bold text-center">Register Account</h2>

                    <input name="name" maxLength={15} placeholder="Full Name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" required />
                    <input name="mobile" pattern="[0-9]{10}"
                        maxLength={10}
                        minLength={10} placeholder="Mobile Number" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" required />
                    <input name="email" maxLength={40} type="email" placeholder="Email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" required />
                    <input name="password" maxLength={16} minLength={6} type="password" placeholder="Password" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" required />
                    <input name="confirmPassword" type="password" placeholder="Confirm Password" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" required />

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                    >
                        {loading && (
                            <div className="flex items-center justify-center gap-2 text-blue-600">
                                <svg className="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                </svg>
                                {/* <span>Sending request...</span> */}
                            </div>
                        )}
                        {loading ? "" : "Verify Email"}
                    </button>

                    <p className="text-sm text-center text-gray-500 mt-4">
                        Already have an account?{' '}

                        <Link href="/login" className="text-blue-600 hover:underline">Login here</Link>
                    </p>
                </form>

            </div >
        </div >
    );
}
