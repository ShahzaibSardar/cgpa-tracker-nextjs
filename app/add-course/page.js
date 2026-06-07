"use client";

import { useState } from "react";
import Link from "next/link";

export default function AddCourse() {
  const [course, setCourse] = useState({
    name: "",
    credit: "",
    grade: "A",
    semester: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];

    const newCourse = {
      id: Date.now(),
      name: course.name,
      credit: Number(course.credit),
      grade: course.grade,
      semester: course.semester,
    };

    localStorage.setItem(
      "courses",
      JSON.stringify([...savedCourses, newCourse])
    );

    alert("Course added successfully!");

    setCourse({
      name: "",
      credit: "",
      grade: "A",
      semester: "",
    });
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-5">Add Course</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Course Name"
            value={course.name}
            onChange={(e) =>
              setCourse({ ...course, name: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            placeholder="Credit Hours"
            value={course.credit}
            onChange={(e) =>
              setCourse({ ...course, credit: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Semester e.g. Semester 1"
            value={course.semester}
            onChange={(e) =>
              setCourse({ ...course, semester: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <select
            value={course.grade}
            onChange={(e) =>
              setCourse({ ...course, grade: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          >
            <option>A</option>
            <option>A-</option>
            <option>B+</option>
            <option>B</option>
            <option>B-</option>
            <option>C+</option>
            <option>C</option>
            <option>D</option>
            <option>F</option>
          </select>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
            Save Course
          </button>
        </form>

        <Link href="/" className="block mt-4 text-blue-600">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}