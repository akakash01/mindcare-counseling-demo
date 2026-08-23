'use client'
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import { useRouter } from 'next/navigation';

export default function AddDoctor() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        grade: '',
        photoURL: '',
        degree: '',
        speciality: 'General physician',
        address1: '',
        address2: '',
        experience: '1 Year',
        about: '',
        token: 'DOCTO3v4AfG9L2jkK8qWZbTmRn0CHxMUsdqEP7y1XFiL9Qdpzcs'
    });
    const categoryMap = {
        "Emotional & Personal Issues": [/*...*/],
        "Relationships & Social Life": [/*...*/],
        "Individual Growth & Mindset": [/*...*/],
        "Student & Career Support": [/*...*/],
        "Identity & Inner Conflicts": [/*...*/],
        "Clinical & Specialized Areas": [/*...*/]
    };

    const router = useRouter();

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            toast.error("User not found");
            router.replace("/login");
            return;
        }

        try {
            if (storedUser.role === "admin") {
                setAccessGranted(true);
                setLoading(false);
            }
            else {
                toast.error("Not Allowed");
                router.replace("/login");
            }
        }
        catch (error) {
            console.error("Invalid user data:", error);
            toast.error("Invalid user data");
            router.replace("/login");
        }
        // else {
        //     router.replace("/login"); // Not logged in
        //     return;
        // }
    }, []);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (loading || !accessGranted) return <PageLoader />

    return (
        <div className="min-h-screen bg-background flex justify-center px-4 py-10">
            <main className="w-full max-w-5xl bg-gray-50 shadow-xl rounded-2xl p-8">
                <h1 className="text-3xl font-bold text-purple-700 mb-8 text-center">Add New Counselor 👨‍⚕️</h1>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Counselor's Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Dr. John Doe"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Counselor Email</label>
                        <input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="doctor@example.com"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Speciality */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Speciality</label>

                        <select
                            name="speciality"
                            value={formData.speciality}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >
                            <option value="">Select Category</option>
                            {Object.keys(categoryMap).map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Grade</label>
                        <select
                            name="grade"
                            value={formData.grade}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                        >
                            <option>A</option>
                            <option>B</option>
                            <option>C</option>
                        </select>
                    </div>

                    {/* Degree */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Degree</label>
                        <input
                            name="degree"
                            value={formData.degree}
                            onChange={handleChange}
                            placeholder="MBBS, MD"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Experience */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Experience</label>
                        <select
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                        >
                            <option>1 Year</option>
                            <option>2 Years</option>
                            <option>5+ Years</option>
                            <option>10+ Years</option>
                        </select>
                    </div>
                    {/* Address 1 */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Address Line 1</label>
                        <input
                            name="address1"
                            value={formData.address1}
                            onChange={handleChange}
                            placeholder="Street, Area"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Address 2 */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Address Line 2</label>
                        <input
                            name="address2"
                            value={formData.address2}
                            onChange={handleChange}
                            placeholder="City, State"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Chat Fees */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700  mb-1 block">Chat Fees (₹)</label>
                        <input
                            name="chatfees"
                            value={formData.chatfees || ""}
                            onChange={handleChange}
                            placeholder="Eg. 199"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Voice Call Fees */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700  mb-1 block">Voice Call Fees (₹)</label>
                        <input
                            name="voicecfees"
                            value={formData.voicecfees || ""}
                            onChange={handleChange}
                            placeholder="Eg. 300"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Video Call Fees */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700  mb-1 block">Video Call Fees (₹)</label>
                        <input
                            name="videocallfees"
                            value={formData.videocallfees || ""}
                            onChange={handleChange}
                            placeholder="Eg. 500"
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* About Doctor */}
                    <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-gray-700  mb-1 block">About Counselor</label>
                        <textarea
                            name="about"
                            value={formData.about}
                            onChange={handleChange}
                            placeholder="Brief description about the doctor..."
                            className="w-full p-3 border rounded-lg h-28 resize-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            onClick={() => { toast.success("Data is Submit") }}
                            className="bg-purple-600 shadow-lg hover:scale-105 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300"
                        >
                            ➕ Add Counselor
                        </button>
                    </div>
                </form>
            </main>
        </div>
    )
};