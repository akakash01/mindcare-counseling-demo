'use client'
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PageLoader from "@/components/PageLoader";
import { useRouter } from "next/navigation";

export default function AdminEarnings() {
    const [appointments, setAppointments] = useState([]);
    const [totalRevenue, setTotalRevenue] = useState(5000);
    const [adminEarnings, setAdminEarnings] = useState(500);
    const [doctorPayouts, setDoctorPayouts] = useState(4500);
    const [loading, setLoading] = useState(true);
    const [subscriptions, setSubscriptions] = useState([]);


    const router = useRouter();

    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));

        // User not found
        if (!storedUser) {
            toast.error("User not found");
            router.push("/");
            return;
        }

        try {

            // Check admin access
            if (storedUser?.role === "admin") {
                setAccessGranted(true);
                setLoading(false);
            } else {
                toast.error("Not Allowed");
                router.push("/");
            }
        } catch (error) {
            console.error("Invalid user data:", error);

            toast.error("Invalid user data");
            router.push("/");
        }
    }, [router]);


    console.log(subscriptions)
    if (loading || !accessGranted) return <PageLoader />;


    return (
        <div className="p-4 sm:p-6 min-h-screen text-gray-900">
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-6 flex items-center gap-2">
                💼 Admin Earnings Dashboard
            </h1>

            {/* Earnings Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                <div className="bg-white p-5 rounded-xl shadow text-center">
                    <h2 className="text-sm sm:text-base text-gray-600 mb-1">Total Revenue</h2>
                    <p className="text-xl sm:text-2xl font-bold text-green-600">₹{totalRevenue.toFixed(2)}</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow text-center">
                    <h2 className="text-sm sm:text-base text-gray-600 mb-1">Admin Earnings</h2>
                    <p className="text-xl sm:text-2xl font-bold text-blue-600">₹{adminEarnings.toFixed(2)}</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow text-center">
                    <h2 className="text-sm sm:text-base text-gray-600 mb-1">Counselor Payouts</h2>
                    <p className="text-xl sm:text-2xl font-bold text-purple-600">₹{doctorPayouts.toFixed(2)}</p>
                </div>
            </div>

            {/* Payout Table */}
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-700">
                👨‍⚕️ Counselor Payout Summary
            </h2>

            <div className="overflow-x-auto bg-white rounded-xl shadow">
                <table className="min-w-full text-sm sm:text-base">
                    <thead className="bg-gray-100 text-gray-600 uppercase tracking-wider">
                        <tr>
                            <th className="px-4 py-3 text-left">Counselor</th>
                            <th className="px-4 py-3 text-left">Grade</th>
                            <th className="px-4 py-3 text-left">Mode</th>
                            <th className="px-4 py-3 text-left">Fee</th>
                            <th className="px-4 py-3 text-left">Commission</th>
                            <th className="px-4 py-3 text-left">Payout</th>
                            <th className="px-4 py-3 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((apt) => (
                            <tr key={apt.appointmentId} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="px-4 py-3 flex items-center gap-3">
                                    {apt.photoURL && (
                                        <img src={apt.photoURL} alt="doc" className="w-8 h-8 rounded-full object-cover border" />
                                    )}
                                    <div>
                                        <div className="font-medium">{apt.doctorName}</div>
                                        <div className="text-xs text-gray-500">{apt.doctorEmail}</div>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{apt.grade}</td>
                                <td className="px-4 py-2 capitalize">{apt.mode}</td>
                                <td className="px-4 py-2">₹{apt.fee}</td>
                                <td className="px-4 py-2 text-red-500">₹{apt.commission.toFixed(2)}</td>
                                <td className="px-4 py-2 text-green-600">₹{apt.payout.toFixed(2)}</td>
                                <td className="px-4 py-2">
                                    <button
                                        onClick={() => toast.success(`Paying ₹${apt.payout.toFixed(2)} to ${apt.doctorName}`)}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm sm:text-base transition"
                                    >
                                        Pay
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tbody>
                        {subscriptions.map((item) => (
                            <tr key={item.userEmail + item.docid} className="border-b border-gray-200 hover:bg-gray-50 ">
                                <td className="px-4 py-3 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">D</div>
                                    <div>
                                        <div className="font-medium">{item.doctorName}</div>
                                        <div className="text-xs text-gray-500">{item.docid}</div>
                                    </div>
                                </td>
                                <td>{item.grade}</td>
                                <td className="px-4 py-2 font-medium ">Subscription</td>
                                <td>₹ {item.fees}</td>
                                <td className="text-red-500">₹ {item.commission.toFixed(2)}</td>
                                <td className="text-green-600">₹ {item.payout.toFixed(2)}</td>
                                <td className="px-4 py-2">
                                    <button
                                        onClick={() => toast.success(`Paying ₹${item.payout.toFixed(2)} to ${item.doctorName}`)}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                                    >
                                        Pay
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}