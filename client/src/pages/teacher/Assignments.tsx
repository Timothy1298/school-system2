import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card"; // Added Card component for stats
import { useState } from "react";
import { dummyAssignments, dummyCourses, dummyUsers } from "../../lib/dummyDb";
import { useAuth } from "../../context/AuthContext";

type Assignment = typeof dummyAssignments[number] & { status: 'Draft' | 'Published' }; // Updated type to include status

export default function TeacherAssignments() {
    const { user } = useAuth();
    const teacherUser = dummyUsers.find(u => u.role === "teacher" && u.email === user?.email);
    const myCourses = teacherUser ? dummyCourses.filter(c => c.teacher === teacherUser.name) : [];
    
    // Initialize assignments with a default 'Published' status for existing items
    const [assignments, setAssignments] = useState<Assignment[]>(
        dummyAssignments
            .filter(a => myCourses.some(c => c.name === a.course))
            .map(a => ({ ...a, status: 'Published' })) // Default existing to Published
    );
    
    const [modalOpen, setModalOpen] = useState(false);
    const [editIdx, setEditIdx] = useState<number | null>(null);
    const [form, setForm] = useState({ title: "", course: myCourses[0]?.name || "", due: "", status: 'Draft' as 'Draft' | 'Published' }); // Added status to form

    // --- Original Logic (Preserved) ---
    function openAdd() {
        setForm({ title: "", course: myCourses[0]?.name || "", due: "", status: 'Draft' });
        setEditIdx(null);
        setModalOpen(true);
    }
    function openEdit(idx: number) {
        const a = assignments[idx];
        setForm({ title: a.title, course: a.course, due: a.due, status: a.status }); // Load existing status
        setEditIdx(idx);
        setModalOpen(true);
    }
    function closeModal() {
        setModalOpen(false);
        setEditIdx(null);
    }
    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    }
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!form.title || !form.course || !form.due) {
            alert("Title, Course, and Due Date are required.");
            return;
        }
        if (assignments.some((a, i) => a.title === form.title && i !== editIdx)) {
            alert("Assignment title must be unique.");
            return;
        }
        const newAssignment: Assignment = { id: editIdx !== null ? assignments[editIdx].id : Date.now(), ...form };
        if (editIdx !== null) {
            setAssignments(assignments.map((a, i) => i === editIdx ? newAssignment : a));
        } else {
            setAssignments([newAssignment, ...assignments]); // Add new assignments to the top
        }
        closeModal();
    }
    function handleDelete(idx: number) {
        if (window.confirm("Are you sure you want to delete this assignment?")) {
            setAssignments(assignments.filter((_, i) => i !== idx));
        }
    }
    // --- END Original Logic ---

    // --- NEW FEATURE 1: Quick Stats Calculation ---
    const totalAssignments = assignments.length;
    const publishedCount = assignments.filter(a => a.status === 'Published').length;
    const draftCount = totalAssignments - publishedCount;
    const upcomingCount = assignments.filter(a => a.status === 'Published' && new Date(a.due) > new Date()).length;

    // --- NEW FEATURE 2: Status Toggle/Render ---
    const toggleStatus = (idx: number) => {
        setAssignments(assignments.map((a, i) => 
            i === idx ? { ...a, status: a.status === 'Draft' ? 'Published' : 'Draft' } : a
        ));
    };

    const StatusBadge = ({ status }: { status: 'Draft' | 'Published' }) => {
        const base = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ";
        if (status === 'Published') {
            return <span className={base + "bg-indigo-100 text-indigo-800"}>✅ Published</span>;
        }
        return <span className={base + "bg-gray-100 text-gray-600"}>📝 Draft</span>;
    };

    return (
        <DashboardLayout role="teacher">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6">📚 Assignment Manager</h1>

            {/* NEW FEATURE 1: Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <Card className="bg-white shadow-md rounded-lg p-5 border-l-4 border-indigo-500">
                    <p className="text-sm font-medium text-gray-500">Total</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{totalAssignments}</p>
                </Card>
                <Card className="bg-white shadow-md rounded-lg p-5 border-l-4 border-green-500">
                    <p className="text-sm font-medium text-gray-500">Published</p>
                    <p className="text-3xl font-bold text-green-700 mt-1">{publishedCount}</p>
                </Card>
                <Card className="bg-white shadow-md rounded-lg p-5 border-l-4 border-gray-400">
                    <p className="text-sm font-medium text-gray-500">Drafts</p>
                    <p className="text-3xl font-bold text-gray-700 mt-1">{draftCount}</p>
                </Card>
                <Card className="bg-white shadow-md rounded-lg p-5 border-l-4 border-yellow-500">
                    <p className="text-sm font-medium text-gray-500">Upcoming</p>
                    <p className="text-3xl font-bold text-yellow-700 mt-1">{upcomingCount}</p>
                </Card>
            </div>
            
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-700">My Assignments</h2>
                <Button variant="primary" onClick={openAdd} className="px-5 py-2.5 shadow-md">
                    + New Assignment
                </Button>
            </div>
            
            {/* Assignment Table - Restyled */}
            <Table
                columns={[
                    { key: "title", label: "Title", sortable: true }, 
                    { key: "course", label: "Course", sortable: true }, 
                    { key: "due", label: "Due Date", sortable: true }, 
                    { key: "status", label: "Status" }, // New Status Column
                    { key: "actions", label: "Actions" }
                ]}
                data={assignments.map((a, idx) => ({
                    ...a,
                    // Format Due Date for better readability
                    due: new Date(a.due).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    
                    // Render the Status Badge
                    status: <StatusBadge status={a.status} />,
                    
                    actions: (
                        <div className="flex gap-2">
                            {/* Toggle Status Button */}
                            <Button variant="secondary" size="sm" onClick={() => toggleStatus(idx)} className="text-xs">
                                {a.status === 'Draft' ? 'Publish' : 'Draft'}
                            </Button>
                            
                            <Button variant="ghost" size="sm" onClick={() => openEdit(idx)} className="text-indigo-600 hover:text-indigo-800 text-xs">
                                Edit
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => handleDelete(idx)} className="text-xs">
                                Delete
                            </Button>
                        </div>
                    ),
                }))}
                className="text-sm border border-gray-200 rounded-lg" // Added styling to the table itself
            />

            {/* Modal for Add/Edit - Restyled */}
            {modalOpen && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300">
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg transform scale-100 transition-transform duration-300">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-6 border-b pb-2">
                            {editIdx !== null ? "✏️ Edit Assignment" : "➕ Add New Assignment"}
                        </h2>
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            {/* Input: Title */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Assignment Title</label>
                                <input 
                                    name="title" 
                                    value={form.title} 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500 transition" 
                                    placeholder="e.g., Chapter 5 Review Questions"
                                />
                            </div>
                            
                            {/* Input: Course */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Course</label>
                                <select 
                                    name="course" 
                                    value={form.course} 
                                    onChange={handleChange} 
                                    className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 appearance-none focus:ring-indigo-500 focus:border-indigo-500 transition"
                                >
                                    {myCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                </select>
                            </div>
                            
                            {/* Input: Due Date */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Due Date</label>
                                <input 
                                    name="due" 
                                    type="date" 
                                    value={form.due} 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500 transition" 
                                />
                            </div>

                            {/* Input: Status (NEW FEATURE) */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
                                <select 
                                    name="status" 
                                    value={form.status} 
                                    onChange={handleChange} 
                                    className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 appearance-none focus:ring-indigo-500 focus:border-indigo-500 transition"
                                >
                                    <option value="Draft">Draft (Not visible to students)</option>
                                    <option value="Published">Published (Visible to students)</option>
                                </select>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3 justify-end pt-2">
                                <Button variant="secondary" type="button" onClick={closeModal} className="px-4 py-2">
                                    Cancel
                                </Button>
                                <Button variant="primary" type="submit" className="px-4 py-2">
                                    {editIdx !== null ? "Update Assignment" : "Create Assignment"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}