"use client"
import React, { Suspense } from "react";
// import ChatRoom from "./ChatRoom";
import PageLoader from "@/components/PageLoader";
import dynamic from 'next/dynamic';

const ChatRoom = dynamic(() => import('./ChatRoom'), { ssr: false });

export default function Page() {
    return (
        <Suspense fallback={<PageLoader />}>
            <ChatRoom />
        </Suspense>
    );
}
