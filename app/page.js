"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PerformanceChart from "@/components/PerformanceChart";
import { calculateSemesterGPA, calculateCGPA } from "@/utils/calculateGPA";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(savedCourses);
  }, []);

  const cgpa = calculateCGPA(courses);
  const semesters = [...new Set(courses.map((course) => course.semester))];

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">
          CGPA Calculator & Academic Tracker
        </h1>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-gray-500">Total Courses</h2>
            <p className="text-3xl font-bold">{courses.length}</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-gray-500">Semesters</h2>
            <p className="text-3xl font-bold">{semesters.length}</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-gray-500">Current CGPA</h2>
            <p className="text-3xl font-bold text-blue-600">{cgpa}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <Link
            href="/add-course"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Add Course
          </Link>

          <Link
            href="/semesters"
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            View Semesters
          </Link>

          <Link
            href="/prediction"
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            Grade Prediction
          </Link>
        </div>

        <PerformanceChart courses={courses} />

        <div className="bg-white p-5 rounded-xl shadow mt-6">
          <h2 className="text-xl font-bold mb-4">Semester GPA Records</h2>

          {semesters.length === 0 ? (
            <p className="text-gray-500">No records found.</p>
          ) : (
            semesters.map((semester) => (
              <div
                key={semester}
                className="border-b py-2 flex justify-between"
              >
                <span>{semester}</span>
                <span className="font-bold">
                  GPA: {calculateSemesterGPA(courses, semester)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}