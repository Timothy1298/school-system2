import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { dummyCourses, dummyUsers } from "../../lib/dummyDb";
import { useAuth } from "../../context/AuthContext";

type Timeslot = {
  id: number;
  course: string;
  day: string;
  start: string;
  end: string;
  room: string;
};

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function TeacherClasses() {
  const { user } = useAuth();
  // Only show courses assigned to this teacher (match by teacher email)
  const teacherUser = dummyUsers.find(u => u.role === "teacher" && u.email === user?.email);
  const myCourses = teacherUser ? dummyCourses.filter(c => c.teacher === teacherUser.name) : [];
  const [timeslots, setTimeslots] = useState<Timeslot[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState({ course: myCourses[0]?.name || "", day: days[0], start: "09:00", end: "10:00", room: "" });
  const [conflict, setConflict] = useState("");

  function openAdd() {
    setForm({ course: myCourses[0]?.name || "", day: days[0], start: "09:00", end: "10:00", room: "" });
    setEditIdx(null);
    setConflict("");
    setModalOpen(true);
  }
  function openEdit(idx: number) {
    const t = timeslots[idx];
    setForm({ course: t.course, day: t.day, start: t.start, end: t.end, room: t.room });
    setEditIdx(idx);
    setConflict("");
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditIdx(null);
    setConflict("");
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }
  function hasConflict(newSlot: typeof form, ignoreIdx: number | null) {
    return timeslots.some((t, i) =>
      i !== ignoreIdx &&
      t.day === newSlot.day &&
      ((newSlot.start < t.end && newSlot.end > t.start)) &&
      t.course === newSlot.course
    );
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.course || !form.day || !form.start || !form.end || !form.room) {
      setConflict("");
      alert("All fields are required.");
      return;
    }
    if (form.start >= form.end) {
      setConflict("");
      alert("Start time must be before end time.");
      return;
    }
    if (hasConflict(form, editIdx)) {
      setConflict("Schedule conflict: overlapping timeslot for this course and day.");
      return;
    }
    const newSlot: Timeslot = { id: editIdx !== null ? timeslots[editIdx].id : Date.now(), ...form };
    if (editIdx !== null) {
      setTimeslots(timeslots.map((t, i) => i === editIdx ? newSlot : t));
    } else {
      setTimeslots([...timeslots, newSlot]);
    }
    closeModal();
  }
  function handleDelete(idx: number) {
    if (window.confirm("Delete this timeslot?")) {
      setTimeslots(timeslots.filter((_, i) => i !== idx));
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">🎓 My Classes & Schedule</h1>
      <div className="mb-4">
        <Button variant="primary" onClick={openAdd}>+ Add Timeslot</Button>
      </div>
      <Table
        columns={[{ key: "course", label: "Course", sortable: true }, { key: "day", label: "Day", sortable: true }, { key: "start", label: "Start", sortable: true }, { key: "end", label: "End", sortable: true }, { key: "room", label: "Room", sortable: true }, { key: "actions", label: "Actions" }]}
        data={timeslots.map((t, idx) => ({
          ...t,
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
            <h2 className="text-xl font-bold mb-4">{editIdx !== null ? "Edit Timeslot" : "Add Timeslot"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Course</label>
                <select name="course" value={form.course} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {myCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Day</label>
                <select name="day" value={form.day} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {days.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-1">Start</label>
                  <input name="start" type="time" value={form.start} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-1">End</label>
                  <input name="end" type="time" value={form.end} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Room</label>
                <input name="room" value={form.room} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              {conflict && <div className="text-red-600 text-sm">{conflict}</div>}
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