import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import { dummyUsers } from "../../lib/dummyDb";

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8 border-b border-gray-200 pb-2">
        🚀 System Overview Dashboard
      </h1>

      {/* Stats - Use a clean, shadowed look */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-lg border-l-4 border-indigo-600 p-6">
          <p className="text-sm font-medium text-white-500">Total Students</p>
          <p className="text-4xl font-bold text-white-900 mt-1">1,240</p>
        </Card>
        <Card className="bg-white shadow-lg border-l-4 border-green-600 p-6">
          <p className="text-sm font-medium text-white-500">Total Teachers</p>
          <p className="text-4xl font-bold text-white-900 mt-1">87</p>
        </Card>
        <Card className="bg-white shadow-lg border-l-4 border-yellow-600 p-6">
          <p className="text-sm font-medium text-white-500">Active Courses</p>
          <p className="text-4xl font-bold text-white-900 mt-1">42</p>
        </Card>
        <Card className="bg-white shadow-lg border-l-4 border-red-600 p-6">
          <p className="text-sm font-medium text-white-500">Alerts</p>
          <p className="text-4xl font-bold text-red-600 mt-1">5</p>
        </Card>
      </div>

      {/* Recent Users - Full width, clean table card */}
      <Card title="Recent System Logins" className="col-span-full shadow-lg p-6">
        <Table
          columns={[
            { label: "Name", key: "name" },
            { label: "Role", key: "role" },
            { label: "Email", key: "email" },
            { label: "Last Login", key: "last_login" } // Assuming data structure is updated
          ]}
          data={dummyUsers.slice(0, 5)} // Limit the table
        />
      </Card>
    </DashboardLayout>
  );
}