import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";

// Dummy initial marks/events data
const initialMarks = [
  { id: 1, student: "John Doe", subject: "Math 101", mark: 92, event: "Midterm" },
  { id: 2, student: "Mike Johnson", subject: "History 201", mark: 85, event: "Quiz 1" },
  { id: 3, student: "Student Two", subject: "Physics 301", mark: 88, event: "Lab" },
];

export default function TeacherMarks() {
  const [marks, setMarks] = useState(initialMarks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null as null | typeof initialMarks[0]);
  const [form, setForm] = useState({ student: "", subject: "", mark: "", event: "" });

  function openAdd() {
    setEditItem(null);
    setForm({ student: "", subject: "", mark: "", event: "" });
    setModalOpen(true);
  }
  function openEdit(item: typeof initialMarks[0]) {
    setEditItem(item);
    setForm({ student: item.student, subject: item.subject, mark: String(item.mark), event: item.event });
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditItem(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const markNum = Number(form.mark);
    if (isNaN(markNum)) return;
    if (editItem) {
      setMarks(marks.map(m => m.id === editItem.id ? { ...editItem, ...form, mark: markNum } : m));
    } else {
      setMarks([...marks, { id: Date.now(), ...form, mark: markNum }]);
    }
    closeModal();
  }
  function handleDelete(id: number) {
    if (window.confirm("Delete this mark/event?")) {
      setMarks(marks.filter(m => m.id !== id));
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📊 Student Marks & Events</h1>
      <Button variant="primary" className="mb-2" onClick={openAdd}>+ Add Mark/Event</Button>
      <Table
        columns={[
          { key: "student", label: "Student" },
          { key: "subject", label: "Subject" },
          { key: "mark", label: "Mark" },
          { key: "event", label: "Event" },
          { key: "actions", label: "Actions" },
        ]}
        data={marks.map(m => ({
          ...m,
          actions: (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(m)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(m.id)}>Delete</Button>
            </div>
          ),
        }))}
      />
      {/* Modal for Add/Edit Mark/Event */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editItem ? "Edit Mark/Event" : "Add Mark/Event"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Student</label>
                <input name="student" value={form.student} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Mark</label>
                <input name="mark" value={form.mark} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" type="number" min="0" max="100" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Event</label>
                <input name="event" value={form.event} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div className="flex gap-2 justify-end mt-4">
                <Button variant="secondary" type="button" onClick={closeModal}>Cancel</Button>
                <Button variant="primary" type="submit">{editItem ? "Update" : "Add"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
