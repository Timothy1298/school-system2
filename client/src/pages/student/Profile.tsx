import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

export default function StudentProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState(user?.email ?? "john@example.com");
  const [profilePic, setProfilePic] = useState("https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff&size=100");
  const [password, setPassword] = useState("");
  const [academicInfo] = useState({
    rollNo: "20250123",
    class: "12th Grade",
    section: "A",
    gpa: "3.85",
  });

  function handlePicUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfilePic(url);
    }
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setEditing(false);
  }

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-bold mb-4">🙍 My Profile</h1>
  <Card className="w-full max-w-full overflow-x-auto">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={profilePic}
            alt="Profile"
            className="h-20 w-20 rounded-full border-2 border-indigo-500"
          />
          <div>
            <p className="font-semibold text-lg">{name}</p>
            <p className="text-sm text-gray-600">{email}</p>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="border rounded px-2 py-1 w-full"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="border rounded px-2 py-1 w-full"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Profile Picture</label>
              <input type="file" accept="image/*" onChange={handlePicUpload} />
            </div>
            <div>
              <label className="block text-sm font-medium">Change Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="border rounded px-2 py-1 w-full"
                placeholder="New password"
              />
            </div>
            <Button variant="primary" type="submit">Save</Button>
            <Button variant="secondary" type="button" onClick={() => setEditing(false)}>Cancel</Button>
          </form>
        ) : (
          <div>
            <div className="mb-4">
              <span className="font-semibold">Academic Info:</span>
              <ul className="ml-5 text-sm">
                <li>Roll No: {academicInfo.rollNo}</li>
                <li>Class: {academicInfo.class}</li>
                <li>Section: {academicInfo.section}</li>
                <li>GPA: {academicInfo.gpa}</li>
              </ul>
            </div>
            <Button variant="secondary" className="mt-2" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
