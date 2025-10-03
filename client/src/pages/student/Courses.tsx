import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { dummyCourses } from "../../lib/dummyDb";
import { dummyUnits } from "../../lib/dummyUnits";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../../components/ui/Loader";

export default function StudentCourses() {
  const { user } = useAuth();
  // Dummy timetable
  const timetable = [
    { day: "Mon", time: "9:00-10:30", course: "Math 101" },
    { day: "Tue", time: "11:00-12:30", course: "History 201" },
    { day: "Wed", time: "9:00-10:30", course: "Physics 301" },
    { day: "Thu", time: "11:00-12:30", course: "Math 101" },
    { day: "Fri", time: "9:00-10:30", course: "History 201" },
  ];

  // Dummy materials/announcements with real PDF links
  const materials: Record<string, { name: string; url: string }[]> = {
    "Math 101": [
      { name: "Algebra Notes.pdf", url: "https://www.math.tamu.edu/~yvorobey/AlgebraNotes.pdf" },
      { name: "Lecture Slides.pptx", url: "https://www.slideshare.net/secret/lecture-math" }
    ],
    "History 201": [
      { name: "WWII Essay Guidelines.pdf", url: "https://www.history.ac.uk/sites/default/files/WWII_Essay_Guidelines.pdf" },
      { name: "Lecture Slides.pptx", url: "https://www.slideshare.net/secret/lecture-history" }
    ],
    "Physics 301": [
      { name: "Lab Manual.pdf", url: "https://www.physics.ox.ac.uk/sites/default/files/2021-09/PhysicsLabManual.pdf" },
      { name: "Lecture Slides.pptx", url: "https://www.slideshare.net/secret/lecture-physics" }
    ],
  };
  const announcements: Record<string, string[]> = {
    "Math 101": ["Midterm next week", "Homework due Friday"],
    "History 201": ["Essay submission deadline extended"],
    "Physics 301": ["Lab safety session tomorrow"],
  };

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogCourse, setDialogCourse] = useState<any>(null);
  const [loadingDialog, setLoadingDialog] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [courses, setCourses] = useState(dummyCourses);
  // Registration dialog state
  const [regDialogOpen, setRegDialogOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(1);
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [selectedUnits, setSelectedUnits] = useState<number[]>([]);
  const [regError, setRegError] = useState<string | null>(null);
  const [regSuccess, setRegSuccess] = useState<string | null>(null);
  // Simulate fee and GPA (replace with real logic later)
  const feeCleared = true; // TODO: replace with real fee check
  const prevGPA = 3.2; // TODO: replace with real GPA check

  // Register course logic
  function handleRegisterCourse() {
    setRegDialogOpen(true);
    setRegError(null);
    setRegSuccess(null);
    setSelectedUnits([]);
    setSelectedYear(1);
    setSelectedSemester(1);
  }

  // Registration logic
  function handleUnitRegister() {
    setRegistering(true);
    setRegError(null);
    setTimeout(() => {
      // Requirements: fee cleared, GPA met, not already registered
      if (!feeCleared) {
        setRegError("You must clear your semester fee before registering units.");
        setRegistering(false);
        return;
      }
      // Check GPA requirement for all selected units
      const unitsToRegister = dummyUnits.filter(u => selectedUnits.includes(u.id));
      if (unitsToRegister.some(u => prevGPA < u.gpaRequired)) {
        setRegError("You do not meet the GPA requirement for one or more selected units.");
        setRegistering(false);
        return;
      }
      // Check if already registered
      if (user?.email && unitsToRegister.some(u => u.students.includes(user.email))) {
        setRegError("You have already registered one or more of these units.");
        setRegistering(false);
        return;
      }
      // Simulate registration: add student to unit's students array (in-memory only)
      unitsToRegister.forEach(u => {
        if (user?.email) {
          u.students.push(user.email);
        }
      });
      setRegSuccess("Registration successful!");
      setRegistering(false);
      setCourses(prev => [
        ...prev,
        ...unitsToRegister.map(u => ({
          id: u.id,
          name: u.name,
          teacher: u.teacher,
          enrolled: u.students.length,
        }))
      ]);
      // Close dialog after short delay
      setTimeout(() => {
        setRegDialogOpen(false);
        setRegSuccess(null);
        setSelectedUnits([]);
      }, 1200);
    }, 2000);
  }

  // View details logic
  function handleViewDetails(course: any) {
    setLoadingDialog(true);
    setDialogOpen(true);
    setTimeout(() => {
      setDialogCourse(course);
      setLoadingDialog(false);
    }, 3000);
  }

  return (
    <DashboardLayout role="student">
      {/* Page Header */}
      <h1 className="text-3xl font-extrabold mb-6 text-indigo-400 tracking-tight drop-shadow-lg">📚 My Courses</h1>

      {/* Action Button */}
      <div className="flex justify-end mb-8">
        <Button variant="primary" onClick={handleRegisterCourse}>
          Register New Course
        </Button>
      </div>

      {/* Registration Dialog */}
      {regDialogOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="w-full max-w-full relative overflow-x-auto">
            <h2 className="text-2xl font-bold text-indigo-400 mb-4">Register Units</h2>
            <form
              onSubmit={e => {
                e.preventDefault();
                handleUnitRegister();
              }}
              className="space-y-4"
            >
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Year</label>
                  <select
                    className="bg-gray-700 text-gray-100 rounded px-3 py-2"
                    value={selectedYear}
                    onChange={e => setSelectedYear(Number(e.target.value))}
                  >
                    {[1,2,3,4].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Semester</label>
                  <select
                    className="bg-gray-700 text-gray-100 rounded px-3 py-2"
                    value={selectedSemester}
                    onChange={e => setSelectedSemester(Number(e.target.value))}
                  >
                    {[1,2].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Available Units</label>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {dummyUnits.filter(u => u.year === selectedYear && u.semester === selectedSemester).map(u => {
                    const students: string[] = u.students as string[];
                    return (
                      <label key={u.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="accent-indigo-500"
                          checked={selectedUnits.includes(u.id)}
                          onChange={e => {
                            if (e.target.checked) setSelectedUnits(prev => [...prev, u.id]);
                            else setSelectedUnits(prev => prev.filter(id => id !== u.id));
                          }}
                          disabled={user?.email ? students.includes(user.email) : false}
                        />
                        <span className="text-gray-200">{u.name} <span className="text-xs text-gray-400">(Teacher: {u.teacher}, GPA: {u.gpaRequired})</span></span>
                        {user?.email && students.includes(user.email) && <span className="text-xs text-green-400 ml-2">Registered</span>}
                      </label>
                    );
                  })}
                </div>
              </div>
              {regError && <div className="text-red-500 text-sm font-semibold">{regError}</div>}
              {regSuccess && <div className="text-green-500 text-sm font-semibold">{regSuccess}</div>}
              <div className="flex gap-2 mt-4">
                <Button type="submit" variant="primary" loading={registering} disabled={selectedUnits.length === 0 || !!regSuccess}>
                  Register Selected Units
                </Button>
                <Button type="button" variant="secondary" onClick={() => setRegDialogOpen(false)}>
                  Close
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Courses Table */}
  <Card title="My Enrolled Courses" className="mb-10 w-full max-w-full overflow-x-auto">
        <div className="overflow-x-auto">
          <Table
            columns={[
              { key: "name", label: "Course", sortable: true },
              { key: "teacher", label: "Teacher", sortable: true },
              { key: "enrolled", label: "Enrolled", sortable: true },
              { key: "actions", label: "Actions" },
            ]}
            data={courses.map((c) => ({
              ...c,
              actions: (
                <Button variant="secondary" className="text-xs px-3 py-1" onClick={() => handleViewDetails(c)}>
                  View Details
                </Button>
              ),
            }))}
          />
        </div>
      </Card>

      {/* Timetable View */}
  <Card title="Weekly Timetable" className="mb-10 w-full max-w-full overflow-x-auto">
        <div className="overflow-x-auto">
          <Table
            columns={[
              { key: "day", label: "Day", sortable: true },
              { key: "time", label: "Time", sortable: true },
              { key: "course", label: "Course", sortable: true },
            ]}
            data={timetable}
          />
        </div>
      </Card>

      {/* Materials & Announcements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {courses.map(c => (
          <Card
            key={c.id}
            title={c.name}
            className="transform transition-transform hover:scale-105 duration-300"
          >
            <div className="mb-4">
              <span className="font-semibold text-gray-300 flex items-center mb-2">
                <span className="mr-2 text-indigo-400">📖</span> Materials:
              </span>
              <ul className="list-disc ml-5 text-sm mt-2 space-y-2">
                {materials[c.name]?.map((m, i) => (
                  <li key={i}>
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:underline font-medium"
                    >
                      {m.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-semibold text-gray-300 flex items-center mb-2">
                <span className="mr-2 text-yellow-400">📢</span> Announcements:
              </span>
              <ul className="list-disc ml-5 text-sm mt-2 space-y-2">
                {announcements[c.name]?.map((a: string, i: number) => (
                  <li key={i} className="font-medium text-gray-400">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      {/* Details Dialog */}
      {dialogOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 animate-fade-in-up">
          <Card className="w-full max-w-full relative overflow-x-auto">
            {loadingDialog ? (
              <div className="flex flex-col items-center justify-center h-40">
                <Spinner />
                <div className="mt-4 text-lg font-semibold text-indigo-400">Loading course details...</div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-indigo-400 mb-4">{dialogCourse.name}</h2>
                <div className="mb-2 text-base text-gray-300">Teacher: <span className="font-semibold">{dialogCourse.teacher}</span></div>
                <div className="mb-2 text-base text-green-400">Enrolled: <span className="font-semibold">{dialogCourse.enrolled}</span></div>
                <div className="mb-2 text-base text-gray-300">Course ID: <span className="font-semibold">{dialogCourse.id}</span></div>
                <Button variant="secondary" className="mt-6 w-full" onClick={() => setDialogOpen(false)}>Close</Button>
              </>
            )}
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
