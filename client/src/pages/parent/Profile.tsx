import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { dummyUsers } from "../../lib/dummyDb";

function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Parent");
  const [email, setEmail] = useState(user?.email ?? "parent@example.com");
  const [profilePic, setProfilePic] = useState("https://ui-avatars.com/api/?name=Parent&background=0D8ABC&color=fff&size=100");
  const [password, setPassword] = useState("");
  // Multi-child linkage: store array of child IDs
  const [children, setChildren] = useState<number[]>([1, 3]); // default: John Doe, Mike Johnson
  const [childInput, setChildInput] = useState("");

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

  function handleAddChild() {
    // Find student by name or email
    const found = dummyUsers.find(u => u.role === "student" && (u.name.toLowerCase() === childInput.toLowerCase() || u.email.toLowerCase() === childInput.toLowerCase()));
    if (found && !children.includes(found.id)) {
      setChildren([...children, found.id]);
      setChildInput("");
    }
  }

  function handleRemoveChild(id: number) {
    setChildren(children.filter(cid => cid !== id));
  }

  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">🙍 Parent Profile</h1>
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
        {/* Linked Children */}
        <div className="mb-4">
          <div className="font-semibold mb-1">Linked Children:</div>
          <ul className="list-disc ml-6">
            {children.map(cid => {
              const child = dummyUsers.find(u => u.id === cid && u.role === "student");
              return child ? (
                <li key={cid} className="flex items-center gap-2">
                  <span>{child.name} ({child.email})</span>
                  {editing && (
                    <Button variant="danger" onClick={() => handleRemoveChild(cid)}>Remove</Button>
                  )}
                </li>
              ) : null;
            })}
          </ul>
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
            {/* Multi-child linkage UI */}
            <div>
              <label className="block text-sm font-medium">Add Child (name or email)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={childInput}
                  onChange={e => setChildInput(e.target.value)}
                  className="border rounded px-2 py-1 w-full"
                  placeholder="Enter student name or email"
                />
                <Button variant="primary" type="button" onClick={handleAddChild}>Add</Button>
              </div>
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
            <Button variant="secondary" className="mt-2" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}

export default Profile;
