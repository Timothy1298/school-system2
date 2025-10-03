import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

const subjects = [
  { id: 1, name: "Math 101", teacher: "Jane Smith", schedule: "Mon/Wed 9:00-10:30" },
  { id: 2, name: "History 201", teacher: "David Brown", schedule: "Tue/Thu 10:45-12:15" },
  { id: 3, name: "Physics 301", teacher: "Alice Green", schedule: "Fri 8:00-10:00" },
];

export default function ParentSubjects() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">📚 Subject Details</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map(s => (
          <Card key={s.id} title={s.name}>
            <div className="mb-2 text-sm">Teacher: {s.teacher}</div>
            <div className="mb-2 text-sm">Schedule: {s.schedule}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
