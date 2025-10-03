import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { user } = useAuth();
  return (
    <DashboardLayout role={user?.role || "guest"}>
      <h1 className="text-2xl font-bold mb-4">⚙️ Settings</h1>
      <Card>
        <div className="space-y-2">
          <div className="font-semibold">Account Settings</div>
          <div className="text-gray-400 text-sm">Update your profile, password, and notification preferences here.</div>
          {/* Add role-specific settings here if needed */}
        </div>
      </Card>
    </DashboardLayout>
  );
}
