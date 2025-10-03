// Message type and dummy data for secure messaging
export type Message = {
  id: number;
  from: string; // user email
  to: string;   // user email
  text: string;
  timestamp: string;
  attachments?: { name: string; url: string }[];
  read?: boolean;
};

export const dummyMessages: Message[] = [
  {
    id: 1,
    from: "john@student.com",
    to: "jane@teacher.com",
    text: "Can you explain algebra again?",
    timestamp: "2025-09-25T09:00:00Z",
  },
  {
    id: 2,
    from: "jane@teacher.com",
    to: "john@student.com",
    text: "Sure! Let's schedule a time after class.",
    timestamp: "2025-09-25T09:05:00Z",
  },
  {
    id: 3,
    from: "admin1@school.com",
    to: "jane@teacher.com",
    text: "Please submit grades by Friday.",
    timestamp: "2025-09-24T15:00:00Z",
  },
  {
    id: 4,
    from: "jane@teacher.com",
    to: "admin1@school.com",
    text: "Will do!",
    timestamp: "2025-09-24T15:10:00Z",
  },
  {
    id: 5,
    from: "jane@teacher.com",
    to: "parent1@parent.com",
    text: "Your child is doing great in Math!",
    timestamp: "2025-09-23T10:00:00Z",
  },
  {
    id: 6,
    from: "parent1@parent.com",
    to: "jane@teacher.com",
    text: "Thank you for the update!",
    timestamp: "2025-09-23T10:05:00Z",
  },
];
