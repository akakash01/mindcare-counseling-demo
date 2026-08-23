'use client';

import counselors from "@/data/counselors.json"
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import PageLoader from '@/components/PageLoader';

export default function DoctorList() {

    const [search, setSearch] = useState('');
    const [user, setUser] = useState(null)
    const router = useRouter();
    const [experts, setExperts] = useState([])
    const [filterTopDoctors, setFilterTopDoctors] = useState(false);
    const [loading, setLoading] = useState(true);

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


    useEffect(() => {
        const fetchDoctors = async () => {
            setExperts(counselors);
        };
        fetchDoctors();
        setLoading(false);
    }, []);

    const filteredExperts = experts
        .filter((doctor) =>
            doctor.name.toLowerCase().includes(search.toLowerCase()) ||
            (doctor.speciality || "").toLowerCase().includes(search.toLowerCase())
        )
        .filter((doctor) => {
            if (filterTopDoctors) {
                return (doctor.grade || "").toUpperCase() === "A";
            }
            return true;
        });

    if (loading || !accessGranted) return <PageLoader />

    return (
        <section className="min-h-screen p-6 bg-gradient-to-br from-[#f0f4ff] to-[#e4ecfa] font-body">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search by name or speciality..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-xl w-full max-w-md bg-white text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                />

                <button
                    onClick={() => setFilterTopDoctors(!filterTopDoctors)}
                    className={`px-5 py-2 rounded-xl text-white font-heading tracking-wide shadow-md transition duration-200 ${filterTopDoctors ? "bg-blue-700" : "bg-blue-600"} hover:bg-blue-800`}
                >
                    {filterTopDoctors ? "Show All" : "Top Experts"}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExperts.map((doctor, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4 hover:shadow-2xl transition duration-300"
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={doctor.photoURL ? doctor.photoURL : "/Doctor-Male.jpg.webp"}
                                alt={doctor.name}
                                className="w-16 h-16 rounded-full object-cover border border-gray-300"
                            />
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 font-heading">{doctor.name}</h3>
                                <p className="text-sm text-blue-600 font-medium">{doctor.speciality}</p>
                            </div>
                        </div>

                        <div className="text-gray-700 text-sm font-body leading-relaxed">
                            <p>💬 <span className="font-medium text-gray-900">About:</span> {doctor.about}</p>
                        </div>

                        <div className="mt-auto flex pt-2">
                            <button
                                onClick={() => {
                                    router.push(`/Appointment/counselor?h4fdg6h45=${btoa(doctor.id)}`);
                                    setLoading(true);
                                }}
                                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-xl font-medium font-heading hover:from-blue-600 hover:to-blue-700 transition"
                            >
                                Book Appointment
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

