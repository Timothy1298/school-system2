import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";

const initialLogins = [
  { id: 1, name: "John Doe", role: "student", email: "john@student.com", password: "student123" },
  { id: 2, name: "Mike Johnson", role: "student", email: "mike@student.com", password: "student123" },
  { id: 3, name: "Parent One", role: "parent", email: "parent1@parent.com", password: "parent123" },
];

export default function TeacherLogins() {
  const [logins, setLogins] = useState(initialLogins);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null as null | typeof initialLogins[0]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });

  function openAdd() {
    setEditItem(null);
    setForm({ name: "", email: "", password: "", role: "student" });
    setModalOpen(true);
  }
  function openEdit(item: typeof initialLogins[0]) {
    setEditItem(item);
    setForm({ name: item.name, email: item.email, password: item.password, role: item.role });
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
      setLogins(logins.map(l => l.id === editItem.id ? { ...editItem, ...form } : l));
    } else {
      setLogins([...logins, { id: Date.now(), ...form }]);
    }
    closeModal();
  }
  function handleDelete(id: number) {
    if (window.confirm("Delete this login?")) {
      setLogins(logins.filter(l => l.id !== id));
    }
  }
  function handleResetPassword(id: number) {
    setLogins(logins.map(l => l.id === id ? { ...l, password: "reset123" } : l));
    alert("Password reset to 'reset123'");
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">🔑 Manage Logins</h1>
      <Button variant="primary" className="mb-2" onClick={openAdd}>+ Add Login</Button>
      <Table
        columns={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
          { key: "email", label: "Email" },
          { key: "password", label: "Password" },
          { key: "actions", label: "Actions" },
        ]}
        data={logins.map(l => ({
          ...l,
          actions: (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(l)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(l.id)}>Delete</Button>
              <Button variant="secondary" onClick={() => handleResetPassword(l.id)}>Reset Password</Button>
            </div>
          ),
        }))}
      />
      {/* Modal for Add/Edit Login */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editItem ? "Edit Login" : "Add Login"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Role</label>
                <select name="role" value={form.role} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  <option value="student">Student</option>
                  <option value="parent">Parent</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Email</label>
                <input name="email" value={form.email} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" type="email" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Password</label>
                <input name="password" value={form.password} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" type="password" />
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
