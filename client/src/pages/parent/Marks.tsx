import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

const marks = [
  { id: 1, subject: "Math 101", mark: 92, attendance: "98%" },
  { id: 2, subject: "History 201", mark: 85, attendance: "95%" },
  { id: 3, subject: "Physics 301", mark: 88, attendance: "97%" },
];

export default function ParentMarks() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">📊 Marks & Attendance</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {marks.map(m => (
          <Card key={m.id} title={m.subject}>
            <div className="mb-2 text-sm">Mark: {m.mark}</div>
            <div className="mb-2 text-sm">Attendance: {m.attendance}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
