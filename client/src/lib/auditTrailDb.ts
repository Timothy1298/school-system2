// AuditTrail type and dummy data for grade changes
export type AuditTrail = {
  id: number;
  userId: number;
  userEmail: string;
  student: string;
  course: string;
  category: string;
  originalValue: number;
  newValue: number;
  reason?: string;
  timestamp: string;
};

export const dummyAuditTrail: AuditTrail[] = [
  {
    id: 1,
    userId: 2,
    userEmail: "jane@teacher.com",
    student: "John Doe",
    course: "Math 101",
    category: "Exam",
    originalValue: 85,
    newValue: 90,
    reason: "Regrade after review",
    timestamp: "2025-09-20T14:00:00Z",
  },
  {
    id: 2,
    userId: 2,
    userEmail: "jane@teacher.com",
    student: "Mike Johnson",
    course: "Math 101",
    category: "Quiz",
    originalValue: 70,
    newValue: 75,
    reason: "Correction of entry error",
    timestamp: "2025-09-21T10:30:00Z",
  },
];
