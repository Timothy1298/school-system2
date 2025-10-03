import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

// Dummy teacher data
const teachers = [
  { id: 1, name: "Jane Smith", email: "jane@teacher.com", subject: "Math 101" },
  { id: 2, name: "Alice Green", email: "alice@teacher.com", subject: "Physics 301" },
  { id: 3, name: "David Brown", email: "david@teacher.com", subject: "History 201" },
];

export default function ParentTeachers() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">👩‍🏫 Teacher Profiles</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teachers.map(t => (
          <Card key={t.id} title={t.name}>
            <div className="mb-2 text-sm">Subject: {t.subject}</div>
            <div className="mb-2 text-sm">Email: <a href={`mailto:${t.email}`} className="text-blue-600 underline">{t.email}</a></div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
