import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import { Link } from "react-router-dom";

export default function TeacherReports() {
  return (
    <DashboardLayout role="teacher">
      <h1 className="text-2xl font-bold mb-4">📑 Reports</h1>
      <Card>
        <div className="space-y-4">
          <div>Reports will be generated here.</div>
          <Link
            to="/teacher/performance-dashboard"
            className="inline-block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
          >
            Go to Performance Dashboard
          </Link>
        </div>
      </Card>
    </DashboardLayout>
  );
}
