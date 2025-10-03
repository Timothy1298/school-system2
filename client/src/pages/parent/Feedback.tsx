import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

export default function ParentFeedback() {
  const [input, setInput] = useState("");
  const [sent, setSent] = useState(false);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setInput("");
    setTimeout(() => setSent(false), 2000);
  }

  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">📝 Feedback</h1>
      <Card title="Send Feedback or Message">
        <form onSubmit={handleSend} className="flex gap-2 mb-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            placeholder="Type your feedback or message..."
            required
          />
          <Button variant="primary" type="submit">Send</Button>
        </form>
        {sent && <div className="text-green-600 font-semibold">Feedback sent!</div>}
      </Card>
    </DashboardLayout>
  );
}
