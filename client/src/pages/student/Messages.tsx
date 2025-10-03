
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState, useMemo, useRef } from "react";
import { dummyMessages, Message } from "../../lib/messagesDb";
import { dummyUsers } from "../../lib/dummyDb";
import { useAuth } from "../../context/AuthContext";

export default function StudentMessages() {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [search, setSearch] = useState("");
  const [messages, setMessages] = useState<Message[]>(dummyMessages);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Find current user and teachers
  const currentUser = useMemo(() => dummyUsers.find(u => u.email === user?.email), [user]);
  const teachers = useMemo(() => dummyUsers.filter(u => u.role === "teacher"), []);
  // For demo, pick first teacher as chat target
  const chatTarget = teachers[0]?.email;

  // Filter messages between student and teacher
  const chat = useMemo(() =>
    messages.filter(m =>
      (m.from === user?.email && m.to === chatTarget) ||
      (m.from === chatTarget && m.to === user?.email)
    ).filter(m =>
      !search || m.text.toLowerCase().includes(search.toLowerCase())
    ),
    [messages, user, chatTarget, search]
  );

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() && !file) return;
    const newMsg: Message = {
      id: Date.now(),
      from: user?.email || "",
      to: chatTarget,
      text: input,
      timestamp: new Date().toISOString(),
      attachments: file ? [{ name: file.name, url: URL.createObjectURL(file) }] : undefined,
    };
    setMessages(msgs => [...msgs, newMsg]);
    setInput("");
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  }

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">💬 Messages</h1>
      <Card title={`Chat with ${teachers[0]?.name || "Teacher"}`}>
        <div className="mb-3 flex gap-2">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            placeholder="Search messages..."
          />
        </div>
        <div className="h-56 overflow-y-auto mb-4 border rounded p-2 bg-gray-50">
          {chat.length === 0 && <div className="text-gray-400">No messages found.</div>}
          {chat.map(m => (
            <div key={m.id} className="mb-3">
              <span className="font-semibold text-indigo-600">{m.from === user?.email ? "Me" : teachers[0]?.name || "Teacher"}:</span> <span>{m.text}</span>
              {m.attachments && m.attachments.length > 0 && (
                <div className="mt-1">
                  {m.attachments.map((a, i) => (
                    <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 underline ml-2">📎 {a.name}</a>
                  ))}
                </div>
              )}
              <div className="text-xs text-gray-400">{new Date(m.timestamp).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex flex-col md:flex-row gap-2 items-stretch">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            placeholder="Type your message..."
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="border rounded px-2 py-1 bg-white text-black"
            accept="*"
          />
          <Button variant="primary" type="submit">Send</Button>
        </form>
      </Card>
    </DashboardLayout>
  );
}
