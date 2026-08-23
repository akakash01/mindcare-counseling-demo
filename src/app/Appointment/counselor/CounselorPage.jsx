'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import counselors from "@/data/counselors.json"

const getNext7Days = () => {
    const options = { month: 'short', day: '2-digit' };
    const today = new Date();
    const result = [];

    for (let i = 0; i < 5; i++) {
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + i);
        result.push(nextDate.toLocaleDateString('en-US', options));
    }

    return result;
};

// Usage:
const dates = getNext7Days();


export default function CounselorPage() {
    // const { docid, userEmail } = useAuth();
    const [selectedMode, setSelectedMode] = useState('Video Call');
    const [selectedDate, setSelectedDate] = useState('Jun 23');
    const [selectedTime, setSelectedTime] = useState('');
    const [loading, setLoading] = useState(true)
    const [fees, setFees] = useState('');
    const params = useSearchParams();
    const router = useRouter();
    const [user, setUser] = useState(null);
    const clientID = user?.clientId
    const id = atob(params.get('h4fdg6h45'));
    const [doctor, setDoctor] = useState(null);
    const [slots, setSlots] = useState([]);
    const [MySubscriptions, setMySubscriptions] = useState([]);

    const [accessGranted, setAccessGranted] = useState(false);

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

    const generateTimeSlots = (start = "10:00", end = "22:00", interval = 60) => {
        const slots = [];
        let [hour, minute] = start.split(":").map(Number);
        const [endHour, endMinute] = end.split(":").map(Number);

        while (hour < endHour || (hour === endHour && minute < endMinute)) {
            const date = new Date();
            date.setHours(hour, minute);

            const formatted = date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            });

            slots.push(formatted);

            minute += interval;
            if (minute >= 60) {
                hour += Math.floor(minute / 60);
                minute %= 60;
            }
        }

        return slots;
    };


    useEffect(() => {
        if (id) {
            const getDoctor = async () => {
                const counselor = counselors.find((item) => item.id === Number(id));
                if (counselor) {
                    setDoctor(counselor);
                } else {
                    toast.info('No such counselor!');
                }
            };
            getDoctor();
            setSlots(generateTimeSlots());
            setLoading(false);
        }
    }, [id]);




    const handleBooked = () => {
        // setLoading(true);
        const doctorName = btoa(doctor.name);
        const docid = btoa(id);
        const date = btoa(selectedDate);
        const time = btoa(selectedTime);
        const mode = btoa(selectedMode);
        const feess = btoa(fees);
        const appointmentData = {
            gdf654bcd: doctorName,
            g65drg5: docid,
            kh448fgs: date,
            f154dg: time,
            h5fdh8b2: mode,
            s8fz2z5: feess,
        };

        // Save to localStorage before redirecting to payment
        localStorage.setItem("appointmentData", JSON.stringify(appointmentData));
        router.push('/Appointment/review-booked');
    };

    if (!doctor || loading || !accessGranted) return <PageLoader />;

    return (
        <div className="max-w-4xl mt-10 mb-8 mx-auto p-6 bg-white min-h-screen rounded-2xl shadow-md font-body">
            <div className="blur-accent-top"></div>
            <div className="blur-accent-bottom"></div>
            {/* Doctor Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 mb-6 bg-gradient-to-r from-white to-blue-50 p-5 rounded-2xl shadow"
            >
                <img
                    src={doctor.photoURL ? doctor.photoURL : "/Doctor-Male.jpg.webp"}
                    alt={doctor.name}
                    width={80}
                    height={80}
                    className="rounded-full w-20 h-20 object-cover border border-gray-200"
                />
                <div>
                    <h2 className="text-2xl font-heading text-gray-900">{doctor.name}</h2>
                    <p className="text-sm text-gray-600">{doctor.speciality}</p>
                    <div className="text-yellow-500 mt-1">⭐ {doctor.rating}</div>
                    <p className="text-sm text-gray-600 mt-1">{doctor.about}</p>
                </div>
            </motion.div>

            {/* Contact Modes */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 mb-10"
            >
                <h3 className="text-lg font-semibold text-gray-800">Choose Your Mode of Contact</h3>

                {/* Chat Mode */}
                <div className={`p-5 rounded-2xl shadow flex justify-between items-center transition ${selectedMode === 'Chat' ? 'border-2 border-orange-400 bg-orange-50' : 'bg-white'}`}>
                    <div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mb-1 inline-block">Limited Offer</span>
                        <p className="text-lg font-medium text-gray-800">Chat</p>
                        <p className="text-gray-400 text-sm line-through">₹999</p>
                        <p className="text-2xl font-bold text-green-600">
                            {MySubscriptions[0]?.status === 'active' ? 'Free Access' : `₹${doctor.chatFee}`}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Quick chat session for short issues.</p>
                    </div>
                    <button
                        onClick={() => {
                            setSelectedMode('Chat');
                            setFees(MySubscriptions[0]?.status === 'active' ? 0 : doctor.chatFee);
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl"
                    >
                        {MySubscriptions[0]?.status === 'active' ? 'FREE' : 'SELECT'}
                    </button>
                </div>

                {/* Voice Call Mode */}
                <div className={`p-5 rounded-2xl shadow flex justify-between items-center transition ${selectedMode === 'Voice Call' ? 'border-2 border-orange-400 bg-orange-50' : 'bg-white'}`}>
                    <div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mb-1 inline-block">Limited Offer</span>
                        <p className="text-lg font-medium text-gray-800">Call</p>
                        <p className="text-gray-400 text-sm line-through">₹1200</p>
                        <p className="text-2xl font-bold text-green-600">
                            {MySubscriptions[0]?.status === 'active' ? 'Free Access' : `₹${doctor.voiceCallFee}`}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Voice communication for clarity.</p>
                    </div>
                    <button
                        onClick={() => {
                            setSelectedMode('Voice Call');
                            setFees(MySubscriptions[0]?.status === 'active' ? 0 : doctor.voiceCallFee);
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl"
                    >
                        {MySubscriptions[0]?.status === 'active' ? 'FREE' : 'SELECT'}
                    </button>
                </div>

                {/* Video Call Mode */}
                <div className={`p-5 rounded-2xl shadow flex justify-between items-center transition ${selectedMode === 'Video Call' ? 'border-2 border-orange-400 bg-orange-50' : 'bg-white'}`}>
                    <div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mb-1 inline-block">Limited Offer</span>
                        <p className="text-lg font-medium text-gray-800">Video Call</p>
                        <p className="text-gray-400 text-sm line-through">₹2000</p>
                        <p className="text-2xl font-bold text-green-600">
                            {MySubscriptions[0]?.status === 'active' ? 'Free Access' : `₹${doctor.videoCallFee}`}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Visual interaction for better observation.</p>
                    </div>
                    <button
                        onClick={() => {
                            setSelectedMode('Video Call');
                            setFees(MySubscriptions[0]?.status === 'active' ? 0 : doctor.videoCallFee);
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl"
                    >
                        {MySubscriptions[0]?.status === 'active' ? 'FREE' : 'SELECT'}
                    </button>
                </div>

                {/* Subscription Box */}
                {doctor.subscription && MySubscriptions?.length === 0 && (
                    <div className={`p-6 rounded-2xl shadow border mt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${selectedMode === 'subscription' ? 'border-orange-400 bg-orange-50' : 'bg-white'}`}>
                        <div className="flex-1">
                            <div className="text-sm text-green-700 bg-green-100 px-2 py-1 inline-block rounded-full mb-2 font-medium">🎉 Limited Time Offer</div>
                            <h3 className="text-xl font-semibold text-gray-900">Set Your Personal Counselor</h3>
                            <p className="text-sm text-gray-400 mt-1 line-through">₹10,000</p>
                            <p className="text-2xl font-bold text-green-600 mt-1">₹{doctor.subscription}</p>
                            <p className="text-sm text-gray-600 mt-2 leading-snug">Enjoy 7 days of unlimited chat, call, and video sessions with your personal counselor.</p>
                        </div>
                        <button
                            onClick={handleSubscriptionRequest}
                            className="bg-orange-500 hover:bg-orange-600 transition text-white font-semibold px-6 py-2 rounded-xl shadow-sm"
                        >
                            Send Request
                        </button>
                    </div>
                )}
            </motion.div>

            {/* Date Picker */}
            <div className="mb-4">
                <h4 className="text-md font-semibold text-gray-800 mb-2">Select a Date</h4>
                <div className="flex gap-3 overflow-x-auto pb-2">
                    {dates.map((date) => (
                        <button
                            key={date}
                            onClick={() => setSelectedDate(date)}
                            className={`px-4 py-2 rounded-full border transition ${selectedDate === date ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-800'}`}
                        >
                            {date}
                        </button>
                    ))}
                </div>
            </div>

            {/* Time Slots */}
            <div className="mb-4">
                <h4 className="text-md font-semibold text-gray-800 mb-2">Available Time Slots</h4>
                <div className="flex gap-3 flex-wrap">
                    {slots?.map((time) => (
                        <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`px-4 py-2 rounded-xl border transition ${selectedTime === time ? 'bg-green-500 text-white' : 'bg-white text-gray-800'}`}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary */}
            {selectedTime && (
                <div className="mt-6 p-5 bg-green-50 rounded-xl shadow text-green-900">
                    ✅ You selected <strong>{selectedMode}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>
                    <button
                        onClick={handleBooked}
                        className="bg-orange-500 hover:bg-orange-600 mt-4 ml-5 text-white px-5 py-2 rounded-xl"
                    >
                        Book Your Slot
                    </button>
                </div>
            )}
        </div>
    )
}