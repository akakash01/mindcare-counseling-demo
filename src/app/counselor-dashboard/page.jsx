'use client'
import React from 'react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import Link from 'next/link';
import appointmentsData from "@/data/appointment.json"

export default function DoctorDashboard() {
    const [counts, setCounts] = useState({
        today: 1,
        completed: 2,
        cancelled: 0,
        total: 3,
    });
    const router = useRouter();

    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [editedDate, setEditedDate] = useState('');
    const [editedTime, setEditedTime] = useState('');
    const [user, setUser] = useState(null)

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setAppointments(appointmentsData)
            setAccessGranted(true)
            setLoading(false)
            // if (user?.role === 'counslor') {
            // }
            // else {
            //     router.push("/")
            //     toast.error("Not Allowed")
            // }
        }
        else {
            router.push("/")
            toast.error('user not found')
        }
    }, []);


    const joinroom = () => {
        setLoading(true);
        const roomid = btoa(selectedAppointment.roomId);
        const userID = btoa(user?.name.replace(/[^a-zA-Z0-9]/g, "") || "user" + Date.now());
        const mode = btoa(selectedAppointment.mode);
        const roomdata = {
            gdf654bcd: userID,
            g65drg5: roomid,
            kh448fgs: mode
        };

        // Save to localStorage before redirecting to payment
        localStorage.setItem("roomdata", JSON.stringify(roomdata));
        router.push('/communication/call');
    }

    function Card({ label, value, color }) {
        return (
            <div className={`p-4 rounded-2xl shadow-xl ${color}`}>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        );
    }
    if (loading || !accessGranted) return <PageLoader />;

    return (
        <div className="min-h-screen flex">
            {/* <div className="min-h-screen flex justify-center p-4 bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] relative overflow-hidden"> */}

            {/* Blurred Pastel Background Bubbles */}
            {/* <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#d1c4e9] opacity-30 rounded-full blur-[120px] z-0"></div>
            <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#b3e5fc] opacity-30 rounded-full blur-[120px] z-0"></div> */}

            {/* Main Content */}
            <main className="flex-1 p-8">
                <div className="mb-6">
                    <h2 className="text-xl sm:text-3xl font-semibold mb-4">Welcome {user?.name}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6">
                    <Card label="Today’s Appointments" value={counts.today} color="bg-blue-100 text-blue-700" />
                    <Card label="Completed Appointments" value={counts.completed} color="bg-green-100 text-green-700" />
                    <Card label="Cancelled Appointments" value={counts.cancelled} color="bg-red-100 text-red-700" />
                    <Card label="Total Appointments" value={counts.total} color="bg-purple-100 text-purple-700" />
                </div>

                {/* Today's Appointments */}
                <div className="bg-gray-100 p-4 sm:p-6 rounded-2xl shadow-lg">
                    <h3 className="text-lg sm:text-xl font-bold">Today’s Appointments</h3>
                    <div className="divide-y divide-gray-200">
                        {appointments.map((appt, idx) => (
                            <div key={idx} className="py-4 flex justify-between items-center">
                                <div>
                                    <p className="font-medium text-sm sm:text-base">{appt?.user?.name
                                        ? `${appt.user.name}`
                                        : 'Unknown User'}</p>
                                    <p className="text-xs sm:text-sm">{appt.time} - {appt.mode}</p>
                                </div>
                                {appt.status === 'pending' ? (
                                    <button
                                        className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-purple-600 hover:bg-purple-700 text-white"
                                        onClick={() => setSelectedAppointment(appt)}
                                    >
                                        View & Attend Patient
                                    </button>
                                ) : (
                                    <p className={`px-4 py-2 rounded-lg text-sm font-medium
                ${appt.status === 'cancelled' ? 'text-red-600 ' : 'text-green-600 '}`}>
                                        {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                                    </p>
                                )}

                            </div>
                        ))}
                    </div>
                </div>
                {/* Appointment Details Modal */}
                {selectedAppointment && (
                    <div className="fixed inset-0 bg-background bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center">
                        <div className="bg-white w-full max-w-4xl mx-3 sm:mx-auto rounded-2xl shadow-2xl p-4 sm:p-8 max-h-[90vh] overflow-y-auto">
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedAppointment(null)}
                                className="absolute top-5 right-6 text-2xl text-gray-400 hover:text-red-600"
                                title="Close"
                            >
                                ✕
                            </button>

                            {/* Header */}
                            <h2 className="text-xl sm:text-3xl font-bold text-purple-700 mb-4 sm:mb-6">Appointment Overview</h2>
                            {/* Content Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700 text-base">
                                <div>
                                    <p><span className="font-semibold">Client:</span> {selectedAppointment?.user?.name || 'N/A'} {selectedAppointment?.user?.lastName || ''}</p>
                                    <p><span className="font-semibold">Email:</span> {selectedAppointment?.email || 'N/A'}</p>
                                    <p><span className="font-semibold">Phone:</span> {selectedAppointment?.phone || 'N/A'}</p>
                                    <p><span className="font-semibold">Personality:</span> {selectedAppointment?.user?.personality || 'N/A'}</p>
                                    <p><span className="font-semibold">Mode:</span> {selectedAppointment?.mode || 'N/A'}</p>
                                    <p><span className="font-semibold">Time:</span> {selectedAppointment?.time || 'N/A'}</p>
                                    <p><span className="font-semibold">Date:</span> {selectedAppointment?.date || 'N/A'}</p>
                                    <p><span className="font-semibold">Payment:</span> {selectedAppointment?.payment || 'Not Provided'}</p>
                                    <p><span className="font-semibold">Fees:</span> ₹{selectedAppointment?.fees || 'Not Provided'}</p>
                                    <p><span className="font-semibold">Catgory:</span> {selectedAppointment?.category || 'N/A'}</p>
                                    <p><span className="font-semibold">Issue:</span> {selectedAppointment?.subCategory || 'N/A'}</p>
                                    <p><span className="font-semibold">ClientID:</span> {selectedAppointment?.user?.clientId || 'N/A'}</p>
                                    <p><span className="font-semibold">About:</span> {selectedAppointment?.text || 'N/A'}</p>
                                    <p><span className="font-semibold">Room ID:</span> <code className="text-purple-600">{selectedAppointment?.roomId || 'Not Assigned'}</code></p>
                                    <p><span className="font-semibold text-blue-400 hover:underline"><Link href={`/counselor-dashboard/quiz-result?h4fdg6h45=${btoa(selectedAppointment?.appointmentId)}`}>
                                        View Quiz Result !
                                    </Link></span></p>
                                </div>

                                {/* Editable Appointment Info */}
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Change Time of Appointment</h3>
                                    <div className="mb-4">

                                        <label className="block text-sm sm:text-base font-semibold text-gray-600 mb-1">Date</label>
                                        <input
                                            type="text"
                                            className="w-full p-2 sm:p-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            value={editedDate}
                                            required
                                            onChange={(e) => setEditedDate(e.target.value)}
                                            placeholder="e.g. Jun 12"
                                        />

                                    </div>
                                    <div className="mb-4">

                                        <label className="block text-sm sm:text-base font-semibold text-gray-600 mb-1">Time</label>
                                        <input
                                            type="text"
                                            className="w-full p-2 sm:p-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                            value={editedTime}
                                            required
                                            onChange={(e) => setEditedTime(e.target.value)}
                                            placeholder='Example 10:00 PM'
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Buttons */}
                            {selectedAppointment.status === "pending" && (
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
                                    <button
                                        onClick={() => joinroom()
                                        }
                                        className="text-sm sm:text-base px-4 py-2 sm:px-6 sm:py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
                                    >
                                        🚀 Join Now
                                    </button>
                                    {/* </div> */}

                                    <button
                                        title='close'
                                        className="text-sm sm:text-base px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-medium"
                                    >
                                        Mark as Completed
                                    </button>



                                    <div className="flex gap-x-25">
                                        <button
                                            className="text-sm sm:text-base px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                                        >
                                            ✏️ Change Time
                                        </button>

                                        <button
                                            title='close'

                                            className="text-sm sm:text-base px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
                                        >
                                            Cancelled Appointment
                                        </button>

                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )
                }
            </main >
        </div >
    );
}
