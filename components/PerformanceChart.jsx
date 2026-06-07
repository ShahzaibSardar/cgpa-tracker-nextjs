"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { calculateSemesterGPA } from "@/utils/calculateGPA";

export default function PerformanceChart({ courses }) {
  const semesters = [...new Set(courses.map((course) => course.semester))];

  const data = semesters.map((semester) => ({
    semester,
    gpa: Number(calculateSemesterGPA(courses, semester)),
  }));

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Performance Chart</h2>

      {data.length === 0 ? (
        <p className="text-gray-500">No data available for chart.</p>
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" />
              <YAxis domain={[0, 4]} />
              <Tooltip />
              <Line type="monotone" dataKey="gpa" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}