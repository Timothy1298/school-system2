// Announcement type and dummy data for school-wide announcements
export type Announcement = {
  id: number;
  message: string;
  createdAt: string;
  createdBy: string;
  targets: ("all" | "students" | "teachers" | "parents" | "custom")[];
};

export const dummyAnnouncements: Announcement[] = [
  {
    id: 1,
    message: "Science Fair next week! All students and parents are invited.",
    createdAt: "2025-09-25T10:00:00Z",
    createdBy: "Admin One",
    targets: ["all"],
  },
  {
    id: 2,
    message: "Parent-teacher meetings on Friday. Please check your schedule.",
    createdAt: "2025-09-24T15:30:00Z",
    createdBy: "Admin Two",
    targets: ["parents", "teachers"],
  },
  {
    id: 3,
    message: "New library books available for checkout!",
    createdAt: "2025-09-23T09:00:00Z",
    createdBy: "Admin One",
    targets: ["students", "teachers"],
  },
];
