import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

const defaultRoles = [
  { name: "admin", permissions: ["all"] },
  { name: "teacher", permissions: ["view_students", "edit_grades", "attendance"] },
  { name: "student", permissions: ["view_grades", "view_assignments"] },
  { name: "parent", permissions: ["view_grades", "view_attendance"] },
];

const allPermissions = [
  "all", "view_students", "edit_grades", "attendance", "view_grades", "view_assignments", "view_attendance", "manage_users", "manage_courses", "manage_announcements"
];

export default function AdminRoles() {
  const [roles, setRoles] = useState(defaultRoles);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", permissions: [] as string[] });
  const [editIdx, setEditIdx] = useState<number | null>(null);

  function openAdd() {
    setForm({ name: "", permissions: [] });
    setEditIdx(null);
    setModalOpen(true);
  }
  function openEdit(idx: number) {
    setForm(roles[idx]);
    setEditIdx(idx);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditIdx(null);
  }
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(f => ({ ...f, name: e.target.value }));
  }
  function handlePermChange(perm: string) {
    setForm(f => ({ ...f, permissions: f.permissions.includes(perm) ? f.permissions.filter(p => p !== perm) : [...f.permissions, perm] }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name) return;
    if (editIdx !== null) {
      setRoles(roles.map((r, i) => i === editIdx ? form : r));
    } else {
      setRoles([...roles, form]);
    }
    closeModal();
  }
  function handleDelete(idx: number) {
    setRoles(roles.filter((_, i) => i !== idx));
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">🔑 Role & Permission Management</h1>
      <Button variant="primary" className="mb-4" onClick={openAdd}>+ Add Role</Button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {roles.map((r, idx) => (
          <Card key={r.name} title={r.name}>
            <div className="mb-2 text-sm">Permissions: {r.permissions.join(", ")}</div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(idx)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(idx)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editIdx !== null ? "Edit Role" : "Add Role"}</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-1">Role Name</label>
                <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded bg-gray-100 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Permissions</label>
                <div className="flex flex-wrap gap-2">
                  {allPermissions.map(perm => (
                    <label key={perm} className="flex items-center gap-1">
                      <input type="checkbox" checked={form.permissions.includes(perm)} onChange={() => handlePermChange(perm)} />
                      <span className="text-xs">{perm}</span>
                    </label>
                  ))}
                </div>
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
