import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import { useState } from "react";
import { dummyGrades, dummyAssignments, dummyCourses } from "../../lib/dummyDb";
import { useAuth } from "../../context/AuthContext";

// Dummy feedback for demo
const dummyFeedback = [
  { course: "Math 101", comment: "Great improvement!", teacher: "Jane Smith" },
  { course: "History 201", comment: "Needs more participation.", teacher: "David Brown" },
];

export default function StudentProgress() {
  const { user } = useAuth();
  // In real app, filter by user
  const [grades] = useState(dummyGrades);
  const [assignments] = useState(dummyAssignments);
  const [feedback] = useState(dummyFeedback);
  const [filter, setFilter] = useState({ course: "", type: "", semester: "" });

  // GPA calculation (simple A=4, B+=3.3, etc)
  function calcGPA() {
    const map: Record<string, number> = { "A": 4, "A-": 3.7, "B+": 3.3, "B": 3, "B-": 2.7, "C+": 2.3, "C": 2, "C-": 1.7, "D": 1, "F": 0 };
    const points = grades.map(g => map[g.grade] ?? 0);
    if (!points.length) return "N/A";
    return (points.reduce((a, b) => a + b, 0) / points.length).toFixed(2);
  }

  // Filtering (demo: only by course)
  const filteredGrades = filter.course ? grades.filter(g => g.course === filter.course) : grades;
  const filteredAssignments = filter.course ? assignments.filter(a => a.course === filter.course) : assignments;
  const filteredFeedback = filter.course ? feedback.filter(f => f.course === filter.course) : feedback;

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">📈 My Progress</h1>
      <div className="mb-4 flex gap-4">
        <label className="block">
          <span className="text-sm font-semibold">Filter by Course:</span>
          <select value={filter.course} onChange={e => setFilter(f => ({ ...f, course: e.target.value }))} className="ml-2 rounded px-2 py-1">
            <option value="">All</option>
            {dummyCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h2 className="font-bold mb-2">Grades</h2>
          <Table columns={[{ key: "course", label: "Course" }, { key: "grade", label: "Grade" }]} data={filteredGrades} />
        </div>
        <div>
          <h2 className="font-bold mb-2">Assignments</h2>
          <Table columns={[{ key: "title", label: "Title" }, { key: "course", label: "Course" }, { key: "due", label: "Due Date" }]} data={filteredAssignments} />
        </div>
      </div>
      <div className="mb-8">
        <h2 className="font-bold mb-2">Teacher Feedback</h2>
        <Table columns={[{ key: "course", label: "Course" }, { key: "teacher", label: "Teacher" }, { key: "comment", label: "Feedback" }]} data={filteredFeedback} />
      </div>
      <div className="mb-8">
        <h2 className="font-bold mb-2">GPA</h2>
        <div className="text-2xl font-mono">{calcGPA()}</div>
      </div>
    </DashboardLayout>
  );
}
