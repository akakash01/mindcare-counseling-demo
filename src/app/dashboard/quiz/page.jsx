'use client';
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function MentalHealthScreen() {
    const testName = "Anxiety Test";
    const options = [
        "Not at all",
        "Several days",
        "More than half the days",
        "Nearly every day"
    ];


    const questions = [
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

    const [answers, setAnswers] = useState({});
    const [savedAt, setSavedAt] = useState(null);
    const [showEmergency, setShowEmergency] = useState(false);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(testName);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed?.answers) setAnswers(parsed.answers);
                if (parsed?.savedAt) setSavedAt(parsed.savedAt);
            }
        } catch (e) {
            console.warn("Could not load data", e);
        }
    }, []);

    function handleAnswerChange(qid, label) {
        setAnswers((prev) => ({
            ...prev,
            [qid]: label,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const payload = {
            testName,
            savedAt: new Date().toISOString(),
            answers,
        };
        try {
            localStorage.setItem(testName, JSON.stringify(payload));
            setSavedAt(payload.savedAt);
            toast.success("Thanks for Submiting Quiz.");
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 flex items-start justify-center">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
                <h1 className="text-2xl font-semibold mb-4">Mental Health Quick Screen</h1>
                <form onSubmit={handleSubmit}>
                    <ol className="space-y-6">
                        {questions.map((q, idx) => (
                            <li key={q.id} className="p-4 rounded-lg border">
                                <div className="font-medium">{idx + 1}. {q.text}</div>
                                <div className="mt-3 flex flex-col gap-2">
                                    {options.map((label, idx) => (
                                        <label key={idx} className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name={q.id}
                                                onChange={() => handleAnswerChange(q.id, label)}
                                                checked={answers[q.id] === label}
                                            />
                                            {label}
                                        </label>
                                    ))}

                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-6 flex items-center justify-between">
                        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Save & Finish</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
