// Transcript type and dummy data for PDF generation
export type Transcript = {
  id: number;
  student: string;
  email: string;
  courses: { name: string; grade: string }[];
  gpa: string;
  issuedAt: string;
};

export const dummyTranscripts: Transcript[] = [
  {
    id: 1,
    student: "John Doe",
    email: "john@student.com",
    courses: [
      { name: "Math 101", grade: "A" },
      { name: "History 201", grade: "B+" },
      { name: "Physics 301", grade: "A-" },
    ],
    gpa: "3.87",
    issuedAt: "2025-09-26T10:00:00Z",
  },
];
