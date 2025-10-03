import { useMemo } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import { dummyUsers, dummyGrades, dummyCourses } from "../../lib/dummyDb";

type Grade = { id: number; studentId: number; course: string; grade: string };
type Student = { id: number; name: string; email: string; role: string };
type Assignment = { id: number; title: string };

function getGradeDistribution(grades: Grade[]): Record<string, number> {
  const dist: Record<string, number> = {};
  for (const g of grades) {
    dist[g.grade] = (dist[g.grade] || 0) + 1;
  }
  return dist;
}

function getCompletionRate(assignments: Assignment[], students: Student[]): number {
  // Dummy: assume all students completed all assignments
  return 100;
}

function getAttendanceTrend(): number[] {
  // Dummy: static data
  return [90, 92, 88, 95, 93, 91, 94];
}

export default function TeacherPerformanceDashboard() {

  // For demo, map dummyGrades to include id and studentId
  const grades: Grade[] = dummyGrades.map((g: any, idx: number) => ({
    id: idx + 1,
    studentId: typeof g.studentId === 'number' ? g.studentId : 1, // fallback if not present
    course: g.course,
    grade: g.grade,
  }));
  const students: Student[] = dummyUsers.filter((u: any) => u.role === "student");
  const assignments: Assignment[] = [
    { id: 1, title: "Algebra Homework" },
    { id: 2, title: "WWII Essay" },
  ];
  const gradeDist = useMemo(() => getGradeDistribution(grades), [grades]);
  const completionRate = useMemo(() => getCompletionRate(assignments, students), [assignments, students]);
  const attendanceTrend = useMemo(() => getAttendanceTrend(), []);

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📊 Performance Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="Grade Distribution">
          <ul>
            {Object.entries(gradeDist).map(([grade, count]) => (
              <li key={grade}>{grade}: {String(count)}</li>
            ))}
          </ul>
        </Card>
        <Card title="Assignment Completion Rate">
          <div className="text-3xl font-bold text-green-500">{completionRate}%</div>
          <div className="text-gray-400 text-sm mt-1">All assignments</div>
        </Card>
        <Card title="Attendance Trend (Last 7 Days)">
          <div className="flex gap-2 items-end h-20">
            {attendanceTrend.map((val, i) => (
              <div key={i} className="bg-indigo-500 w-4" style={{ height: `${val / 2}px` }} title={`Day ${i + 1}: ${val}%`} />
            ))}
          </div>
          <div className="text-xs text-gray-400 mt-2">{attendanceTrend.map((v, i) => `Day ${i + 1}`).join(", ")}</div>
        </Card>
      </div>
      <Card title="Drill-down: Students">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-700 text-gray-100">
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Grades</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} className="border-b border-gray-700">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.email}</td>
                <td className="p-2">{grades.filter(g => g.studentId === s.id).map(g => g.course + ": " + g.grade).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </DashboardLayout>
  );
}
