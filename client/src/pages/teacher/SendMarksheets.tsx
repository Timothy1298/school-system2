import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

const parents = [
  { id: 1, name: "Parent One", email: "parent1@parent.com" },
  { id: 2, name: "Parent Two", email: "parent2@parent.com" },
];

export default function TeacherSendMarksheets() {
  const [sent, setSent] = useState(false);
  function handleSend() {
    setSent(true);
    setTimeout(() => setSent(false), 2000);
  }
  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📧 Send Marksheets to Parents</h1>
      <Card title="Send Marksheets">
        <div className="mb-4 text-sm">Click the button to send marksheets to all parent emails (dummy action).</div>
        <Button variant="primary" onClick={handleSend}>Send Marksheets</Button>
        {sent && <div className="text-green-600 mt-2">Marksheets sent to all parents!</div>}
      </Card>
      <Card title="Parent Emails" className="mt-6">
        <ul className="list-disc ml-5 text-sm">
          {parents.map(p => (
            <li key={p.id}>{p.name}: {p.email}</li>
          ))}
        </ul>
      </Card>
    </DashboardLayout>
  );
}
