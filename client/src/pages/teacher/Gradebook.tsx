import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { dummyCourses, dummyUsers } from "../../lib/dummyDb";
import { dummyAuditTrail, AuditTrail } from "../../lib/auditTrailDb";
  // ...existing code...

  // Audit trail columns
  const auditColumns: { key: keyof AuditTrail; label: string; sortable?: boolean }[] = [
    { key: "timestamp", label: "Timestamp", sortable: true },
    { key: "userEmail", label: "Changed By", sortable: true },
    { key: "student", label: "Student", sortable: true },
    { key: "course", label: "Course", sortable: true },
    { key: "category", label: "Category", sortable: true },
    { key: "originalValue", label: "Original", sortable: true },
    { key: "newValue", label: "New", sortable: true },
    { key: "reason", label: "Reason" },
  ];
import { useAuth } from "../../context/AuthContext";

// Types
const defaultCategories = [
  { name: "Homework", weight: 30 },
  { name: "Quiz", weight: 20 },
  { name: "Exam", weight: 50 },
];

export default function TeacherGradebook() {
  const { user } = useAuth();
  const teacherUser = dummyUsers.find(u => u.role === "teacher" && u.email === user?.email);
  const myCourses = teacherUser ? dummyCourses.filter(c => c.teacher === teacherUser.name) : [];
  const students = dummyUsers.filter(u => u.role === "student");
  const [categories, setCategories] = useState(defaultCategories);
  const [grades, setGrades] = useState<any[]>([]); // { id, course, student, category, score, comment, timestamp }
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ course: myCourses[0]?.name || "", student: students[0]?.name || "", category: categories[0]?.name || "", score: 0, comment: "" });
  const [catModal, setCatModal] = useState(false);
  const [catForm, setCatForm] = useState({ name: "", weight: 0 });

  function openAdd() {
    setForm({ course: myCourses[0]?.name || "", student: students[0]?.name || "", category: categories[0]?.name || "", score: 0, comment: "" });
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.course || !form.student || !form.category) {
      alert("All fields are required.");
      return;
    }
    if (form.score < 0 || form.score > 100) {
      alert("Score must be 0-100.");
      return;
    }
    const now = new Date().toISOString();
    setGrades([...grades, { id: Date.now(), ...form, timestamp: now }]);
    closeModal();
  }
  function openCatModal() {
    setCatForm({ name: "", weight: 0 });
    setCatModal(true);
  }
  function closeCatModal() {
    setCatModal(false);
  }
  function handleCatChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCatForm(f => ({ ...f, [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value }));
  }
  function handleCatSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!catForm.name || catForm.weight <= 0) {
      alert("Category name and positive weight required.");
      return;
    }
    if (categories.some(c => c.name === catForm.name)) {
      alert("Category name must be unique.");
      return;
    }
    setCategories([...categories, catForm]);
    closeCatModal();
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📝 Gradebook</h1>
      <div className="flex gap-2 mb-4">
        <Button variant="primary" onClick={openAdd}>+ Add Grade</Button>
        <Button variant="secondary" onClick={openCatModal}>+ Add Category</Button>
      </div>
      <Table
        columns={[{ key: "course", label: "Course", sortable: true }, { key: "student", label: "Student", sortable: true }, { key: "category", label: "Category", sortable: true }, { key: "score", label: "Score", sortable: true }, { key: "comment", label: "Comment" }, { key: "timestamp", label: "Timestamp" }]}
        data={grades}
      />
      {/* Grade Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Grade</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Course</label>
                <select name="course" value={form.course} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {myCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Student</label>
                <select name="student" value={form.student} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {students.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Category</label>
                <select name="category" value={form.category} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {categories.map(c => <option key={c.name} value={c.name}>{c.name} ({c.weight}%)</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Score</label>
                <input name="score" type="number" min={0} max={100} value={form.score} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Comment</label>
                <input name="comment" value={form.comment} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div className="flex gap-2 justify-end mt-4">
                <Button variant="secondary" type="button" onClick={closeModal}>Cancel</Button>
                <Button variant="primary" type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Category Modal */}
      {catModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Category</h2>
            <form className="space-y-4" onSubmit={handleCatSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input name="name" value={catForm.name} onChange={handleCatChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Weight (%)</label>
                <input name="weight" type="number" min={1} max={100} value={catForm.weight} onChange={handleCatChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div className="flex gap-2 justify-end mt-4">
                <Button variant="secondary" type="button" onClick={closeCatModal}>Cancel</Button>
                <Button variant="primary" type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Audit Trail Table */}
      <h2 className="text-xl font-bold mt-10 mb-2">Gradebook Audit Trail</h2>
      <Table columns={auditColumns} data={dummyAuditTrail} itemsPerPage={5} />
    </DashboardLayout>
  );
}
