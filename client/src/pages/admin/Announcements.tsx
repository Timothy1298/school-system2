
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { dummyAnnouncements, Announcement } from "../../lib/announcementsDb";
import { dummyUsers } from "../../lib/dummyDb";
import { dummyNotifications } from "../../lib/notificationsDb";
import { useAuth } from "../../context/AuthContext";

export default function AdminAnnouncements() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>(dummyAnnouncements);
  const [message, setMessage] = useState("");
  const [targets, setTargets] = useState<Announcement["targets"]>(["all"]);
  const [editing, setEditing] = useState<Announcement | null>(null);

  function handlePost() {
    if (!message.trim()) return;
    let adminName = "Admin";
    if (user?.email) {
      const found = dummyUsers.find(u => u.email === user.email);
      if (found && "name" in found) adminName = (found as any).name;
    }
    const isMinor = message.toLowerCase().includes("minor") || message.toLowerCase().includes("routine");
    if (editing) {
      setAnnouncements(anns => anns.map(a => a.id === editing.id ? { ...a, message, targets } : a));
      setEditing(null);
    } else {
      const newAnn = {
        id: Date.now(),
        message,
        createdAt: new Date().toISOString(),
        createdBy: adminName,
        targets,
      };
      setAnnouncements(anns => [newAnn, ...anns]);
      // Notification trigger for non-minor
      if (!isMinor) {
        let notifyRoles: string[] = [];
        if (targets.includes("all")) notifyRoles = ["student", "teacher", "parent"];
        else {
          if (targets.includes("students")) notifyRoles.push("student");
          if (targets.includes("teachers")) notifyRoles.push("teacher");
          if (targets.includes("parents")) notifyRoles.push("parent");
        }
        const recipients = dummyUsers.filter(u => notifyRoles.includes(u.role));
        recipients.forEach(u => {
          dummyNotifications.push({
            id: Date.now() + Math.floor(Math.random()*10000),
            userEmail: u.email,
            type: "announcement",
            message: `New announcement: ${message}`,
            read: false,
            createdAt: new Date().toISOString(),
          });
        });
      }
    }
    setMessage("");
    setTargets(["all"]);
  }

  function handleEdit(a: Announcement) {
    setEditing(a);
    setMessage(a.message);
    setTargets(a.targets);
  }

  function handleDelete(id: number) {
    if (window.confirm("Delete this announcement?")) {
      setAnnouncements(anns => anns.filter(a => a.id !== id));
      if (editing?.id === id) {
        setEditing(null);
        setMessage("");
        setTargets(["all"]);
      }
    }
  }

  function handleTargetChange(target: Announcement["targets"][number]) {
    if (target === "all") {
      setTargets(["all"]);
    } else {
      setTargets(prev => prev.includes(target) ? prev.filter(t => t !== target) : [...prev.filter(t => t !== "all"), target]);
    }
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-6">📢 Announcements</h1>
      <Card title={editing ? "Edit Announcement" : "Create Announcement"}>
        <textarea
          placeholder="Write your announcement..."
          className="w-full border rounded-lg p-2 mb-3 focus:ring-2 focus:ring-indigo-500 text-black"
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={3}
        />
        <div className="flex flex-wrap gap-2 mb-3">
          {(["all", "students", "teachers", "parents"] as const).map(t => (
            <label key={t} className="inline-flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={targets.includes(t)}
                onChange={() => handleTargetChange(t)}
                disabled={t === "all" && targets.length > 1}
              />
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </label>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="primary" onClick={handlePost}>{editing ? "Update" : "Post"}</Button>
          {editing && <Button variant="secondary" onClick={() => { setEditing(null); setMessage(""); setTargets(["all"]); }}>Cancel</Button>}
        </div>
      </Card>

      <div className="mt-8">
        <Card title="Announcement History">
          <ul className="space-y-4">
            {announcements.length === 0 && <li className="text-gray-400">No announcements yet.</li>}
            {announcements.map(a => (
              <li key={a.id} className="border-b border-gray-700 pb-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-100">{a.message}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {new Date(a.createdAt).toLocaleString()} by {a.createdBy} | Targets: {a.targets.join(", ")}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => handleEdit(a)}>Edit</Button>
                    <Button variant="danger" onClick={() => handleDelete(a.id)}>Delete</Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
