import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";


type AttendanceRecord = {
  id: number;
  course: string;
  date: string;
  student: string;
  status: string;
  timestamp: string;
};

type AttendanceSummary = {
  student: string;
  present: number;
  absent: number;
  late: number;
  excused: number;
};

// Dummy attendance data for reporting (in real app, fetch from backend)
const dummyAttendance: AttendanceRecord[] = [
  { id: 1, course: "Math 101", date: "2025-09-25", student: "John Doe", status: "Present", timestamp: "2025-09-25T09:01:00" },
  { id: 2, course: "Math 101", date: "2025-09-25", student: "Mike Johnson", status: "Absent", timestamp: "2025-09-25T09:01:00" },
  { id: 3, course: "History 201", date: "2025-09-25", student: "Student Two", status: "Present", timestamp: "2025-09-25T10:01:00" },
  { id: 4, course: "Math 101", date: "2025-09-24", student: "John Doe", status: "Late", timestamp: "2025-09-24T09:01:00" },
];

function getSummary(attendance: AttendanceRecord[]): AttendanceSummary[] {
  const summary: Record<string, AttendanceSummary> = {};
  for (const rec of attendance) {
    if (!summary[rec.student]) summary[rec.student] = { student: rec.student, present: 0, absent: 0, late: 0, excused: 0 };
    if (rec.status === "Present") summary[rec.student].present++;
    if (rec.status === "Absent") summary[rec.student].absent++;
    if (rec.status === "Late") summary[rec.student].late++;
    if (rec.status === "Excused") summary[rec.student].excused++;
  }
  return Object.values(summary);
}

export default function AdminAttendance() {
  const [attendance] = useState<AttendanceRecord[]>(dummyAttendance);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState("");

  const summary: AttendanceSummary[] = getSummary(attendance);
  const detail = attendance.filter(a => a.student === selectedStudent);

  function handleExport() {
    const header = ["course", "date", "student", "status", "timestamp"];
    const rows = attendance.map(a => [a.course, a.date, a.student, a.status, a.timestamp]);
    const csv = [header, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">🗒️ Attendance Summary</h1>
      <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
      <Table
        columns={[{ key: "student", label: "Student", sortable: true }, { key: "present", label: "Present" }, { key: "absent", label: "Absent" }, { key: "late", label: "Late" }, { key: "excused", label: "Excused" }, { key: "actions", label: "Actions" }]}
        data={summary.map((s: AttendanceSummary) => ({
          ...s,
          actions: <Button variant="secondary" onClick={() => { setSelectedStudent(s.student); setShowDetail(true); }}>View</Button>
        }))}
      />
      {showDetail && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-2xl">
            <h2 className="text-xl font-bold mb-4">Attendance Detail: {selectedStudent}</h2>
            <Table
              columns={[{ key: "course", label: "Course" }, { key: "date", label: "Date" }, { key: "status", label: "Status" }, { key: "timestamp", label: "Timestamp" }]}
              data={detail}
            />
            <div className="flex gap-2 justify-end mt-4">
              <Button variant="secondary" onClick={() => setShowDetail(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
