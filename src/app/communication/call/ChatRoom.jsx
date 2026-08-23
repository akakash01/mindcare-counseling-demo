'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ChatRoom() {
    const containerRef = useRef(null);
    const [user, setUser] = useState(null)
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [userID, setuserID] = useState("");
    const [mode, setMode] = useState("");
    const [roomID, setRoomID] = useState("");

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const roomdata = JSON.parse(localStorage.getItem("roomdata"));

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setLoading(false)
            if (roomdata) {
                setRoomID(atob(roomdata.g65drg5));
                setuserID(atob(roomdata.gdf654bcd || ""));
                setMode(atob(roomdata.kh448fgs));
            }
        }
        else {
            router.replace("/login"); // Not logged in
            return;
        }
    }, []);

    const [timeLeft, setTimeLeft] = useState(3600); // in seconds

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const userName = userID;

    const isChat = mode === 'Chat';
    const isVoice = mode === 'Voice Call';
    const isVideo = mode === 'Video Call';

    return (
        <div className="min-h-screen bg-background text-gray-800 p-4 sm:p-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 capitalize">{mode} Room</h2>

            <div
                ref={containerRef}
                className="w-full h-[500px] sm:h-[600px] bg-gray-900 border border-gray-300 rounded-2xl shadow-md overflow-hidden"
            />

            <div className="fixed bottom-4 right-4 sm:right-6 bg-black/70 backdrop-blur-sm text-white text-sm sm:text-base px-4 py-2 rounded-full shadow-md">
                ⏳ Session ends in: {Math.floor(timeLeft / 60)}:
                {String(timeLeft % 60).padStart(2, "0")}
            </div>
        </div>
    );

}
