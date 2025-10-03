import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

// Dummy announcements
const initialAnnouncements = [
  { id: 1, text: "Midterm next week", course: "Math 101" },
  { id: 2, text: "Lab safety session tomorrow", course: "Physics 301" },
  { id: 3, text: "Parent-teacher meeting Friday", course: "All" },
];

export default function TeacherAnnouncements() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [newText, setNewText] = useState("");
  const [newCourse, setNewCourse] = useState("");

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setAnnouncements([...announcements, { id: announcements.length + 1, text: newText, course: newCourse || "All" }]);
    setNewText("");
    setNewCourse("");
  }

  function handleDelete(id: number) {
    setAnnouncements(announcements.filter(a => a.id !== id));
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📢 Announcements</h1>
      <form onSubmit={handleCreate} className="mb-4 flex gap-2">
        <input
          type="text"
          value={newText}
          onChange={e => setNewText(e.target.value)}
          className="border rounded px-2 py-1 flex-1"
          placeholder="Announcement text"
          required
        />
        <input
          type="text"
          value={newCourse}
          onChange={e => setNewCourse(e.target.value)}
          className="border rounded px-2 py-1 w-32"
          placeholder="Course (optional)"
        />
        <Button variant="primary" type="submit">Create</Button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {announcements.map(a => (
          <Card key={a.id} title={a.course}>
            <div className="text-sm mb-2">{a.text}</div>
            <Button variant="danger" onClick={() => handleDelete(a.id)}>Delete</Button>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
