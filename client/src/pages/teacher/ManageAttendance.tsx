import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";

const initialAttendance = [
  { id: 1, student: "John Doe", date: "2025-09-25", status: "Present" },
  { id: 2, student: "Mike Johnson", date: "2025-09-25", status: "Absent" },
  { id: 3, student: "Student Two", date: "2025-09-25", status: "Present" },
];

export default function TeacherManageAttendance() {
  const [attendance, setAttendance] = useState(initialAttendance);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ student: "", date: "", status: "Present" });
  const [editItem, setEditItem] = useState(null as null | typeof initialAttendance[0]);

  function openAdd() {
    setEditItem(null);
    setForm({ student: "", date: "", status: "Present" });
    setModalOpen(true);
  }
  function openEdit(item: typeof initialAttendance[0]) {
    setEditItem(item);
    setForm({ student: item.student, date: item.date, status: item.status });
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditItem(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editItem) {
      setAttendance(attendance.map(a => a.id === editItem.id ? { ...editItem, ...form } : a));
    } else {
      setAttendance([...attendance, { id: Date.now(), ...form }]);
    }
    closeModal();
  }
  function handleDelete(id: number) {
    if (window.confirm("Delete this record?")) {
      setAttendance(attendance.filter(a => a.id !== id));
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📝 Manage Attendance</h1>
      <Button variant="primary" className="mb-2" onClick={openAdd}>+ Add Attendance</Button>
      <Table
        columns={[
          { key: "student", label: "Student" },
          { key: "date", label: "Date" },
          { key: "status", label: "Status" },
          { key: "actions", label: "Actions" },
        ]}
        data={attendance.map(a => ({
          ...a,
          actions: (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(a)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(a.id)}>Delete</Button>
            </div>
          ),
        }))}
      />
      {/* Modal for Add/Edit Attendance */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editItem ? "Edit Attendance" : "Add Attendance"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Student</label>
                <input name="student" value={form.student} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Date</label>
                <input name="date" value={form.date} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" type="date" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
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
