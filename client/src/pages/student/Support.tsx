import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

const faqs = [
  { q: "How do I reset my password?", a: "Go to Profile > Edit Profile > Change Password." },
  { q: "How do I contact my teacher?", a: "Use the Messages section to chat with your teacher." },
  { q: "Where can I find resources?", a: "Check the Resources section for notes, e-books, and more." },
];

export default function StudentSupport() {
  const [ticket, setTicket] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
    setTicket("");
  }

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">🆘 Support & Help</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Contact Advisor/Teacher/Admin">
          <form onSubmit={handleSubmit} className="space-y-2">
            <textarea
              value={ticket}
              onChange={e => setTicket(e.target.value)}
              className="border rounded px-2 py-1 w-full"
              placeholder="Describe your issue..."
              required
            />
            <Button variant="primary" type="submit" disabled={submitted}>
              {submitted ? "Submitted" : "Submit Ticket"}
            </Button>
          </form>
        </Card>
        <Card title="FAQs">
          <ul className="list-disc ml-5 text-sm">
            {faqs.map((f, i) => (
              <li key={i}><span className="font-semibold">Q:</span> {f.q}<br /><span className="text-gray-600">A: {f.a}</span></li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
