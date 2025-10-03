
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState, useMemo } from "react";
import { dummyMessages, Message } from "../../lib/messagesDb";
import { dummyUsers } from "../../lib/dummyDb";

export default function AdminMessages() {
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState("");
  const [messages] = useState<Message[]>(dummyMessages);

  // All users for filtering
  const users = useMemo(() => dummyUsers, []);

  // Filtered messages
  const filtered = useMemo(() =>
    messages.filter(m =>
      (!search || m.text.toLowerCase().includes(search.toLowerCase())) &&
      (!userFilter || m.from === userFilter || m.to === userFilter)
    ),
    [messages, search, userFilter]
  );

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">💬 Message Audit & Monitoring</h1>
      <Card title="Search & Filter">
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            placeholder="Search messages..."
          />
          <select
            value={userFilter}
            onChange={e => setUserFilter(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
          >
            <option value="">All Users</option>
            {users.map(u => (
              <option key={u.email} value={u.email}>{u.name} ({u.role})</option>
            ))}
          </select>
        </div>
        <div className="h-96 overflow-y-auto border rounded p-2 bg-gray-50">
          {filtered.length === 0 && <div className="text-gray-400">No messages found.</div>}
          {filtered.map(m => {
            const fromUser = users.find(u => u.email === m.from);
            const toUser = users.find(u => u.email === m.to);
            return (
              <div key={m.id} className="mb-4 border-b border-gray-200 pb-2">
                <div>
                  <span className="font-semibold text-indigo-600">From:</span> {fromUser ? `${fromUser.name} (${fromUser.role})` : m.from}
                  <span className="ml-4 font-semibold text-indigo-600">To:</span> {toUser ? `${toUser.name} (${toUser.role})` : m.to}
                </div>
                <div className="mt-1">{m.text}</div>
                {m.attachments && m.attachments.length > 0 && (
                  <div className="mt-1">
                    {m.attachments.map((a, i) => (
                      <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 underline ml-2">📎 {a.name}</a>
                    ))}
                  </div>
                )}
                <div className="text-xs text-gray-400 mt-1">{new Date(m.timestamp).toLocaleString()}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </DashboardLayout>
  );
}
