export const gradePoints = {
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  D: 1.0,
  F: 0.0,
};

export function calculateSemesterGPA(courses, semester) {
  const semesterCourses = courses.filter(
    (course) => course.semester === semester
  );

  let totalPoints = 0;
  let totalCredits = 0;

  semesterCourses.forEach((course) => {
    totalPoints += gradePoints[course.grade] * course.credit;
    totalCredits += course.credit;
  });

  if (totalCredits === 0) return "0.00";

  return (totalPoints / totalCredits).toFixed(2);
}

export function calculateCGPA(courses) {
  let totalPoints = 0;
  let totalCredits = 0;

  courses.forEach((course) => {
    totalPoints += gradePoints[course.grade] * course.credit;
    totalCredits += course.credit;
  });

  if (totalCredits === 0) return "0.00";

  return (totalPoints / totalCredits).toFixed(2);
}