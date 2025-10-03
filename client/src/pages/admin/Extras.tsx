import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

// Dummy extras
const fees = [
  { student: "John Doe", month: "September", status: "Paid" },
  { student: "Mike Johnson", month: "October", status: "Due" },
];
const scholarships = [
  { student: "Student Two", type: "Merit", amount: "$500" },
];
const logs = ["System backup completed", "User login: Admin One", "Grade updated: Math 101"];
const audit = ["Admin One changed grading rule", "Jane Smith assigned to Physics 301"];

export default function AdminExtras() {
  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">✨ Extra Modules</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Fees Management">
          <ul className="list-disc ml-5 text-sm">
            {fees.map((f, i) => (
              <li key={i}>{f.student} - {f.month}: <span className={f.status === "Paid" ? "text-green-600" : "text-red-600"}>{f.status}</span></li>
            ))}
          </ul>
        </Card>
        <Card title="Scholarship Module">
          <ul className="list-disc ml-5 text-sm">
            {scholarships.map((s, i) => (
              <li key={i}>{s.student}: {s.type} ({s.amount})</li>
            ))}
          </ul>
        </Card>
        <Card title="System Logs">
          <ul className="list-disc ml-5 text-sm">
            {logs.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </Card>
        <Card title="Audit Trails">
          <ul className="list-disc ml-5 text-sm">
            {audit.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
