'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase } from "lucide-react";
import { motion } from 'framer-motion';
import './globals.css';
import { toast } from 'react-toastify';
import Link from 'next/link';
import PageLoader from '@/components/PageLoader';


const EntryPage = () => {
  const [user, setUser] = useState(null);
  // const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  const handleGetStarted = () => {
    setLoading(true);
    const userRole = user?.role;
    if (user) {
      switch (userRole) {
        case 'admin':
          router.push('/admin/admin-panel');
          break;
        case 'counslor':
          router.push('/counselor-dashboard');
          break;
        case 'user':
          router.push('/dashboard');
          break;
        default:
          toast.error('Something went wrong!');
          break;
      }
    } else {
      router.push('/login');
    }
  };


  if (loading) return <PageLoader />
  return (

    <div className="relative min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] overflow-hidden">
      {/* Background Glow Circles */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-300 opacity-30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-30 rounded-full blur-[120px]"></div>

      {/* HERO SECTION */}
      <section className="relative px-6 md:px-16 py-24 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="font-quicksend text-4xl md:text-6xl font-bold text-gray-800 font-heading mb-6 leading-tight">
            Get Help Worth{" "}
            <span className="text-purple-700">Real People</span>, Not Just
            Professional
          </div>

          <p className="text-lg text-gray-600 mb-10">
            TrueTalk is your personal mental wellness partner - offering
            affordable one-on-one counseling and a safe, student-powered space
            to talk things out. No judgment. No labels. Just relief.
          </p>


          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGetStarted}
            className="bg-white/80 backdrop-blur-lg text-purple-700 font-semibold px-8 py-4 rounded-xl shadow-lg border border-purple-200 hover:bg-white/90 transition"
          >
            Get Help Now
          </motion.button>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="relative px-6 md:px-16 py-16 bg-white/70 backdrop-blur-lg rounded-t-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: "💬",
              title: "Professional Support",
              description:
                "Connect with licensed therapists and certified counselors",
            },
            {
              icon: "🛡️",
              title: "Safe Space",
              description:
                "100% confidential and judgment-free environment to express yourself",
            },
            {
              icon: "🕒",
              title: "Flexible Scheduling",
              description: "Book sessions at times that work best for you",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-purple-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* JOIN AS COUNSELOR */}
      {user?.role === 'user' ? (
        // <section className="relative z-10 px-6 md:px-16 py-16 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-center">
        //   <h2 className="text-2xl md:text-3xl font-bold mb-6">
        //     Want to Help Others? Join as a Counselor
        //   </h2>
        //   <Link href="/apply-counselor">
        //     <motion.button
        //       whileHover={{ scale: 1.05 }}
        //       whileTap={{ scale: 0.95 }}
        //       className="bg-white text-purple-700 font-semibold px-8 py-3 rounded-xl shadow-md hover:bg-gray-100 transition"
        //     >
        //       Apply to Join
        //     </motion.button>
        //   </Link>
        // </section>
        <div>
          {/* <h1 className="text-3xl font-bold mb-4">Counselor Application Page</h1>
          <p className="mb-40">
            Scroll down to see that the button always stays in place...
          </p>
          <div className="h-[1500px] bg-gray-100">Content goes here</div> */}

          {/* Fixed CTA Button */}
          <Link href="/apply-counselor">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="fixed bottom-6 right-6 flex flex-col items-center gap-2"
            >
              {/* Circle button */}
              <div className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
              {/* Text below circle */}
              <span className="text-sm font-semibold text-blue-700">
                Apply for Counselor
              </span>
            </motion.div>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export default EntryPage;