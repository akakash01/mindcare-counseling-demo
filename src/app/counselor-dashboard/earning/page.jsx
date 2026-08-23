'use client'
import { useEffect, useState } from "react";
import PageLoader from "@/components/PageLoader";
import { useRouter } from "next/navigation";

export default function DoctorEarnings() {
    const [user, setUser] = useState(null);
    const [payments, setPayments] = useState([]);
    const [totalEarnings, setTotalEarnings] = useState(0);
    const [loading, setLoading] = useState(true)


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

    if (loading || !accessGranted) return <PageLoader />;

    return (
        <div className="p-4 sm:p-6 min-h-screen text-gray-900">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-xl sm:text-3xl font-semibold mb-4 sm:mb-6">💵 My Earnings</h1>

                <div className="bg-green-100 text-green-800 px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow mb-4 sm:mb-6">
                    <p className="text-sm sm:text-lg font-medium">
                        Total Earnings Received: <span className="font-bold">₹{totalEarnings.toFixed(2)}</span>
                    </p>
                </div>

                <div className="overflow-x-auto rounded-lg shadow-md">
                    <table className="min-w-full text-xs sm:text-sm divide-y divide-gray-200">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-3 sm:px-4 py-2 text-left">Appointment ID</th>
                                <th className="px-3 sm:px-4 py-2 text-left">Mode</th>
                                <th className="px-3 sm:px-4 py-2 text-left">Fee</th>
                                <th className="px-3 sm:px-4 py-2 text-left">Charges</th>
                                <th className="px-3 sm:px-4 py-2 text-left">Received Amount</th>
                                <th className="px-3 sm:px-4 py-2 text-left">Paid On</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {payments.length > 0 ? (
                                payments.map((p) => (
                                    <tr key={p.appointmentId} className="hover:bg-gray-50 transition">
                                        <td className="px-3 sm:px-4 py-2 font-mono break-all">{p.appointmentId || 'xyz'}</td>
                                        <td className="px-3 sm:px-4 py-2 capitalize">{p.mode || 'chat'}</td>
                                        <td className="px-3 sm:px-4 py-2">₹{p.fees || 'xxx'}</td>
                                        <td className="px-3 sm:px-4 py-2 text-red-500">₹{p.commission?.toFixed(2) || '5%'}</td>
                                        <td className="px-3 sm:px-4 py-2 text-green-600">₹{p.payout?.toFixed(2) || '95%'}</td>
                                        <td className="px-3 sm:px-4 py-2">{new Date(p.paidOn).toLocaleString() || 'dd/mm/yy'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-6 text-gray-500">
                                        No earnings yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}