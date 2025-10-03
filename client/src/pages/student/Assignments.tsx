// ...existing code...
import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { dummyAssignments } from "../../lib/dummyDb";
import { useState } from "react";

type AssignmentRow = {
  title: React.ReactNode;
  course: string;
  due: string;
  status: React.ReactNode;
  countdown: React.ReactNode;
  submit: React.ReactNode;
};

export default function StudentAssignments() {
  // Track assignment status (submitted/upcoming)
  const [assignmentStatus, setAssignmentStatus] = useState<Record<number, "submitted" | "upcoming">>(
    Object.fromEntries(dummyAssignments.map(a => [a.id, "upcoming"]))
  );
  // Track upload state
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [uploaded, setUploaded] = useState<Record<number, boolean>>({});

  // Countdown helper
  function getCountdown(due: string) {
    const dueDate = new Date(due);
    const now = new Date();
    const diff = dueDate.getTime() - now.getTime();
    if (diff <= 0) return "Due";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    return `${days}d ${hours}h`;
  }

  // Handle submit (simulate upload)
  function handleSubmit(a: typeof dummyAssignments[number]) {
    setUploadingId(a.id);
    setTimeout(() => {
      setUploaded(u => ({ ...u, [a.id]: true }));
      setAssignmentStatus(s => ({ ...s, [a.id]: "submitted" }));
      setUploadingId(null);
    }, 1200);
  }

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">📝 My Assignments</h1>

      <Table<AssignmentRow>
        columns={[
          { key: "title", label: "Title" },
          { key: "course", label: "Course" },
          { key: "due", label: "Due Date" },
          { key: "status", label: "Status" },
          { key: "countdown", label: "Countdown" },
          { key: "submit", label: "Submit" },
        ]}
        data={dummyAssignments.map(a => ({
          title: <span className="font-semibold">{a.title}</span>,
          course: a.course,
          due: a.due,
          status: (
            <span className={assignmentStatus[a.id] === "submitted" ? "text-green-600" : "text-yellow-600"}>
              {assignmentStatus[a.id] === "submitted" ? "Submitted" : "Upcoming"}
            </span>
          ),
          countdown: <span className="text-xs text-gray-500">{getCountdown(a.due)}</span>,
          submit:
            assignmentStatus[a.id] === "upcoming" ? (
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleSubmit(a);
                }}
                className="flex items-center"
              >
                <input type="file" className="text-xs" required />
                <Button
                  type="submit"
                  variant="primary"
                  loading={uploadingId === a.id}
                  className="ml-2 text-xs"
                  disabled={uploaded[a.id]}
                >
                  {uploaded[a.id] ? "Submitted" : "Upload"}
                </Button>
              </form>
            ) : (
              <span className="text-xs text-gray-400">-</span>
            ),
        }))}
      />

      {/* Assignment summary */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full max-w-full">
        <Card title="Upcoming Assignments">
          <ul className="list-disc ml-5 text-sm">
            {dummyAssignments.filter(a => assignmentStatus[a.id] === "upcoming").map(a => (
              <li key={a.id}>{a.title} <span className="text-gray-400">({a.due})</span></li>
            ))}
          </ul>
        </Card>
        <Card title="Submitted Assignments">
          <ul className="list-disc ml-5 text-sm">
            {dummyAssignments.filter(a => assignmentStatus[a.id] === "submitted").map(a => (
              <li key={a.id}>{a.title} <span className="text-gray-400">({a.due})</span></li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
