'use client'
import { useEffect, useState } from 'react';
import PageLoader from '@/components/PageLoader';
import { useRouter } from 'next/navigation';

export default function AppointmentHistory() {
    const [user, setUser] = useState(null);
    const [search, setSearch] = useState('');
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();
    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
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
        }
    }, []);


    const filteredExperts = appointments.filter((doctor) =>
        doctor.appointmentId.toLowerCase().includes(search.toLowerCase()) ||
        (doctor.name || "").toLowerCase().includes(search.toLowerCase())
    );

    if (loading || !accessGranted) return <PageLoader />

    return (
        <div className="min-h-screen flex text-gray-800">
            <main className="flex-1 px-4 py-6 sm:p-8 w-full max-w-5xl mx-auto">
                <h2 className="text-xl sm:text-2xl font-bold mb-4">📋 Appointment History</h2>

                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by Appointment ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full md:w-1/2 px-4 py-2 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {appointments.length === 0 ? (
                    <p className="text-gray-500 text-sm sm:text-base">No past appointments found.</p>
                ) : (
                    <div className="bg-blue-50 p-4 sm:p-6 rounded-2xl shadow-lg">
                        <div className="divide-y divide-gray-200">
                            {filteredExperts.map((appt, idx) => (
                                <div key={idx} className="py-4 flex flex-col sm:flex-row justify-between gap-2 sm:gap-0 sm:items-center">
                                    <div className="space-y-1">
                                        <p className="font-semibold text-sm sm:text-base">
                                            {appt?.user?.firstName && appt?.user?.lastName
                                                ? `${appt.user.firstName} ${appt.user.lastName}`
                                                : 'Unknown User'}
                                            <span className="ml-1">• {appt.category}</span> – <span className="italic">"{appt.text}"</span>
                                        </p>
                                        <p className="text-gray-600 text-sm">
                                            {appt.date} – {appt.time} – {appt.mode} • ₹{appt.fees}
                                        </p>
                                        <p className="text-sm">
                                            <strong>Doctor:</strong> {appt.docid} • <strong>ID:</strong> {appt.appointmentId}
                                        </p>
                                    </div>
                                    <div className="mt-2 sm:mt-0">
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold 
                  ${appt.status === 'completed'
                                                    ? 'text-green-700'
                                                    : 'text-red-600'}`}
                                        >
                                            {appt.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>

    );
}
