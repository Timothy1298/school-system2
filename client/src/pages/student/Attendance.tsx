import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";

// Dummy attendance data
const attendanceRecords = [
  { date: "2025-09-01", status: "Present" },
  { date: "2025-09-02", status: "Absent" },
  { date: "2025-09-03", status: "Present" },
  { date: "2025-09-04", status: "Present" },
  { date: "2025-09-05", status: "Absent" },
  { date: "2025-09-06", status: "Present" },
  { date: "2025-09-07", status: "Present" },
];

export default function StudentAttendance() {
  // Calculate monthly/weekly summary
  const present = attendanceRecords.filter(r => r.status === "Present").length;
  const total = attendanceRecords.length;
  const rate = ((present / total) * 100).toFixed(1);

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">📅 Attendance</h1>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-full">
        <Card title="Attendance Rate">
          <div className="text-3xl font-bold text-green-600">{rate}%</div>
          <div className="text-xs text-gray-400 mt-1">{present} / {total} days present</div>
          {Number(rate) < 80 && (
            <div className="text-xs text-red-500 mt-2">Low attendance alert!</div>
          )}
        </Card>
        <Card title="Monthly Summary">
          <div className="text-lg font-bold">{present} Present</div>
          <div className="text-lg font-bold text-red-600">{total - present} Absent</div>
        </Card>
        <Card title="Weekly View">
          <Table<{ date: string; status: string }>
            columns={[
              { key: "date", label: "Date" },
              { key: "status", label: "Status" },
            ]}
            data={attendanceRecords}
          />
        </Card>
      </div>
    </DashboardLayout>
  );
}
