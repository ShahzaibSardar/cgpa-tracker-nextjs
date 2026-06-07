"use client";

import { useState } from "react";
import Link from "next/link";

export default function Prediction() {
  const [currentCGPA, setCurrentCGPA] = useState("");
  const [completedCredits, setCompletedCredits] = useState("");
  const [targetCGPA, setTargetCGPA] = useState("");
  const [nextCredits, setNextCredits] = useState("");
  const [result, setResult] = useState(null);

  const predict = (e) => {
    e.preventDefault();

    const requiredGPA =
      (Number(targetCGPA) *
        (Number(completedCredits) + Number(nextCredits)) -
        Number(currentCGPA) * Number(completedCredits)) /
      Number(nextCredits);

    setResult(requiredGPA.toFixed(2));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-5">Grade Prediction</h1>

        <form onSubmit={predict} className="space-y-4">
          <input
            type="number"
            step="0.01"
            placeholder="Current CGPA"
            className="w-full border p-3 rounded-lg"
            value={currentCGPA}
            onChange={(e) => setCurrentCGPA(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Completed Credit Hours"
            className="w-full border p-3 rounded-lg"
            value={completedCredits}
            onChange={(e) => setCompletedCredits(e.target.value)}
            required
          />

          <input
            type="number"
            step="0.01"
            placeholder="Target CGPA"
            className="w-full border p-3 rounded-lg"
            value={targetCGPA}
            onChange={(e) => setTargetCGPA(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Next Semester Credit Hours"
            className="w-full border p-3 rounded-lg"
            value={nextCredits}
            onChange={(e) => setNextCredits(e.target.value)}
            required
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg">
            Predict Required GPA
          </button>
        </form>

        {result && (
          <div className="mt-5 bg-purple-100 p-4 rounded-lg">
            Required GPA in next semester:{" "}
            <span className="font-bold">{result}</span>
          </div>
        )}

        <Link href="/" className="block mt-4 text-blue-600">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}