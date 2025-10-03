import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import { useState } from "react";

// Dummy announcements data
const allAnnouncements = [
  { id: 1, category: "School", text: "Science Fair next week" },
  { id: 2, category: "Course", course: "Math 101", text: "Midterm next week" },
  { id: 3, category: "Course", course: "History 201", text: "Essay deadline extended" },
  { id: 4, category: "School", text: "Parent-teacher meetings on Friday" },
  { id: 5, category: "Course", course: "Physics 301", text: "Lab safety session tomorrow" },
];

const categories = ["All", "School", "Course"];

export default function StudentAnnouncements() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? allAnnouncements
      : allAnnouncements.filter(a => a.category === filter);

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">📢 Announcements</h1>
      <div className="mb-4 flex gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            className={`px-3 py-1 rounded ${filter === cat ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800"}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(a => (
          <Card key={a.id} title={a.category === "Course" ? `${a.course}` : "School"}>
            <div className="text-sm">{a.text}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
