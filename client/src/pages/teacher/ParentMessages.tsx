import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

const initialMessages = [
  { id: 1, from: "Parent One", text: "How is my child doing in Math?" },
  { id: 2, from: "Parent Two", text: "Can we schedule a meeting?" },
];

export default function TeacherParentMessages() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState(initialMessages);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) {
      setChat([...chat, { id: chat.length + 1, from: "Me", text: input }]);
      setInput("");
    }
  }

  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">💬 Messages to Parents</h1>
      <Card title="Inbox & Chat">
        <div className="h-48 overflow-y-auto mb-4 border rounded p-2 bg-gray-50">
          {chat.map(m => (
            <div key={m.id} className="mb-2">
              <span className="font-semibold text-indigo-600">{m.from}:</span> <span>{m.text}</span>
            </div>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            placeholder="Type your message..."
            required
          />
          <Button variant="primary" type="submit">Send</Button>
        </form>
      </Card>
    </DashboardLayout>
  );
}
