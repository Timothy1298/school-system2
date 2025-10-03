// Data export job type and dummy data for async export
export type DataExportJob = {
  id: number;
  userEmail: string;
  module: string;
  format: "csv" | "json";
  status: "pending" | "processing" | "completed" | "failed";
  createdAt: string;
  completedAt?: string;
  fileUrl?: string;
};

export const dummyExportJobs: DataExportJob[] = [
  {
    id: 1,
    userEmail: "admin1@school.com",
    module: "Grades",
    format: "csv",
    status: "completed",
    createdAt: "2025-09-25T08:00:00Z",
    completedAt: "2025-09-25T08:01:00Z",
    fileUrl: "/exports/grades-2025-09-25.csv",
  },
  {
    id: 2,
    userEmail: "admin2@school.com",
    module: "Attendance",
    format: "json",
    status: "processing",
    createdAt: "2025-09-26T09:00:00Z",
  },
];
