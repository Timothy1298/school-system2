import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { dummyCourses, dummyUsers } from "../../lib/dummyDb";

type Course = typeof dummyCourses[number] & { category?: string; capacity?: number };
const teacherList = dummyUsers.filter(u => u.role === "teacher");
const categories = ["Math", "Science", "History", "Language", "Arts", "Other"];

export default function AdminCourses() {
  const [courses, setCourses] = useState<Course[]>(dummyCourses.map(c => ({ ...c, category: "Other", capacity: 40 })));
  const [modalOpen, setModalOpen] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", teacher: teacherList[0]?.name || "", enrolled: 0, category: categories[0], capacity: 40 });

  function openAdd() {
    setForm({ name: "", teacher: teacherList[0]?.name || "", enrolled: 0, category: categories[0], capacity: 40 });
    setEditIdx(null);
    setModalOpen(true);
  }
  function openEdit(idx: number) {
    const c = courses[idx];
    setForm({ name: c.name, teacher: c.teacher, enrolled: c.enrolled, category: c.category || categories[0], capacity: c.capacity || 40 });
    setEditIdx(idx);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditIdx(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === "enrolled" || name === "capacity" ? Number(value) : value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Validation: unique name, capacity >= enrolled
    if (!form.name || !form.teacher) {
      alert("Course name and teacher are required.");
      return;
    }
    if (courses.some((c, i) => c.name === form.name && i !== editIdx)) {
      alert("Course name must be unique.");
      return;
    }
    if (form.capacity < form.enrolled) {
      alert("Capacity cannot be less than enrolled students.");
      return;
    }
    const newCourse: Course = { id: editIdx !== null ? courses[editIdx].id : Date.now(), ...form };
    if (editIdx !== null) {
      setCourses(courses.map((c, i) => i === editIdx ? newCourse : c));
    } else {
      setCourses([...courses, newCourse]);
    }
    closeModal();
  }
  function handleDelete(idx: number) {
    if (window.confirm("Delete this course?")) {
      setCourses(courses.filter((_, i) => i !== idx));
    }
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">📚 Manage Courses</h1>
      <div className="mb-4">
        <Button variant="primary" onClick={openAdd}>+ Add Course</Button>
      </div>
      <Table
        columns={[{ key: "name", label: "Course", sortable: true }, { key: "teacher", label: "Teacher", sortable: true }, { key: "category", label: "Category", sortable: true }, { key: "capacity", label: "Capacity", sortable: true }, { key: "enrolled", label: "Enrolled", sortable: true }, { key: "actions", label: "Actions" }]}
        data={courses.map((c, idx) => ({
          ...c,
          actions: (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(idx)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(idx)}>Delete</Button>
            </div>
          ),
        }))}
      />

      {/* Modal for Add/Edit */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editIdx !== null ? "Edit Course" : "Add Course"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Course Name</label>
                <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Teacher</label>
                <select name="teacher" value={form.teacher} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {teacherList.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Category</label>
                <select name="category" value={form.category} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Capacity</label>
                <input name="capacity" type="number" min={1} value={form.capacity} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Enrolled</label>
                <input name="enrolled" type="number" min={0} value={form.enrolled} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div className="flex gap-2 justify-end mt-4">
                <Button variant="secondary" type="button" onClick={closeModal}>Cancel</Button>
                <Button variant="primary" type="submit">{editIdx !== null ? "Update" : "Add"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
