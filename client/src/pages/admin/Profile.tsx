import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
// Import icons for better styling (assuming you use a library like Heroicons)
// import { PencilIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline'; 

// --- New Feature State/Dummy Data ---
const dummyActivityLog = [
    { id: 1, action: "Logged in", time: "2025-09-26 09:30 AM", ip: "192.168.1.1" },
    { id: 2, action: "Exported Grades Data", time: "2025-09-26 10:15 AM", ip: "192.168.1.1" },
    { id: 3, action: "Updated Profile Name", time: "2025-09-25 04:45 PM", ip: "10.0.0.5" },
];


export default function AdminProfile() {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState("Admin");
    const [email, setEmail] = useState(user?.email ?? "admin@example.com");
    const [profilePic, setProfilePic] = useState("https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff&size=100");
    const [password, setPassword] = useState("");

    // --- New Feature State ---
    const [is2FAEnabled, setIs2FAEnabled] = useState(false); // State for 2FA feature

    function handlePicUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setProfilePic(url);
        }
    }

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        // Here you would typically call an API to save the new data
        console.log("Saving changes:", { name, email, password, is2FAEnabled });
        setEditing(false);
    }
    
    function toggle2FA() {
        // Placeholder logic for toggling 2FA
        setIs2FAEnabled(prev => !prev);
        // In a real app, this would involve an API call and possibly QR code setup
    }


    return (
        <DashboardLayout role="admin">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b border-gray-200 pb-2">
                ⚙️ Account Settings
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* COLUMN 1: Profile Details & Edit Form (Existing Logic) */}
                <Card title="Profile Details" className="lg:col-span-2 shadow-lg p-6">
                    <div className="flex items-start gap-6 mb-8">
                        {/* Profile Picture & Info */}
                        <div className="relative">
                            <img
                                src={profilePic}
                                alt="Profile"
                                className="h-24 w-24 rounded-full object-cover border-4 border-indigo-200 shadow-md"
                            />
                            {editing && (
                                <label 
                                    htmlFor="pic-upload"
                                    className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1 rounded-full cursor-pointer hover:bg-indigo-700 transition"
                                >
                                    {/* Assuming PencilIcon is available */}
                                    {/* <PencilIcon className="h-4 w-4" /> */}
                                    <span className="text-xs">✏️</span>
                                    <input type="file" id="pic-upload" accept="image/*" onChange={handlePicUpload} className="hidden" />
                                </label>
                            )}
                        </div>
                        <div>
                            <p className="font-extrabold text-2xl text-gray-900">{name}</p>
                            <p className="text-md font-medium text-indigo-600">{email}</p>
                            <p className="text-sm text-gray-500 mt-1">Administrator Role</p>
                        </div>
                    </div>

                    {/* Edit Form / View Mode */}
                    {editing ? (
                        <form onSubmit={handleSave} className="space-y-5 p-4 border border-gray-100 rounded-lg bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-800">Edit Information</h3>
                            
                            {/* Input: Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                            </div>

                            {/* Input: Email */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                            </div>

                            {/* Input: Change Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">New Password (optional)</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Enter new password to change"
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-2">
                                <Button variant="secondary" type="button" onClick={() => setEditing(false)}>
                                    Cancel
                                </Button>
                                <Button variant="primary" type="submit">
                                    Save Changes
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <div className="pt-2">
                            <Button variant="secondary" onClick={() => setEditing(true)} className="flex items-center space-x-1">
                                {/* <PencilIcon className="h-4 w-4" /> */}
                                <span>✏️ Edit Profile</span>
                            </Button>
                        </div>
                    )}
                </Card>

                {/* COLUMN 2: NEW FEATURES - Account Management */}
                <div className="space-y-8">
                    {/* NEW FEATURE 1: Two-Factor Authentication (2FA) */}
                    <Card title="Security: Two-Factor Authentication" className="shadow-lg p-6 border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-lg font-semibold">Status: 
                                    <span className={`ml-2 font-bold ${is2FAEnabled ? 'text-green-600' : 'text-red-500'}`}>
                                        {is2FAEnabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    {is2FAEnabled ? 'Your account is secured with 2FA.' : 'Add an extra layer of security.'}
                                </p>
                            </div>
                            <Button 
                                variant={is2FAEnabled ? "danger" : "primary"} 
                                onClick={toggle2FA}
                                className="ml-4"
                            >
                                {is2FAEnabled ? 'Disable' : 'Enable 2FA'}
                            </Button>
                        </div>
                    </Card>
                    
                    {/* NEW FEATURE 2: Recent Activity Log */}
                    <Card title="Recent Activity Log" className="shadow-lg p-6">
                        <div className="space-y-3">
                            {dummyActivityLog.map(log => (
                                <div key={log.id} className="border-b border-gray-100 pb-2 text-sm">
                                    <p className="font-medium text-gray-700">{log.action}</p>
                                    <p className="text-xs text-gray-500 flex justify-between">
                                        <span>{log.time}</span>
                                        <span className="text-gray-400">IP: {log.ip}</span>
                                    </p>
                                </div>
                            ))}
                        </div>
                        <Button variant="ghost" className="mt-4 text-indigo-600 hover:text-indigo-800 text-sm">
                            View Full Log
                        </Button>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}