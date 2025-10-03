import DashboardLayout from "../../components/layout/DashboardLayout";
import Table from "../../components/ui/Table";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { dummyGrades } from "../../lib/dummyDb";
import { useMemo } from "react";

export default function StudentGrades() {
  // Dummy exam schedule
  const exams = [
    { course: "Math 101", date: "2025-10-10", type: "Midterm" },
    { course: "History 201", date: "2025-10-15", type: "Essay" },
    { course: "Physics 301", date: "2025-10-20", type: "Lab" },
  ];

  // GPA calculation
  const gpa = useMemo(() => {
    const gradeMap: Record<string, number> = { "A+": 4.0, "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "C-": 1.7, "D": 1.0, "F": 0 };
    const grades = dummyGrades.map(g => gradeMap[g.grade] ?? 0);
    return grades.length ? (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2) : "N/A";
  }, []);

  // Advanced GPA chart (horizontal bar)
  function GPAChart() {
    const gradeMap: Record<string, number> = { "A+": 4.0, "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "C-": 1.7, "D": 1.0, "F": 0 };

    return (
      <div className="flex flex-col gap-4 mt-4 w-full">
        {dummyGrades.map((g, i) => {
          const val = gradeMap[g.grade] ?? 0;
          const barWidth = (val / 4.0) * 100;
          const barColor = val >= 3.0 ? "bg-emerald-500" : val >= 2.0 ? "bg-yellow-500" : "bg-red-500";
          return (
            <div key={i} className="flex items-center gap-2 w-full min-w-0">
              <span className="text-sm font-semibold text-gray-400 min-w-[4rem] truncate">{g.course}</span>
              <div className="flex-1 h-6 bg-gray-700 rounded-full overflow-hidden min-w-0">
                <div
                  className={`h-full ${barColor} transition-all duration-700 ease-out rounded-full`}
                  style={{ width: `${barWidth}%`, minWidth: 0 }}
                ></div>
              </div>
              <span className="text-sm text-gray-300 font-bold w-12 text-right">{g.grade}</span>
            </div>
          );
        })}
      </div>
    );
  }

  // Download report card
  function handleDownload() {
    const text = dummyGrades.map(g => `${g.course}: ${g.grade}`).join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "report_card.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <DashboardLayout role="student">
      {/* Page Header */}
      <h1 className="text-3xl font-extrabold mb-6 text-indigo-400 tracking-tight drop-shadow-lg px-2 md:px-0">🎓 My Grades & Performance</h1>

      {/* Top Cards Section - Fluid Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 w-full max-w-full px-2 md:px-0">
        {/* GPA Card */}
        <Card title="Current GPA">
          <div className="text-4xl font-extrabold text-indigo-400 drop-shadow-md">{gpa}</div>
          <p className="text-sm text-gray-400 mt-2">Based on your completed courses.</p>
        </Card>
        {/* Download Card */}
        <Card title="Download Report">
          <p className="text-gray-400 mb-4 text-sm">Get a printable copy of your grades.</p>
          <Button variant="primary" onClick={handleDownload}>
            <span className="mr-2">📄</span> Download Report Card
          </Button>
        </Card>
        {/* Upcoming Exams Card */}
        <Card title="Upcoming Exams">
          <ul className="list-none space-y-3">
            {exams.map((e, i) => (
              <li key={i} className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 animate-pulse"></span>
                <span>
                  <span className="font-semibold">{e.course}</span> - {e.type}
                  <span className="text-gray-500 text-xs ml-2">({e.date})</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* GPA Visualization and Grades Table - Fluid Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-full px-2 md:px-0">
        {/* GPA Chart Card */}
        <Card title="GPA Visualization">
          <GPAChart />
        </Card>
        {/* Grades Table */}
        <Card title="My Grades">
          <div className="overflow-x-auto w-full">
            <Table<{ course: string; grade: string }>
              columns={[
                { key: "course", label: "Course", sortable: true },
                { key: "grade", label: "Grade", sortable: true },
              ]}
              data={dummyGrades}
            />
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
