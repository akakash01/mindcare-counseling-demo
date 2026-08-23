"use client";

import React, { Suspense } from "react";
import PageLoader from "@/components/PageLoader";
import CounselorPage from "./CounselorPage";

export default function Page() {
    return (
        <Suspense fallback={<PageLoader />}>
            <CounselorPage />
        </Suspense>
    );
}
