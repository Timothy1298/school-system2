import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";

// Dummy initial routine data
const initialRoutine = [
  { id: 1, day: "Monday", schedule: "Math 101 (9:00-10:30), History 201 (10:45-12:15)" },
  { id: 2, day: "Tuesday", schedule: "Physics 301 (8:00-10:00), Free Period" },
  { id: 3, day: "Wednesday", schedule: "Math 101 (9:00-10:30), History 201 (10:45-12:15)" },
];

export default function TeacherRoutine() {
  const [routine, setRoutine] = useState(initialRoutine);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null as null | typeof initialRoutine[0]);
  const [form, setForm] = useState({ day: "", schedule: "" });

  function openAdd() {
    setEditItem(null);
    setForm({ day: "", schedule: "" });
    setModalOpen(true);
  }
  function openEdit(item: typeof initialRoutine[0]) {
    setEditItem(item);
    setForm({ day: item.day, schedule: item.schedule });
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
    if (editItem) {
      setRoutine(routine.map(r => r.id === editItem.id ? { ...editItem, ...form } : r));
    } else {
      setRoutine([...routine, { id: Date.now(), ...form }]);
    }
    closeModal();
  }
  function handleDelete(id: number) {
    if (window.confirm("Delete this routine item?")) {
      setRoutine(routine.filter(r => r.id !== id));
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">🗓️ Class Routine</h1>
      <Button variant="primary" className="mb-2" onClick={openAdd}>+ Add Routine</Button>
      <Table
        columns={[
          { key: "day", label: "Day" },
          { key: "schedule", label: "Schedule" },
          { key: "actions", label: "Actions" },
        ]}
        data={routine.map(r => ({
          ...r,
          actions: (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(r)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(r.id)}>Delete</Button>
            </div>
          ),
        }))}
      />
      {/* Modal for Add/Edit Routine */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editItem ? "Edit Routine" : "Add Routine"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Day</label>
                <input name="day" value={form.day} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Schedule</label>
                <input name="schedule" value={form.schedule} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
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
