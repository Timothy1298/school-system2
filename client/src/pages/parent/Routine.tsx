import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

const routine = [
  { id: 1, day: "Monday", schedule: "Math 101 (9:00-10:30), History 201 (10:45-12:15)" },
  { id: 2, day: "Tuesday", schedule: "Physics 301 (8:00-10:00), Free Period" },
  { id: 3, day: "Wednesday", schedule: "Math 101 (9:00-10:30), History 201 (10:45-12:15)" },
];

export default function ParentRoutine() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">🗓️ Class Routine</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {routine.map(r => (
          <Card key={r.id} title={r.day}>
            <div className="mb-2 text-sm">{r.schedule}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
