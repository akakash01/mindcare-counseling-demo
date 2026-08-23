"use client";
import { use, useEffect, useState } from "react";
import { useSearchParams } from 'next/navigation';
import PageLoader from "@/components/PageLoader";

export default function QuizResult() {
    const params = useSearchParams();
    const appointmentId = atob(params.get('h4fdg6h45'));
    const [user, setUser] = useState(null);

    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setLoading(false)
            // if (user?.role === 'counslor') {
            // }
            // else {
            //     router.push("/")
            //     toast.error("Not Allowed")
            // }
        }
        else {
            router.push("/")
        }
    }, []);



    const QUESTIONS = [
        { id: "q1", text: "Little interest or pleasure in doing things?" },
        { id: "q2", text: "Feeling down, depressed, or hopeless?" },
        { id: "q3", text: "Trouble falling asleep, staying asleep, or sleeping too much?" },
        { id: "q4", text: "Feeling tired or having little energy?" },
        { id: "q5", text: "Poor appetite or overeating?" },
        { id: "q6", text: "Feeling bad about yourself — feeling like a failure or letting yourself/your family down?" },
        { id: "q7", text: "Trouble concentrating on things (reading, working, studying)?" },
        { id: "q8", text: "Noticeable changes in activity — moving or speaking more slowly OR more fidgety/restless?" },
        { id: "q9", text: "Thoughts that you would be better off dead or of hurting yourself?" },
        { id: "q10", text: "Feeling nervous, anxious, or on edge?" },
        { id: "q11", text: "Unable to stop or control worrying?" },
        { id: "q12", text: "Trouble relaxing or feeling so restless it’s hard to sit still?" },
        { id: "q13", text: "Problems interfering with work, study, or social life (last 2 weeks)" },
        { id: "q14", text: "Frequency of using alcohol or drugs to cope (last month)" },
        { id: "q15", text: "Having someone for emotional support" }
    ];


    if (loading) {
        return (
            <PageLoader />
        );
    }

    if (!answers) {
        return (
            <div className="min-h-screen flex items-center justify-center text-lg font-medium text-gray-500">
                No quiz result found for this appointment.
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6 bg-backround">
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">Quiz Results</h1>

                <div className="space-y-4">
                    {QUESTIONS.map((q, index) => (
                        <div key={q.id} className="p-4 border rounded-lg hover:shadow-md transition">
                            <p className="font-semibold text-gray-800">
                                {index + 1}. {q.text}
                            </p>
                            <p className="mt-1 text-gray-600">
                                {answers[q.id] !== undefined && answers[q.id] !== ""
                                    ? answers[q.id]
                                    : <span className="italic text-red-500">Not answered</span>}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
