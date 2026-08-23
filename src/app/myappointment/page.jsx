'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import appointmentData from "@/data/appointment.json"

export default function MyAppointments() {
    const [user, setUser] = useState(null)
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter()

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setAccessGranted(true);
            setAppointments(appointmentData)
            setLoading(false)
        }
        else {
            router.replace("/login"); // Not logged in
            return;
        }
    }, []);
    var name = "user"
    const joinroom = (roomID, mode) => {
        setLoading(true);
        const roomid = btoa(roomID);
        const userID = btoa(name.replace(/[^a-zA-Z0-9]/g, "") || "user" + Date.now());
        const Mode = btoa(mode);
        const roomdata = {
            gdf654bcd: userID,
            g65drg5: roomid,
            kh448fgs: Mode
        };

        // Save to localStorage before redirecting to payment
        localStorage.setItem("roomdata", JSON.stringify(roomdata));
        router.push('/communication/call');
    }


    if (loading || !accessGranted) return <PageLoader />;

    return (
        <div className="relative overflow-hidden min-h-screen">
            <div className="blur-accent-top"></div>
            <div className="blur-accent-bottom"></div>
            <div className="max-w-5xl mx-auto mt-12 mb-8 p-6 bg-white shadow-xl rounded-3xl border border-purple-100">
                <h2 className="text-4xl font-extrabold text-purple-700 mb-8 text-center">My History</h2>

                {/* UPCOMING APPOINTMENTS */}
                <h3 className="text-2xl font-semibold text-green-600 mb-4 border-b pb-2">🗓️ Upcoming Appointments</h3>
                <ul className="space-y-6 mb-12">
                    {appointments.filter(a => a.status === 'pending').map((appt, index) => (
                        <li key={index} className="bg-green-50 border border-green-200 p-6 rounded-2xl shadow hover:shadow-md transition">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1 text-sm">
                                    <p><strong>Counselor:</strong> {appt.doctor}</p>
                                    <p><strong>Date:</strong> {appt.date}</p>
                                    <p><strong>Time:</strong> {appt.time}</p>
                                    <p><strong>Fees:</strong> ₹{appt.fees}</p>
                                    <p><strong>Mode:</strong> {appt.mode}</p>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Status:</strong> <span className="text-yellow-600 font-semibold">{appt.status}</span></p>
                                    <p><strong>Payment:</strong> <span className="text-green-700 font-semibold">{appt.payment}</span></p>
                                    <p><strong>Appointment ID:</strong> {appt.appointmentId}</p>
                                    <div className="mt-2">
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Room ID</label>
                                        <input
                                            readOnly
                                            value={appt.roomId}
                                            className="w-full p-2 border border-gray-300 rounded bg-gray-50 text-sm"
                                        />
                                        <button
                                            onClick={() => joinroom(appt.roomId, appt.mode)}
                                            className="mt-3 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                                        >
                                            Join Appointment
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                    {appointments.filter(a => a.status === 'pending').length === 0 && (
                        <p className="text-gray-500 text-center">No upcoming appointments.</p>
                    )}
                </ul>

                {/* PAST APPOINTMENTS */}
                <h3 className="text-2xl font-semibold text-gray-700 mb-4 border-b pb-2">📋 Past Appointments</h3>
                <ul className="space-y-6 mb-12">
                    {appointments.filter(a => a.status !== 'pending').map((appt, index) => (
                        <li key={index} className="bg-violet-50 border border-purple-200 p-6 rounded-2xl shadow hover:shadow-md transition">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                <div>
                                    <p><strong>Counselor:</strong> {appt.doctor}</p>
                                    <p><strong>Date:</strong> {appt.date}</p>
                                    <p><strong>Time:</strong> {appt.time}</p>
                                    <p><strong>Fees:</strong> ₹{appt.fees}</p>
                                    <p><strong>Mode:</strong> {appt.mode}</p>
                                </div>
                                <div>
                                    <p><strong>Status:</strong>
                                        <span className={`ml-2 font-semibold ${appt.status === 'cancelled' ? 'text-red-600' : 'text-green-600'}`}>
                                            {appt.status}
                                        </span>
                                    </p>
                                    <p><strong>Payment:</strong> <span className="text-green-700 font-semibold">{appt.payment}</span></p>
                                    <p><strong>Appointment ID:</strong> {appt.appointmentId}</p>

                                    {appt.status === 'cancelled' && (
                                        <div className="bg-red-100 text-red-700 mt-4 p-3 rounded-md border border-red-300 text-sm">
                                            Appointment was cancelled. Refund will be processed within 12 hours.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </li>
                    ))}
                    {appointments.filter(a => a.status !== 'pending').length === 0 && (
                        <p className="text-gray-500 text-center">No past appointments.</p>
                    )}
                </ul>
            </div>
        </div>
    )
}