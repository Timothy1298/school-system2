import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { dummyCourses, dummyUsers } from "../../lib/dummyDb";
import { useAuth } from "../../context/AuthContext";

// Attendance record type
// { id, course, date, student, status, timestamp }
const statusOptions = ["Present", "Absent", "Late", "Excused"];

export default function TeacherAttendance() {
  const { user } = useAuth();
  const teacherUser = dummyUsers.find(u => u.role === "teacher" && u.email === user?.email);
  const myCourses = teacherUser ? dummyCourses.filter(c => c.teacher === teacherUser.name) : [];
  const students = dummyUsers.filter(u => u.role === "student");
  const [attendance, setAttendance] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ course: myCourses[0]?.name || "", date: new Date().toISOString().slice(0,10), records: students.map(s => ({ student: s.name, status: "Present" })) });

  function openAdd() {
    setForm({ course: myCourses[0]?.name || "", date: new Date().toISOString().slice(0,10), records: students.map(s => ({ student: s.name, status: "Present" })) });
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
  }
  function handleChange(e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>, idx?: number) {
    if (typeof idx === "number") {
      setForm(f => ({ ...f, records: f.records.map((r, i) => i === idx ? { ...r, status: e.target.value } : r) }));
    } else {
      setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    }
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const now = new Date().toISOString();
    const newRecords = form.records.map(r => ({
      id: Date.now() + Math.random(),
      course: form.course,
      date: form.date,
      student: r.student,
      status: r.status,
      timestamp: now
    }));
    setAttendance([...attendance, ...newRecords]);
    closeModal();
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📋 Attendance</h1>
      <Button variant="primary" onClick={openAdd}>+ Log Attendance</Button>
      <Table
        columns={[{ key: "course", label: "Course", sortable: true }, { key: "date", label: "Date", sortable: true }, { key: "student", label: "Student", sortable: true }, { key: "status", label: "Status", sortable: true }, { key: "timestamp", label: "Timestamp" }]}
        data={attendance}
      />
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Log Attendance</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Course</label>
                <select name="course" value={form.course} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {myCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Date</label>
                <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Attendance</label>
                <div className="max-h-64 overflow-y-auto border rounded p-2 bg-gray-50">
                  {form.records.map((r, idx) => (
                    <div key={r.student} className="flex items-center gap-2 mb-2">
                      <span className="w-32 text-sm">{r.student}</span>
                      <select value={r.status} onChange={e => handleChange(e, idx)} className="rounded px-2 py-1">
                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 justify-end mt-4">
                <Button variant="secondary" type="button" onClick={closeModal}>Cancel</Button>
                <Button variant="primary" type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
