import { dummyAnnouncements } from "../../lib/announcementsDb";
  // Announcements for parent
  const announcements = dummyAnnouncements.filter(a => a.targets.includes("all") || a.targets.includes("parents"));
      {/* Announcements */}
      <div className="mb-10">
        <Card title="School Announcements" className="w-full max-w-full overflow-x-auto">
          <ul className="space-y-3 text-gray-300">
            {announcements.length === 0 && <li>No announcements.</li>}
            {announcements.map(a => (
              <li key={a.id}>
                <span className="font-semibold">{a.message}</span>
                <span className="ml-2 text-xs text-gray-400">({new Date(a.createdAt).toLocaleDateString()})</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

export default function ParentDashboard() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">👨‍👩‍👧‍👦 Parent Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Welcome">View your children's progress, marks, attendance, and more.</Card>
        <Card title="Quick Links">All features for parents are available in the sidebar.</Card>
      </div>
    </DashboardLayout>
  );
}
