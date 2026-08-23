"use client";

import React, { Suspense } from "react";
import PageLoader from "@/components/PageLoader";
import QuizResult from "./QuizResult";

export default function Page() {
    return (
        <Suspense fallback={<PageLoader />}>
            <QuizResult />
        </Suspense>
    );
}
