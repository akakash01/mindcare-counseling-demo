"use client";

import { useEffect, useState } from "react";
import React from "react";
import { collection, getDocs, getDoc, doc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "@/config/firebase";
import { toast } from "react-toastify";
import PageLoader from "@/components/PageLoader";
import { useRouter } from "next/navigation";

export default function AllAppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [search, setSearch] = useState("");
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);


    const router = useRouter();

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                router.replace("/login"); // Not logged in
                return;
            }

            const email = user.email;
            const ref = doc(db, "users", email);
            const snap = await getDoc(ref);

            if (!snap.exists()) {
                router.replace("/");
                return;
            }

            const data = snap.data();

            // ✅ Check both role and token exist
            if (data.role === 'admin' && data.token === 'ADMINhJ5p2LzDT8Xu3WkmNo1VFbaYPZHt0EiGgKUByrMXAe9CLvdQw' && data.atoken === 'ACCESSCq4rPdmnH9Zjk3rPQGHNMJcfVo5gTdXvsmUe21Wx7btqyAKLyCq4rPQGHNMJ') {
                setAccessGranted(true);
            } else {
                router.replace("/"); // No role/token
            }
        });

        return () => unsubscribe();
    }, []);


    // Fetch all appointments from Firestore
    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const snapshot = await getDocs(collection(db, "appointments"));
            const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            setAppointments(data);
            setFiltered(data);
        } catch (error) {
            toast.error("Failed to fetch appointments");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(prev => (prev === id ? null : id));
    };


    // Filter logic on search input
    useEffect(() => {
        const searchLower = search.toLowerCase();
        const filteredData = appointments.filter(
            (item) =>
                item.appointmentId?.toLowerCase().includes(searchLower) ||
                item.docid?.toLowerCase().includes(searchLower) ||
                item.email?.toLowerCase().includes(searchLower)
        );
        setFiltered(filteredData);
    }, [search, appointments]);

    if (loading || !accessGranted) return <PageLoader />;

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">📋 All Appointments</h1>

            <div className="mb-6">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by Appointment ID, Doc ID, or Email"
                    className="w-full md:w-96 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {loading ? (
                <p className="text-center">Loading appointments...</p>
            ) : filtered.length === 0 ? (
                <p className="text-center text-gray-500">No appointments found.</p>
            ) : (
                <div className="overflow-x-auto shadow border rounded-lg">
                    <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-4 py-2">Appointment ID</th>
                                <th className="px-4 py-2">User Email</th>
                                <th className="px-4 py-2">Doc ID</th>
                                <th className="px-4 py-2">Date</th>
                                <th className="px-4 py-2">Time</th>
                                <th className="px-4 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((apt) => (
                                <React.Fragment key={apt.id}>
                                    <tr
                                        onClick={() => toggleExpand(apt.id)}
                                        className="cursor-pointer border-t hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-2">{apt.appointmentId}</td>
                                        <td className="px-4 py-2">{apt.email}</td>
                                        <td className="px-4 py-2">{apt.docid}</td>
                                        <td className="px-4 py-2">{apt.date}</td>
                                        <td className="px-4 py-2">{apt.time}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${apt.status === "completed"
                                                ? " text-green-700"
                                                : apt.status === "cancelled"
                                                    ? " text-red-700"
                                                    : "text-yellow-500"
                                                }`}>
                                                {apt.status}
                                            </span>
                                        </td>
                                    </tr>

                                    {expandedId === apt.id && (
                                        <tr className="bg-gray-50 0">
                                            <td colSpan="6" className="p-4 text-sm text-gray-700">
                                                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                                                    <p><strong>Name:</strong> {apt.name}</p>
                                                    <p><strong>Mobile:</strong> {apt.mobile || "N/A"}</p>
                                                    <p><strong>Category:</strong> {apt.category || "N/A"}</p>
                                                    <p><strong>Subcategory:</strong> {apt.subCategory || "N/A"}</p>
                                                    <p><strong>Mode:</strong> {apt.mode || "N/A"}</p>
                                                    <p><strong>Payment:</strong> ₹{apt.fees || 0}</p>
                                                    <p><strong>DocPayment:</strong> ₹{apt.docpayment || 0}</p>
                                                    <p><strong>Payment Status:</strong> {apt.payment || "unpaid"}</p>
                                                    <p><strong>Doctor:</strong> {apt.doctor || "N/A"}</p>
                                                    <p><strong>Room ID:</strong> {apt.roomId || "N/A"}</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}

                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
