'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'; // Add this import for navigation
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import PageLoader from "@/components/PageLoader";

export default function Dashboard() {
  const router = useRouter(); // Add router for navigation
  const [user, setUser] = useState(null);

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



  const moods = [
    {
      emoji: '😊',
      title: 'Happy',
      message:
        "Woohoo! That’s great to hear. You're in a good place mentally. Remember to check back in with us, should you ever find your happiness quotient decreasing – we can help!",
    },
    {
      emoji: '😔',
      title: 'Sad',
      message:
        'It’s okay to feel down sometimes. Take some time for self-care, and reach out if you need someone to talk to.',
    },
    {
      emoji: '😰',
      title: 'Anxious',
      message:
        'Anxiety can be overwhelming. Deep breaths. You’re not alone—we’re here to support you anytime.',
    },
    {
      emoji: '😡',
      title: 'Angry',
      message:
        'Anger is natural, but managing it positively is important. Let’s work on channeling that energy constructively.',
    },
    {
      emoji: '😞',
      title: 'Demotivated',
      message:
        'Everyone hits low energy days. Start small and be kind to yourself. You’re still making progress.',
    },
    {
      emoji: '😢',
      title: 'Worthless',
      message:
        'You matter more than you know. These feelings pass, and support is just a conversation away.',
    },
  ];

  const [selectedMood, setSelectedMood] = useState(null);
  if (!accessGranted) return <PageLoader />

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#f3e5f5] to-[#fff3e0] overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-300 opacity-30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-30 rounded-full blur-[120px]"></div>
      {/* <div className="min-h-screen bg-gradient-to-br from-[#edf4ff] to-[#f5fcff] text-gray-800"> */}
      <main className="max-w-5xl mx-auto py-12 px-4 space-y-10">

        {/* Greeting Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-10"
        >
          <h2 className="text-3xl font-heading font-bold mb-4">Hi, how are you feeling today?</h2>
          <div className="flex flex-wrap gap-6 justify-center">
            {moods.map((mood, index) => (
              <motion.button
                key={index}
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedMood(mood)}
                className={`text-4xl md:text-5xl transition-all ${selectedMood?.emoji === mood.emoji ? 'ring-4 ring-blue-400 rounded-full' : ''}`}
                aria-label={mood.title}
              >
                {mood.emoji}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {selectedMood && (
              <motion.div
                key={selectedMood.emoji}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="mt-6 mx-auto max-w-2xl bg-[#f0f4fa] rounded-xl shadow-inner p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{selectedMood.emoji}</div>
                  <h4 className="text-lg font-semibold">You're feeling {selectedMood.title}</h4>
                </div>
                <p className="mt-3 text-gray-600">{selectedMood.message}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Session Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-3 hover:shadow-blue-100 transition"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Start your first session</h3>
            <Link href="/counselors" className="text-blue-600 hover:underline">Explore Experts</Link>
          </div>
          <span className="text-sm text-green-600">Many others are in sessions right now</span>
        </motion.div>

        {/* Self-Test Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-3 hover:shadow-blue-100 transition"
        >
          <div className="text-3xl">💬</div>
          <div>
            <p className="text-xs font-semibold text-blue-500 uppercase">Self Test</p>
            <h4 className="text-lg font-bold">Anxiety Test</h4>
            <p className="text-sm mt-2 text-gray-600">
              Anxiety is a feeling of fear or worry. Feeling off lately? Take a moment to check in with yourself.
            </p>
          </div>
          <div className="text-right">
            <Link href="/dashboard/quiz" className="text-blue-600 font-medium hover:underline">Take the Quiz</Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
