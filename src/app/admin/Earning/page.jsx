'use client'
import { useEffect, useState } from "react";
import { collection, setDoc, getDocs, query, where, doc, getDoc, updateDoc, increment, arrayUnion } from "firebase/firestore";
import { db, auth } from "@/config/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { toast } from "react-toastify";
import PageLoader from "@/components/PageLoader";
import { useRouter } from "next/navigation";

export default function AdminEarnings() {
    const [appointments, setAppointments] = useState([]);
    const [doctorStats, setDoctorStats] = useState([]);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [adminEarnings, setAdminEarnings] = useState(0);
    const [doctorPayouts, setDoctorPayouts] = useState(0);
    const [loading, setLoading] = useState(true);
    const [subscriptions, setSubscriptions] = useState([]);


    const [paying, setPaying] = useState(false);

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


    const handleSingleAppointmentPayment = async (appointment, adminEmail) => {
        const confirm = window.confirm(`Are you sure you want to ${appointment.payout} this payment?`);
        if (!confirm) return;
        setLoading(true);
        try {
            const {
                appointmentId: appointmentId,
                docid,
                fee,
                mode = "unknown",
            } = appointment;

            const fees = Number(fee || 0);

            // 1. Get Doctor Grade
            const doctorRef = doc(db, "doctors", docid);
            const doctorSnap = await getDoc(doctorRef);
            if (!doctorSnap.exists()) {
                alert("Doctor not found");
                return;
            }

            const doctor = doctorSnap.data();
            const grade = doctor.grade || "A";

            // 2. Determine commission by grade
            let commissionRate = 0.25;
            if (grade === "B") commissionRate = 0.30;
            else if (grade === "C") commissionRate = 0.35;

            const commission = fees * commissionRate;
            const payout = fees - commission;

            const paymentEntry = {
                fees,
                mode,
                commission,
                payout,
                paidOn: new Date().toISOString(),
                paidBy: adminEmail,
            };

            // 3. Save this under /wallet/{docid} with field named after appointmentId
            const walletRef = doc(db, "wallet", docid);
            await setDoc(walletRef, {
                [appointmentId]: paymentEntry
            }, { merge: true });

            const adminWalletRef = doc(db, "wallet", "ADMIN@TRUETALK");
            await setDoc(
                adminWalletRef,
                {
                    totalRevenue: increment(fees),
                    adminEarnings: increment(commission),
                    doctorPayouts: increment(payout),
                    lastUpdated: new Date().toISOString(),
                },
                { merge: true }
            );

            // 4. Update appointment docpayment status to "paid"
            const appointmentRef = doc(db, "appointments", appointmentId);
            await updateDoc(appointmentRef, {
                docpayment: "paid"
            });
            await fetchAppointments();
            toast.success("Payment recorded successfully!");

        } catch (error) {
            console.error("Payment failed:", error);
            alert("Error processing payment");
        } finally {
            setLoading(false);
        }
    };

    const handleSingleSubscriptionPayment = async (subscription, adminEmail) => {
        const confirm = window.confirm(`Are you sure you want to pay ₹${subscription.payout} for this subscription?`);
        if (!confirm) return;
        setLoading(true)
        try {
            const {
                docid,
                fees,
                userEmail,
                startedAt,
                grade,
                clientID,
                mode = "subscription",
            } = subscription;

            // 1️⃣ Commission already calculated in fetch, but recalculate for safety
            let commissionRate = 0.25;
            if (grade === "B") commissionRate = 0.30;
            else if (grade === "C") commissionRate = 0.35;

            const commission = fees * commissionRate;
            const payout = fees - commission;

            const paymentEntry = {
                fees,
                commission,
                mode,
                payout,
                paidOn: new Date().toISOString(),
                paidBy: adminEmail,
                type: "subscription",
                userEmail,
                clientID,
                startedAt,
            };

            // 2️⃣ Save under /wallet/{docid}
            const walletRef = doc(db, "wallet", docid);
            await setDoc(walletRef, {
                [clientID]: paymentEntry
            }, { merge: true });

            // 3️⃣ Update admin wallet
            const adminWalletRef = doc(db, "wallet", "ADMIN@TRUETALK");
            await setDoc(
                adminWalletRef,
                {
                    totalRevenue: increment(fees),
                    adminEarnings: increment(commission),
                    doctorPayouts: increment(payout),
                    lastUpdated: new Date().toISOString(),
                },
                { merge: true }
            );

            // 4️⃣ Update subscription status to paid
            const subscriptionRef = doc(db, "subscriptions", docid);
            const updatePath = `accepted.${clientID}.docpayment`;
            await updateDoc(subscriptionRef, {
                [updatePath]: "paid"
            });

            await fetchAppointments();
            toast.success("Subscription payment recorded successfully!");
        } catch (error) {
            console.error("Subscription Payment Failed:", error);
            alert("Error processing subscription payment");
        } finally {
            setLoading(false);
        }
    };


    const fetchAdminWallet = async () => {
        const ref = doc(db, "wallet", "ADMIN@TRUETALK");
        const snap = await getDoc(ref);
        if (snap.exists()) {
            const data = snap.data();
            setTotalRevenue(data.totalRevenue || 0);
            setAdminEarnings(data.adminEarnings || 0);
            setDoctorPayouts(data.doctorPayouts || 0);
        }
    };

    const fetchAppointments = async () => {
        const q = query(
            collection(db, "appointments"),
            where("status", "==", "completed"),
            where("payment", "==", "paid"),
            where("docpayment", "==", "pending")
        );
        const snapshot = await getDocs(q);
        const appts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        const detailedAppointments = [];
        let totalRevenue = 0;
        let adminEarnings = 0;
        let doctorPayouts = 0;

        for (const apt of appts) {
            const fee = Number(apt.fees || 0);
            const docid = apt.docid;

            // Fetch doctor profile
            const docRef = doc(db, "doctors", docid);
            const docSnap = await getDoc(docRef);
            if (!docSnap.exists()) continue;

            const docData = docSnap.data();

            const grade = docData.grade || "A";
            let commissionRate = 0.25;
            if (grade === "B") commissionRate = 0.30;
            else if (grade === "C") commissionRate = 0.35;

            const commission = fee * commissionRate;
            const payout = fee - commission;

            totalRevenue += fee;
            adminEarnings += commission;
            doctorPayouts += payout;


            detailedAppointments.push({
                appointmentId: apt.id,
                doctorName: docData.name || "Unknown",
                doctorEmail: docData.email || "",
                doctorPhoto: docData.photoURL || "",
                docid,
                grade,
                fee,
                commissionRate,
                commission,
                payout,
                mode: apt.mode || "unknown",
                date: apt.date || "",
                time: apt.time || "",
                patientName: apt.name || "",
                roomId: apt.roomId || "",
            });

            setAppointments(detailedAppointments);
            // setTotalRevenue(totalRevenue);
            // setAdminEarnings(adminEarnings);
            // setDoctorPayouts(doctorPayouts);
        }

        setAppointments(detailedAppointments);

        // -------------------- Accepted Subscriptions (status: active) --------------------
        const subsSnap = await getDocs(collection(db, "subscriptions"));
        const subscriptions = [];


        let subscriptionRevenue = 0;
        let subscriptionCommission = 0;
        let subscriptionPayout = 0;
        let activeSubscriptionCount = 0;

        for (const doc of subsSnap.docs) {
            const docid = doc.id;
            const docData = doc.data();

            const accepted = docData.accepted
                ? Object.entries(docData.accepted)
                    .filter(([email, data]) =>
                        data.status === "active" &&
                        data.payment === "paid" &&
                        data.docpayment === "pending"
                    )
                    .map(([email, data]) => {
                        const fee = Number(data.fees || 0);

                        // Grade-based commission like appointments
                        console.log(data.grade)
                        const grade = data.grade || "A";
                        let commissionRate = 0.25;
                        if (grade === "B") commissionRate = 0.30;
                        else if (grade === "C") commissionRate = 0.35;

                        const commission = fee * commissionRate;
                        const payout = fee - commission;

                        subscriptionRevenue += fee;
                        subscriptionCommission += commission;
                        subscriptionPayout += payout;
                        activeSubscriptionCount += 1;

                        return {
                            docid,
                            doctorName: data.doctor || "Unknown",
                            doctorEmail: docData.email || "",
                            grade,
                            fees: fee,
                            clientID: data.clientID,
                            userEmail: data.email,
                            status: data.status || "pending",
                            startedAt: data.startedAt?.toDate().toLocaleString() || "",
                            commission,
                            payout,
                        };
                    })
                : [];

            subscriptions.push(...accepted);
        }
        setSubscriptions(subscriptions);
        setLoading(false);
    };
    useEffect(() => {
        fetchAppointments();
        fetchAdminWallet();
    }, []);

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
                                        onClick={() => handleSingleAppointmentPayment(apt, "admin@truetalk.co.in")}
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
                                        onClick={() => handleSingleSubscriptionPayment(item, "admin@truetalk.com")}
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