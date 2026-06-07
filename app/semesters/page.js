"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { calculateSemesterGPA } from "@/utils/calculateGPA";

export default function Semesters() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(savedCourses);
  }, []);

  const deleteCourse = (id) => {
    const updatedCourses = courses.filter((course) => course.id !== id);
    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses));
  };

  const semesters = [...new Set(courses.map((course) => course.semester))];

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-5">Semester Records</h1>

        {semesters.length === 0 ? (
          <p className="text-gray-500">No semester data available.</p>
        ) : (
          semesters.map((semester) => (
            <div
              key={semester}
              className="bg-white p-5 rounded-xl shadow mb-5"
            >
              <h2 className="text-xl font-bold mb-3">
                {semester} - GPA: {calculateSemesterGPA(courses, semester)}
              </h2>

              <table className="w-full border">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-2 border">Course</th>
                    <th className="p-2 border">Credit</th>
                    <th className="p-2 border">Grade</th>
                    <th className="p-2 border">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {courses
                    .filter((course) => course.semester === semester)
                    .map((course) => (
                      <tr key={course.id}>
                        <td className="p-2 border">{course.name}</td>
                        <td className="p-2 border text-center">
                          {course.credit}
                        </td>
                        <td className="p-2 border text-center">
                          {course.grade}
                        </td>
                        <td className="p-2 border text-center">
                          <button
                            onClick={() => deleteCourse(course.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ))
        )}

        <Link href="/" className="text-blue-600">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}