import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

// Dummy add-ons data
const calendarEvents = [
  { date: "2025-09-28", event: "Math Midterm" },
  { date: "2025-10-01", event: "Science Fair" },
];
const feesHistory = [
  { month: "September", status: "Paid" },
  { month: "October", status: "Due" },
];
const libraryBooks = [
  { title: "Algebra Essentials", due: "2025-10-05" },
  { title: "World History", due: "2025-10-10" },
];
const careerGuidance = [
  "Explore STEM careers", "Attend college fair next month", "Meet career counselor" ];

export default function StudentAddons() {
  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">✨ Optional Add-ons</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Calendar Integration">
          <ul className="list-disc ml-5 text-sm">
            {calendarEvents.map((e, i) => (
              <li key={i}>{e.date}: {e.event}</li>
            ))}
          </ul>
        </Card>
        <Card title="Fees/Payment History">
          <ul className="list-disc ml-5 text-sm">
            {feesHistory.map((f, i) => (
              <li key={i}>{f.month}: <span className={f.status === "Paid" ? "text-green-600" : "text-red-600"}>{f.status}</span></li>
            ))}
          </ul>
        </Card>
        <Card title="Library Management">
          <ul className="list-disc ml-5 text-sm">
            {libraryBooks.map((b, i) => (
              <li key={i}>{b.title} (Due: {b.due})</li>
            ))}
          </ul>
        </Card>
        <Card title="Career Guidance">
          <ul className="list-disc ml-5 text-sm">
            {careerGuidance.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
