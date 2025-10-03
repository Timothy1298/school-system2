import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { dummyUsers, dummyAssignments, dummyGrades } from "../../lib/dummyDb";
import { dummyAnnouncements } from "../../lib/announcementsDb";
import { useAuth } from "../../context/AuthContext";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner } from "../../components/ui/Loader";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loadingTab, setLoadingTab] = useState<string | null>(null);

  // Find current student info
  const student = useMemo(() => dummyUsers.find((u: any) => u.email === user?.email), [user]);

  // GPA calculation (simple average for demo)
  const gpa = useMemo(() => {
    const gradeMap: Record<string, number> = { "A+": 4.0, "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "C-": 1.7, "D": 1.0, "F": 0 };
    const grades = dummyGrades.map((g: any) => gradeMap[g.grade] ?? 0);
    return grades.length ? (grades.reduce((a: number, b: number) => a + b, 0) / grades.length).toFixed(2) : "N/A";
  }, []);

  // Attendance (dummy for now)
  const attendance = { present: 42, total: 50 };
  const attendanceRate = ((attendance.present / attendance.total) * 100).toFixed(1);

  // Assignments summary
  const upcomingAssignments = dummyAssignments.filter(a => new Date(a.due) > new Date());

  // Announcements for student
  const announcements = dummyAnnouncements.filter(a => a.targets.includes("all") || a.targets.includes("students"));
  // Notifications (dummy)
  const notifications = [
    { id: 1, text: "New assignment posted: Algebra Homework" },
    { id: 2, text: "Grade released for Math 101" },
    { id: 3, text: "School event: Science Fair next week" },
    { id: 4, text: "Attendance alert: 8 absences this term" },
    { id: 5, text: "New course material: WWII Lecture Slides" },
  ];

  // Tab navigation logic
  function handleTab(tab: string, route: string) {
    setLoadingTab(tab);
    setTimeout(() => {
      setLoadingTab(null);
      navigate(route);
    }, 3000);
  }

  return (
    <DashboardLayout role="student">
      {/* Hero Section */}
      <div className="flex items-center gap-8 mb-10 p-8 bg-gray-800 rounded-2xl shadow-xl border border-gray-700">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student?.name ?? "Student")}&background=1f2937&color=fff&size=80`}
          alt="Profile"
          className="w-24 h-24 rounded-full border-4 border-indigo-500 shadow-lg"
        />
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Welcome, {student?.name ?? "Student"}!
          </h1>
          <div className="text-lg text-gray-400 mt-1">{student?.email}</div>
        </div>
      </div>

      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
  <Card title="GPA" className="hover:bg-gray-700 transition w-full max-w-full overflow-x-auto">
          <div className="text-3xl font-bold text-indigo-500">{gpa}</div>
          <div className="text-gray-400 text-sm mt-1">Current GPA</div>
        </Card>
  <Card title="Attendance" className="hover:bg-gray-700 transition w-full max-w-full overflow-x-auto">
          <div className="text-3xl font-bold text-green-500">{attendanceRate}%</div>
          <div className="text-gray-400 text-sm mt-1">
            {attendance.present} / {attendance.total} days present
          </div>
          {Number(attendanceRate) < 80 && (
            <div className="text-xs text-red-400 mt-2">Low attendance alert!</div>
          )}
        </Card>
  <Card title="Assignments" className="hover:bg-gray-700 transition w-full max-w-full overflow-x-auto">
          <div className="text-3xl font-bold text-yellow-400">{upcomingAssignments.length}</div>
          <div className="text-gray-400 text-sm mt-1">Upcoming assignments</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-300">
            {upcomingAssignments.slice(0, 3).map((a) => (
              <li key={a.id}>
                <span className="font-semibold">{a.title}</span>{" "}
                <span className="text-gray-400">({a.due})</span>
              </li>
            ))}
          </ul>
        </Card>
  <Card title="Notifications" className="hover:bg-gray-700 transition w-full max-w-full overflow-x-auto">
          <div className="text-3xl font-bold text-pink-500">{notifications.length}</div>
          <div className="text-gray-400 text-sm mt-1">Recent notifications</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-300">
            {notifications.slice(0, 3).map((n) => (
              <li key={n.id}>{n.text}</li>
            ))}
          </ul>
          <Button variant="secondary" className="mt-4 w-full">
            View All
          </Button>
        </Card>
      </div>

      {/* Quick Links Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <Button
          variant="secondary"
          className="py-6 text-base font-bold"
          onClick={() => handleTab("courses", "/student/courses")}
          disabled={!!loadingTab}
        >
          {loadingTab === "courses" ? <Spinner /> : "My Courses"}
        </Button>
        <Button
          variant="secondary"
          className="py-6 text-base font-bold"
          onClick={() => handleTab("assignments", "/student/assignments")}
          disabled={!!loadingTab}
        >
          {loadingTab === "assignments" ? <Spinner /> : "Assignments"}
        </Button>
        <Button
          variant="secondary"
          className="py-6 text-base font-bold"
          onClick={() => handleTab("grades", "/student/grades")}
          disabled={!!loadingTab}
        >
          {loadingTab === "grades" ? <Spinner /> : "Grades"}
        </Button>
        <Button
          variant="secondary"
          className="py-6 text-base font-bold"
          onClick={() => handleTab("profile", "/student/profile")}
          disabled={!!loadingTab}
        >
          {loadingTab === "profile" ? <Spinner /> : "Profile"}
        </Button>
      </div>

      {/* Announcements */}
      <div className="mb-10">
        <Card title="School Announcements" className="w-full max-w-full overflow-x-auto">
          <ul className="space-y-3 text-gray-300">
            {announcements.length === 0 && <li>No announcements.</li>}
            {announcements.map(a => (
              <li key={a.id}>
                <span className="font-semibold">{a.message}</span>
                <span className="ml-2 text-xs text-gray-400">({new Date(a.createdAt).toLocaleDateString()})</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}