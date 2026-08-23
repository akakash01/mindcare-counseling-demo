'use client'
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PageLoader from "@/components/PageLoader";
import { useRouter } from "next/navigation";


export default function ProfilePage() {
  const [profile, setProfile] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  const [accessGranted, setAccessGranted] = useState(false);


  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setAccessGranted(true);
      setLoading(false)
    }
    else {
      router.replace("/login"); // Not logged in
      return;
    }
  }, []);

  useEffect(() => {
    if (!user) {
      return; // ⛔ stop execution if email is not valid
    }

    const fetchUser = async () => {
      try {

        const defaultData = {
          name: "user",
          username: "user" + Math.floor(Math.random() * 1000),
          email: "user@gmail.com",
          dob: "dd/mm/yy",
          gender: "na",
          address: "na",
          mobile: "123456789",
          occupation: "na",
          personality: "na",
          clientId: "123",
        };
        setProfile(defaultData);
      }
      catch (error) {
        toast.error("Error fethcing user:", error)
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [user]);


  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };


  if (loading || !accessGranted) return <PageLoader />;

  return (
    // <div className="min-h-screen bg-[#f7f9fc] py-10 px-4">
    <div className="relative min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-300 opacity-30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-30 rounded-full blur-[120px]"></div>

      <div className="max-w-4xl mx-auto bg-white mt-7 mb-7 rounded-3xl shadow-lg overflow-hidden">
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 h-36">
          <div className="absolute -bottom-12 left-6 w-24 h-24 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg">
            {profile.photoURL ? (
              <img src={profile.photoURL} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <img src="/profile.png" alt="default" className="w-full h-full object-cover" />
            )}
          </div>
        </div>

        <div className="pt-20 px-6 sm:px-10 pb-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
            {!editMode && (
              <button
                onClick={(e) => {
                  toast.warn("Not Allowed")
                }
                }
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
              >
                Edit Profile
              </button>
            )}
          </div>
          <div className="text-gray-700 space-y-2 text-sm sm:text-base">
            <p className="text-xl font-semibold text-gray-800">{profile.name || "N/A"}</p>
            <p>@{profile.username}</p>
            <p>{profile.occupation}</p>
            <hr className="my-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3">
              <p><strong>DOB:</strong> {profile.dob || "N/A"}</p>
              <p><strong>Gender:</strong> {profile.gender || "N/A"}</p>
              <p><strong>Mobile:</strong> {profile.mobile || "N/A"}</p>
              <p><strong>Address:</strong> {profile.address || "N/A"}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              {user?.role === 'user' && (
                <>
                  <p><strong>Personality:</strong> {profile.personality} <a href="https://www.16personalities.com" className="text-blue-600 underline" target="_blank">(Take Test)</a></p>
                  <p><strong>Client ID:</strong> {profile.clientId}</p>
                </>
              )}
              {user?.role === 'counslor' && (
                <>
                  <p><strong>Specialization:</strong> {profile.speciality || "N/A"}</p>
                  <p><strong>Grade:</strong> {profile.grade || "N/A"}</p>
                  <p><strong>Subscription:</strong> {profile.subscription || "N/A"}</p>
                  <p><strong>Chat Fees:</strong> ₹{profile.chatfees || "N/A"}</p>
                  <p><strong>Voice Fees:</strong> ₹{profile.voicecfees || "N/A"}</p>
                  <p><strong>Video Fees:</strong> ₹{profile.videocallfees || "N/A"}</p>
                  <p><strong>About:</strong> {profile.about || "N/A"}</p>
                  <p><strong>Experience:</strong> {profile.experience || "N/A"} years</p>
                  <p><strong>License No.:</strong> {profile.licenseNumber || "N/A"}</p>
                  <p><strong>Clinic Address:</strong> {profile.clinicAddress || "N/A"}</p>
                  <p><strong>Platform Charges:</strong> A - 25%, B - 30%, C - 35%</p>
                  <hr className="my-2 border-gray-300" />
                  <p></p>
                  <h2 className="text-lg font-semibold text-gray-800">Bank Details</h2>
                  <p></p>

                  {/* Bank Details Form */}
                  <p><strong>Bank:</strong> {profile.bank || "N/A"}</p>
                  <p><strong>UPI ID:</strong> {profile.upiId || "N/A"}</p>
                  <p><strong>Account Holder Name:</strong> {profile.accName || "N/A"}</p>
                  <p><strong>Account Number:</strong> {profile.accNumber || "N/A"}</p>
                  <p><strong>IFSC Code:</strong> {profile.ifscCode || "N/A"}</p>
                  <p><strong>Bank Branch:</strong> {profile.bankBranch || "N/A"}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        {...props}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
      />
    </div>
  );
}
