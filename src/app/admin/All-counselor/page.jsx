'use client'
import { useEffect, useState } from 'react';
import { collection, getDocs, deleteDoc, doc, getDoc, query, where } from 'firebase/firestore';
import { db, auth } from '@/config/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import PageLoader from '@/components/PageLoader';
import couselorsData from '@/data/counselors.json';

export default function AllDoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [search, setsearch] = useState('')
    const [counselors, setCounselors] = useState([])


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
                setCounselors(couselorsData)
                setAccessGranted(true);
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
    }, []);



    const filteredExperts = counselors.filter((counselor) => {
        const searchValue = search.toLowerCase().trim();

        return (
            counselor.name?.toLowerCase().includes(searchValue) ||
            String(counselor.id).toLowerCase().includes(searchValue) ||
            counselor.speciality?.toLowerCase().includes(searchValue)
        );
    });

    if (!accessGranted) return <PageLoader />

    return (
        <div className="min-h-screen p-4 sm:p-6  text-gray-900 ">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-purple-700">All Counselors</h1>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by DOC ID, Name or Title..."
                    value={search}
                    onChange={(e) => setsearch(e.target.value)}
                    className="w-full sm:w-1/2 px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExperts.map((doc) => (
                    <div
                        key={doc.id}
                        className="bg-white p-5 sm:p-6 rounded-xl shadow-md hover:shadow-xl border border-gray-100 transition-all"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <img
                                src={doc.photoURL || '/Doctor-Male.jpg.webp'}
                                alt="Doctor"
                                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border shadow"
                            />
                            <div>
                                <h2 className="text-lg sm:text-xl font-semibold">{doc.name}</h2>
                                <p className="text-sm text-gray-500 300">{doc.speciality}</p>
                            </div>
                        </div>

                        <div className="text-sm space-y-1 leading-relaxed">
                            <p><strong>Email:</strong> {doc.email || "NA"}</p>
                            <p><strong>Doc ID:</strong> {doc.id || "NA"}</p>
                            <p><strong>Grade:</strong> {doc.grade || "NA"}</p>
                            <p><strong>Degree:</strong> {doc.degree || '—'}</p>
                            <p><strong>Experience:</strong> {doc.experience || '—'} years</p>
                            <p><strong>Role:</strong> {doc.role}</p>
                            <p className='overflow-auto'><strong>Token:</strong> {doc.token || "NA"}</p>
                            <p><strong>Total Appointments:</strong> {doc.totalAppointments || 0}</p>
                            <hr className="my-2 border-gray-300" />
                            <p><strong>Bank:</strong> {doc.bank || "N/A"}</p>
                            <p><strong>UPI ID:</strong> {doc.upiId || "N/A"}</p>
                            <p><strong>Account Holder Name:</strong> {doc.accName || "N/A"}</p>
                            <p><strong>Account Number:</strong> {doc.accNumber || "N/A"}</p>
                            <p><strong>IFSC Code:</strong> {doc.ifscCode || "N/A"}</p>
                            <p><strong>Bank Branch:</strong> {doc.bankBranch || "N/A"}</p>
                        </div>

                        <button
                            onClick={() => { toast.success("Remove Counselor") }}
                            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm sm:text-base font-medium transition"
                        >
                            🗑️ Remove Counselor
                        </button>
                    </div>
                ))}
            </div>
        </div>

    );
}
