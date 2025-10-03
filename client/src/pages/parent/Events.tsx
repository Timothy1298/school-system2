import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

const events = [
  { id: 1, title: "Midterm Exams", date: "2025-10-10", desc: "Midterm exams for all grades." },
  { id: 2, title: "Parent-Teacher Meeting", date: "2025-10-15", desc: "Meet your child's teachers." },
  { id: 3, title: "Sports Day", date: "2025-11-01", desc: "Annual school sports event." },
];

export default function ParentEvents() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">📅 School Events Calendar</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map(e => (
          <Card key={e.id} title={e.title}>
            <div className="mb-2 text-sm">Date: {e.date}</div>
            <div className="mb-2 text-sm">{e.desc}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
