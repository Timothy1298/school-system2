export const navLinks: Record<
  string,
  { name: string; path: string; icon?: string }[]
> = {
  admin: [
    { name: "Dashboard", path: "/admin/dashboard", icon: "LayoutDashboard" },
    { name: "Users", path: "/admin/users", icon: "Users" },
    { name: "Courses", path: "/admin/courses", icon: "BookOpen" },
    { name: "Reports", path: "/admin/reports", icon: "BarChart2" },
    { name: "Announcements", path: "/admin/announcements", icon: "Megaphone" },
    { name: "Profile", path: "/admin/profile", icon: "Users" },
  ],
  teacher: [
    { name: "Dashboard", path: "/teacher/dashboard", icon: "LayoutDashboard" },
    { name: "Classes", path: "/teacher/classes", icon: "BookOpen" },
    { name: "Assignments", path: "/teacher/assignments", icon: "FileText" },
    { name: "Reports", path: "/teacher/reports", icon: "BarChart2" },
    { name: "Performance Dashboard", path: "/teacher/performance-dashboard", icon: "BarChart" },
  ],
  student: [
    { name: "Dashboard", path: "/student/dashboard", icon: "LayoutDashboard" },
    { name: "Courses", path: "/student/courses", icon: "BookOpen" },
    { name: "Fee Payment", path: "/student/fees", icon: "CreditCard" },
    { name: "Assignments", path: "/student/assignments", icon: "FileText" },
    { name: "Grades", path: "/student/grades", icon: "GraduationCap" },
    { name: "Profile", path: "/student/profile", icon: "Users" },
  ],

  parent: [
    { name: "Dashboard", path: "/parent/dashboard", icon: "LayoutDashboard" },
    { name: "Teachers", path: "/parent/teachers", icon: "Users" },
    { name: "Transportation", path: "/parent/transportation", icon: "Bus" },
    { name: "Subjects", path: "/parent/subjects", icon: "BookOpen" },
    { name: "Events", path: "/parent/events", icon: "Calendar" },
    { name: "Marks & Attendance", path: "/parent/marks", icon: "BarChart2" },
    { name: "Class Routine", path: "/parent/routine", icon: "Clock" },
    { name: "Messages", path: "/parent/messages", icon: "Mail" },
    { name: "Feedback", path: "/parent/feedback", icon: "MessageCircle" },
  ],
};
