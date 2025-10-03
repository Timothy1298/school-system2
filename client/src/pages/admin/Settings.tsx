import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useState } from "react";

export default function AdminSettings() {
  const [semester, setSemester] = useState("2025 Fall");
  const [gradingRule, setGradingRule] = useState("A-F");
  const [backupStatus, setBackupStatus] = useState("");

  function handleBackup() {
    setBackupStatus("Backup completed!");
    setTimeout(() => setBackupStatus(""), 2000);
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-bold mb-4">⚙️ System Settings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Semester Dates">
          <input
            type="text"
            value={semester}
            onChange={e => setSemester(e.target.value)}
            className="border rounded px-2 py-1 w-full mb-2"
          />
        </Card>
        <Card title="Grading Rules">
          <input
            type="text"
            value={gradingRule}
            onChange={e => setGradingRule(e.target.value)}
            className="border rounded px-2 py-1 w-full mb-2"
          />
        </Card>
        <Card title="Database Backup">
          <Button variant="primary" onClick={handleBackup}>Backup Now</Button>
          {backupStatus && <div className="text-green-600 mt-2">{backupStatus}</div>}
        </Card>
        <Card title="Role/Permission Management">
          <div className="text-sm">Assign roles and permissions to users.</div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
