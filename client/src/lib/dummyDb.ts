export const dummyUsers = [
  { id: 1, name: "John Doe", role: "student", email: "john@student.com", password: "student123" },
  { id: 2, name: "Jane Smith", role: "teacher", email: "jane@teacher.com", password: "teacher123" },
  { id: 3, name: "Mike Johnson", role: "student", email: "mike@student.com", password: "student123" },
  { id: 4, name: "Alice Green", role: "teacher", email: "alice@teacher.com", password: "teacher123" },
  { id: 5, name: "David Brown", role: "teacher", email: "david@teacher.com", password: "teacher123" },
  { id: 6, name: "Admin One", role: "admin", email: "admin1@school.com", password: "admin123" },
  { id: 7, name: "Admin Two", role: "admin", email: "admin2@school.com", password: "admin123" },
  { id: 8, name: "Student Two", role: "student", email: "student2@student.com", password: "student123" },
  { id: 9, name: "Student Three", role: "student", email: "student3@student.com", password: "student123" },
  { id: 10, name: "Parent One", role: "parent", email: "parent1@parent.com", password: "parent123" },
  { id: 11, name: "Parent Two", role: "parent", email: "parent2@parent.com", password: "parent123" },
];

export const dummyCourses = [
  { id: 1, name: "Math 101", teacher: "Jane Smith", enrolled: 30 },
  { id: 2, name: "History 201", teacher: "David Brown", enrolled: 25 },
  { id: 3, name: "Physics 301", teacher: "Alice Green", enrolled: 40 },
];

export const dummyAssignments = [
  { id: 1, title: "Algebra Homework", course: "Math 101", due: "2025-09-30" },
  { id: 2, title: "WWII Essay", course: "History 201", due: "2025-10-05" },
];

export const dummyGrades = [
  { course: "Math 101", grade: "A" },
  { course: "History 201", grade: "B+" },
  { course: "Physics 301", grade: "A-" },
];
