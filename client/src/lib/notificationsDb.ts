// Notification type and dummy data for announcement triggers
export type Notification = {
  id: number;
  userEmail: string;
  type: "announcement" | "export" | "grade";
  message: string;
  read: boolean;
  createdAt: string;
};

export const dummyNotifications: Notification[] = [
  {
    id: 1,
    userEmail: "john@student.com",
    type: "announcement",
    message: "New urgent announcement: Science Fair next week!",
    read: false,
    createdAt: "2025-09-26T10:00:00Z",
  },
  {
    id: 2,
    userEmail: "admin1@school.com",
    type: "export",
    message: "Your data export is ready for download.",
    read: false,
    createdAt: "2025-09-26T10:05:00Z",
  },
];
