import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { usePermissions } from "../../context/PermissionContext";
import { dummyUsers } from "../../lib/dummyDb";

type User = typeof dummyUsers[number] & { status: "active" | "deactivated" };
const roles = ["student", "teacher", "parent", "admin"];

function downloadCSV(users: User[]) {
  const header = ["id", "name", "email", "role", "status", "password"];
  const rows = users.map(u => [u.id, u.name, u.email, u.role, u.status, u.password]);
  const csv = [header, ...rows].map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "users.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function parseCSV(text: string): User[] {
  const [header, ...lines] = text.trim().split(/\r?\n/);
  return lines.map(line => {
    const [id, name, email, role, status, password] = line.split(",");
    return { id: Number(id), name, email, role, status: (status as "active" | "deactivated") || "active", password: password || "" };
  });
}

export default function AdminUsers() {
  const { permissions } = usePermissions();
  const [users, setUsers] = useState<User[]>(dummyUsers.map(u => ({ ...u, status: "active" })));
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: "student", password: "" });
  const [importing, setImporting] = useState(false);

  function openAdd() {
    setEditUser(null);
    setForm({ name: "", email: "", role: "student", password: "" });
    setModalOpen(true);
  }
  function openEdit(user: User) {
    setEditUser(user);
    setForm({ name: user.name, email: user.email, role: user.role, password: user.password });
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditUser(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.role || !form.password) {
      alert("All fields are required.");
      return;
    }
    if (editUser) {
      setUsers(users.map(u => u.id === editUser.id ? { ...editUser, ...form } : u));
    } else {
      setUsers([
        ...users,
  { id: Date.now(), ...form, status: "active" },
      ]);
    }
    closeModal();
  }
  function handleDeactivate(id: number) {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === "deactivated" ? "active" : "deactivated" } : u));
  }
  function handleDelete(id: number) {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  }
  function handleExport() {
    downloadCSV(users);
  }
  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    const reader = new FileReader();
    reader.onload = ev => {
      const text = ev.target?.result as string;
      const imported = parseCSV(text);
      setUsers(imported);
      setImporting(false);
    };
    reader.readAsText(file);
  }

  const canManageUsers = permissions.includes("manage_users") || permissions.includes("all");
  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">👥 Manage Users</h1>
      <div className="flex gap-2 mb-4">
        {canManageUsers && <Button variant="primary" onClick={openAdd}>+ Add User</Button>}
        <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
        <label className="inline-block">
          <span className="sr-only">Import CSV</span>
          <input type="file" accept=".csv" className="hidden" onChange={handleImport} disabled={importing} />
          <Button variant="secondary">Import CSV</Button>
        </label>
      </div>
      <Table
        columns={[
          { key: "name", label: "Name", sortable: true },
          { key: "role", label: "Role", sortable: true },
          { key: "email", label: "Email", sortable: true },
          { key: "status", label: "Status", sortable: true },
          { key: "actions", label: "Actions" },
        ]}
        data={users.map(u => ({
          ...u,
          actions: canManageUsers ? (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(u)}>Edit</Button>
              <Button variant="secondary" onClick={() => handleDeactivate(u.id)}>{u.status === "deactivated" ? "Reactivate" : "Deactivate"}</Button>
              <Button variant="danger" onClick={() => handleDelete(u.id)}>Delete</Button>
            </div>
          ) : null,
        }))}
      />

      {/* Modal for Add/Edit */}
      {modalOpen && canManageUsers && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editUser ? "Edit User" : "Add User"}</h2>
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
                <label className="block text-sm font-semibold mb-1">Role</label>
                <select name="role" value={form.role} onChange={handleChange} className="w-full rounded bg-gray-100 px-3 py-2">
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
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
