import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

// Dummy resources data
const resources = [
  { id: 1, type: "Notes", name: "Algebra Notes.pdf", course: "Math 101" },
  { id: 2, type: "E-book", name: "World History.epub", course: "History 201" },
  { id: 3, type: "Past Paper", name: "Physics 2024.pdf", course: "Physics 301" },
  { id: 4, type: "Lecture Slides", name: "WWII Slides.pptx", course: "History 201" },
  { id: 5, type: "Teacher Resource", name: "Lab Manual.pdf", course: "Physics 301" },
];

export default function StudentResources() {
  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">📚 Resources</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map(r => (
          <Card key={r.id} title={`${r.type} - ${r.course}`}>
            <a href="#" className="text-indigo-600 underline text-sm">{r.name}</a>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
