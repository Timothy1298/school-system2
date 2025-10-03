// Unit type for strong typing
export interface Unit {
  id: number;
  name: string;
  teacher: string; // should be teacher email for matching
  year: number;
  semester: number;
  gpaRequired: number;
  students: string[];
}

// Dummy units for each year and semester
// Teachers use their email from dummyDb for matching
export const dummyUnits: Unit[] = [
  // Year 1, Semester 1
  { id: 1, name: "Introduction to Programming", year: 1, semester: 1, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 0 },
  { id: 2, name: "Mathematics I", year: 1, semester: 1, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 0 },
  { id: 3, name: "Communication Skills", year: 1, semester: 1, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 0 },
  // Year 1, Semester 2
  { id: 4, name: "Web Development Basics", year: 1, semester: 2, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 0 },
  { id: 5, name: "Mathematics II", year: 1, semester: 2, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 0 },
  { id: 6, name: "Physics Fundamentals", year: 1, semester: 2, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 0 },
  // Year 2, Semester 1
  { id: 7, name: "Data Structures", year: 2, semester: 1, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  { id: 8, name: "Discrete Math", year: 2, semester: 1, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  { id: 9, name: "Technical Writing", year: 2, semester: 1, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  // Year 2, Semester 2
  { id: 10, name: "Database Systems", year: 2, semester: 2, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  { id: 11, name: "Linear Algebra", year: 2, semester: 2, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  { id: 12, name: "Electronics", year: 2, semester: 2, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 2.0 },
  // Year 3, Semester 1
  { id: 13, name: "Algorithms", year: 3, semester: 1, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  { id: 14, name: "Operating Systems", year: 3, semester: 1, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  { id: 15, name: "Research Methods", year: 3, semester: 1, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  // Year 3, Semester 2
  { id: 16, name: "Networks", year: 3, semester: 2, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  { id: 17, name: "Software Engineering", year: 3, semester: 2, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  { id: 18, name: "Statistics", year: 3, semester: 2, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 2.5 },
  // Year 4, Semester 1
  { id: 19, name: "Mobile App Development", year: 4, semester: 1, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 3.0 },
  { id: 20, name: "Cloud Computing", year: 4, semester: 1, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 3.0 },
  { id: 21, name: "Project Management", year: 4, semester: 1, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 3.0 },
  // Year 4, Semester 2
  { id: 22, name: "AI & Machine Learning", year: 4, semester: 2, teacher: "jane@teacher.com", students: [] as string[], gpaRequired: 3.0 },
  { id: 23, name: "Cybersecurity", year: 4, semester: 2, teacher: "david@teacher.com", students: [] as string[], gpaRequired: 3.0 },
  { id: 24, name: "Capstone Project", year: 4, semester: 2, teacher: "alice@teacher.com", students: [] as string[], gpaRequired: 3.0 },
];
