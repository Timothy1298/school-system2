import { dummyAnnouncements } from "../../lib/announcementsDb";
  // Announcements for teacher
  const announcements = dummyAnnouncements.filter(a => a.targets.includes("all") || a.targets.includes("teachers"));
      {/* Announcements */}
      <div className="mb-10">
        <Card title="School Announcements" className="w-full max-w-full overflow-x-auto">
          <ul className="space-y-3 text-gray-300">
            {announcements.length === 0 && <li>No announcements.</li>}
            {announcements.map(a => (
              <li key={a.id}>
                <span className="font-semibold">{a.message}</span>
                <span className="ml-2 text-xs text-gray-400">({new Date(a.createdAt).toLocaleDateString()})</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { dummyAssignments, dummyUsers } from "../../lib/dummyDb";
import { useState } from "react";

type User = typeof dummyUsers[number];

export default function TeacherDashboard() {
  // Only show students/parents for this teacher (for demo, filter by role)
  const [students, setStudents] = useState<User[]>(dummyUsers.filter(u => u.role === "student"));
  const [parents, setParents] = useState<User[]>(dummyUsers.filter(u => u.role === "parent"));
  const [modalOpen, setModalOpen] = useState<null | "student" | "parent">(null);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function openAdd(type: "student" | "parent") {
    setEditUser(null);
    setForm({ name: "", email: "", password: "" });
    setModalOpen(type);
  }
  function openEdit(type: "student" | "parent", user: User) {
    setEditUser(user);
    setForm({ name: user.name, email: user.email, password: user.password });
    setModalOpen(type);
  }
  function closeModal() {
    setModalOpen(null);
    setEditUser(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (modalOpen === "student") {
      if (editUser) {
        setStudents(students.map(u => u.id === editUser.id ? { ...editUser, ...form } : u));
      } else {
        setStudents([...students, { id: Date.now(), ...form, role: "student" }]);
      }
    } else if (modalOpen === "parent") {
      if (editUser) {
        setParents(parents.map(u => u.id === editUser.id ? { ...editUser, ...form } : u));
      } else {
        setParents([...parents, { id: Date.now(), ...form, role: "parent" }]);
      }
    }
    closeModal();
  }
  function handleDelete(type: "student" | "parent", id: number) {
    if (window.confirm("Delete this user?")) {
      if (type === "student") setStudents(students.filter(u => u.id !== id));
      else setParents(parents.filter(u => u.id !== id));
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📊 Teacher Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Classes">3 Active Classes</Card>
        <Card title="Assignments">{dummyAssignments.length} Pending</Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Manage Students">
          <Button variant="primary" className="mb-2" onClick={() => openAdd("student")}>+ Add Student</Button>
          <Table
            columns={[
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "actions", label: "Actions" },
            ]}
            data={students.map(u => ({
              ...u,
              actions: (
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => openEdit("student", u)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete("student", u.id)}>Delete</Button>
                </div>
              ),
            }))}
          />
        </Card>
        <Card title="Manage Parents">
          <Button variant="primary" className="mb-2" onClick={() => openAdd("parent")}>+ Add Parent</Button>
          <Table
            columns={[
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "actions", label: "Actions" },
            ]}
            data={parents.map(u => ({
              ...u,
              actions: (
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => openEdit("parent", u)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete("parent", u.id)}>Delete</Button>
                </div>
              ),
            }))}
          />
        </Card>
      </div>

      <Card title="Recent Assignments">
        <Table
          columns={[
            { key: "title", label: "Title" },
            { key: "course", label: "Course" },
            { key: "due", label: "Due Date" },
          ]}
          data={dummyAssignments}
        />
      </Card>

      {/* Modal for Add/Edit Student/Parent */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editUser ? `Edit ${modalOpen.charAt(0).toUpperCase() + modalOpen.slice(1)}` : `Add ${modalOpen.charAt(0).toUpperCase() + modalOpen.slice(1)}`}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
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
                <Button variant="primary" type="submit">{editUser ? "Update" : "Add"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
