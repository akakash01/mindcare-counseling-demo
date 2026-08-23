'use client';
import PageLoader from '@/components/PageLoader';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export default function DoctorRequestForm() {
    const [loading, setLoading] = useState(false);
    const [agree, setAgree] = useState(false);
    const router = useRouter();
    const [user, setUser] = useState(null)

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setAccessGranted(true);
            setLoading(false)
        }
        else {
            router.replace("/login"); // Not logged in
            return;
        }
    }, []);

    // ✅ Define state at the top
    const [form, setForm] = useState({
        name: '',
        email: '',
        fees: '',
        phone: '',
        specialization: '',
        experience: '',
        message: '',
    });

    const categoryMap = {
        "Emotional & Personal Issues": [/*...*/],
        "Relationships & Social Life": [/*...*/],
        "Individual Growth & Mindset": [/*...*/],
        "Student & Career Support": [/*...*/],
        "Identity & Inner Conflicts": [/*...*/],
        "Clinical & Specialized Areas": [/*...*/]
    };

    // ✅ Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    if (loading || !accessGranted) return <PageLoader />
    return (
        <form
            className="w-full max-w-2xl mx-auto my-10 bg-gray-50 shadow-xl rounded-xl px-6 py-8 space-y-6 border border-gray-200 y-700"
        >
            <h2 className="text-3xl font-bold text-center text-purple-700 mb-4">Counselor Request Form</h2>

            {/* Name */}
            <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500  "
                required
            />

            {/* Email */}
            <input
                name="email"
                type="email"
                value={form.email}
                readOnly
                placeholder="Email Address"
                className="w-full border rounded-lg p-3 bg-gray-100  cursor-not-allowed"
                required
            />

            {/* Phone */}
            <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 "
                required
            />

            {/* Specialization Dropdown */}
            <select
                name="specialization"
                value={form.specialization}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3  focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            >
                <option value="">Select Specialization</option>
                {Object.keys(categoryMap).map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>

            {/* Experience */}
            <input
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="Years of Experience"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 "
                required
            />

            {/* Fees */}
            <input
                name="fees"
                value={form.fees}
                onChange={handleChange}
                placeholder="Chat, Voice & Video Call Fees (e.g., 100,150,200)"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 "
                required
            />

            {/* Additional Message */}
            <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Any additional message or details..."
                rows={4}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 "
            />

            {/* Aadhar / PAN Upload */}
            <div>
                <label className="block text-sm font-medium mb-2">Upload Aadhaar or PAN Card</label>
                <input
                    type="text"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    className="w-full border rounded-lg p-2 file:bg-purple-600 file:text-white file:px-4 file:py-2 file:rounded-lg file:hover:bg-purple-700 cursor-not-allowed"
                    readOnly
                    required
                />
            </div>

            {/* CV Upload */}
            <div>
                <label className="block text-sm font-medium mb-2">Upload Your CV (Resume)</label>
                <input
                    type="text"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    className="w-full border rounded-lg p-2 file:bg-purple-600 file:text-white file:px-4 file:py-2 file:rounded-lg file:hover:bg-purple-700 cursor-not-allowed"
                    readOnly
                    required
                />
            </div>

            {/* Video Upload */}
            <div>
                <label className="block text-sm font-medium mb-2">Upload Short Intro Video (MP4, MOV, AVI)</label>
                <input
                    type="text"
                    accept="video/mp4,video/mov,video/avi"
                    className="w-full border rounded-lg p-2 file:bg-purple-600 file:text-white file:px-4 file:py-2 file:rounded-lg file:hover:bg-blue-700 cursor-not-allowed"
                    required
                    readOnly
                />
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3">
                <input
                    type="checkbox"
                    id="consent"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-1"
                />
                <label htmlFor="consent" className="text-sm text-gray-700 200">
                    I agree to the <a href='/terms' className="font-medium text-blue-500">Terms and Conditions</a> of Truetalk and confirm
                    that all submitted documents are correct and shared with full consent.
                </label>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                onClick={(e) => { toast.warn("Not Allowed") }}
                disabled={!agree || loading}
                className={`w-full py-3 rounded-lg font-semibold transition text-white 
      ${agree && !loading ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
            >
                {loading ? (
                    <div className="flex items-center justify-center gap-2">
                        <svg
                            className="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 818-8V0C5.373 5.373 12h4z"
                            ></path>
                        </svg>
                        <span>Submitting...</span>
                    </div>
                ) : (
                    "Submit"
                )}
            </button>
        </form>
    )
}