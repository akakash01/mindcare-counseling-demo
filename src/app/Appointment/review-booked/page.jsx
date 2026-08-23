'use client';
import { useEffect, useState } from 'react';
import { db, auth } from '@/config/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';

export default function ReviewBooking() {
    const [agree, setAgree] = useState(false);
    // const { user, userEmail } = useAuth();
    const [Name, setName] = useState("");
    const [user, setUser] = useState(null)
    const [appointmentData, setAppointmentData] = useState(null);
    const [quiz, setQuiz] = useState(null);
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        mobile: '',
        category: '',
        subCategory: '',
        text: '',
    });

    const [accessGranted, setAccessGranted] = useState(false);
    const [loading, setLoading] = useState(true);


    // const appointmentData = JSON.parse(localStorage.getItem("appointmentData"));
    // const [loading, setLoading] = useState(false);

    // const [email, setEmail] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setAccessGranted(true);
        }
        else {
            router.replace("/login"); // Not logged in
            return;
        }
    }, []);

    useEffect(() => {
        // Only run on client side
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem("appointmentData");
            const storedData = JSON.parse(localStorage.getItem('Anxiety Test'));
            if (storedData) {
                setQuiz(storedData);
            }
            if (stored) {
                const data = JSON.parse(stored);
                setAppointmentData(data);
            } else {
                console.log("Appointment Data not here !")
                router.push('/');
            }
            setLoading(false);
        }
    }, []);


    const categoryMap = {
        "Emotional & Personal Issues": [
            "Stress Management",
            "Anxiety & Panic Attacks",
            "Depression",
            "Low Self-Esteem / Self-Worth",
            "Overthinking",
            "Anger Issues",
            "Grief / Loss Counseling",
            "Emotional Burnout",
            "Sleep Problems / Insomnia"
        ],
        "Relationships & Social Life": [
            "Relationship Counseling (Couples / Breakups)",
            "Pre-Marital Counseling",
            "Marital Conflicts",
            "Family Issues",
            "Friendship & Social Isolation",
            "Toxic Relationship Recovery"
        ],
        "Individual Growth & Mindset": [
            "Confidence Building",
            "Self-Awareness & Healing",
            "Mindfulness & Emotional Regulation",
            "Goal Clarity & Motivation",
            "Personality Development",
            "Body Image Issues"
        ],
        "Student & Career Support": [
            "Academic Stress",
            "Exam Anxiety",
            "Career Confusion / Decision Making",
            "Time Management",
            "Study Pressure",
            "Peer Pressure"
        ],
        "Identity & Inner Conflicts": [
            "LGBTQ+ Affirmative Counseling",
            "Gender Identity Support",
            "Sexuality & Expression",
            "Existential Anxiety / Meaning Crisis",
            "Loneliness / Emptiness"
        ],
        "Clinical & Specialized Areas": [
            "Trauma & PTSD",
            "OCD (Obsessive Compulsive Disorder)",
            "Eating Disorders",
            "Bipolar Disorder",
            "Schizophrenia / Psychosis",
            "Addiction Counseling (alcohol, gaming, etc.)"
        ]
    };

    // const email = userEmail;
    const generateAppointmentId = () => {
        const timestampPart = Date.now().toString(36).toUpperCase(); // based on current time
        const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase(); // 6-char random
        return `APT${timestampPart}${randomPart}`; // e.g., APTLI5NFJH8ZD
    };

    function generateRoomID() {
        const letters = Array.from({ length: 4 }, () =>
            String.fromCharCode(65 + Math.floor(Math.random() * 26))
        ).join('');

        const digits = Math.floor(1000 + Math.random() * 9000); // 4-digit number

        return letters + digits;
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        // Reset subCategory if category changes
        if (name === "category") {
            setFormData((prev) => ({ ...prev, category: value, subCategory: "" }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async () => {
        setLoading(true);

        try {
            const appointmentId = generateAppointmentId();
            const roomId = generateRoomID();
            const now = new Date();

            const appointment = {
                id: appointmentId,
                ...formData,
                name: Name,
                doctor: doctor,
                appointmentId: appointmentId,
                docid: docid,
                date: date,
                time: time,
                fees: fees,
                mode: mode,
                roomId: roomId,
                docpayment: 'pending',
                status: 'pending',
                payment: "paid",
                quiz: quiz,
                createdAt: serverTimestamp(),
                timestamp: new Date().toISOString(),
                currentdate: now.toLocaleDateString("en-GB"),
                currenttime: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),

            }

            await fetch("/api/appointments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(appointment)
            });

            setTimeout(() => {
                localStorage.removeItem("appointmentData");
            }, 2000); // 5000 milliseconds = 5 seconds
            toast.success(`Appointment booked!`);
            router.push('/myappoinment')


        } catch (error) {
            console.error('Error booking appointment:', error);
            toast.error('Failed to book appointment.');
        }
    };

    if (loading || !accessGranted) return <PageLoader />

    const doctor = atob(appointmentData.gdf654bcd);
    const docid = atob(appointmentData.g65drg5);
    const date = atob(appointmentData.kh448fgs);
    const time = atob(appointmentData.f154dg);
    const fees = atob(appointmentData.s8fz2z5);
    const mode = atob(appointmentData.h5fdh8b2);

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] p-6 md:p-10 font-body">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 gap-8 p-8 border border-purple-100">

                {/* Left: Appointment Summary */}
                <div>
                    <h2 className="text-2xl font-heading text-purple-700 mb-6">Your Appointment Summary</h2>
                    <ul className="space-y-3 text-gray-800">
                        <li><strong>Expert:</strong> {doctor}</li>
                        <li><strong>Date:</strong> {date}</li>
                        <li><strong>Preferred Slot:</strong> {time}</li>
                        <li><strong>Type:</strong> {mode}</li>
                        <li>
                            <strong>Charges:</strong>
                            <span className="line-through text-red-400 ml-1">Rs. 2,600</span>
                            <span className="font-bold text-green-600 ml-2">Rs. {fees}</span>
                        </li>
                    </ul>
                </div>

                {/* Right: Contact Form */}
                <div>
                    <h2 className="text-2xl font-heading text-purple-700 mb-6">Contact Details</h2>

                    <input
                        type="tel"
                        name="mobile"
                        placeholder="Mobile Number"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full mb-4 px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-300"
                        required
                    />

                    <input
                        type="email"
                        name='email'
                        placeholder='Enter Email'
                        onChange={handleChange}
                        value={formData.email}
                        className="w-full mb-4 px-4 py-3 border border-gray-200 bg-gray-100 text-gray-500 rounded-xl"
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full mb-4 px-4 py-3 border border-purple-200 rounded-xl bg-white"
                        required
                    >
                        <option value="">Select Category</option>
                        {Object.keys(categoryMap).map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>

                    {formData.category && (
                        <select
                            name="subCategory"
                            value={formData.subCategory}
                            onChange={handleChange}
                            className="w-full mb-4 px-4 py-3 border border-purple-200 rounded-xl bg-white"
                            required
                        >
                            <option value="">Select Sub Category</option>
                            {categoryMap[formData.category].map((sub) => (
                                <option key={sub} value={sub}>{sub}</option>
                            ))}
                        </select>
                    )}

                    <textarea
                        name="text"
                        rows={4}
                        cols={10}
                        onChange={handleChange}
                        value={formData.text}
                        placeholder="Briefly describe your health concern..."
                        className="w-full mb-4 px-4 py-3 border border-purple-200 rounded-xl"
                    ></textarea>

                    <div className="flex items-start gap-3 mb-6">
                        <input
                            type="checkbox"
                            id="consent"
                            checked={agree}
                            onChange={(e) => setAgree(e.target.checked)}
                            className="mt-1 accent-purple-600"
                        />
                        <label htmlFor="consent" className="text-sm text-gray-600">
                            I hereby consent to the session being recorded for purposes outlined in the
                            <a href="/legal-policy" className="text-purple-600 underline ml-1">Privacy Policy</a>.
                        </label>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={!agree}
                        className={`w-full py-3 rounded-xl text-white font-semibold transition duration-200 ease-in-out 
          ${agree ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                        Continue to Payment
                    </button>
                </div>
            </div>
        </div>
    )
}