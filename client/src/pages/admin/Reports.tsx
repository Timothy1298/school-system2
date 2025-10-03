import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

import { dummyTranscripts } from "../../lib/transcriptDb";
import { generateTranscriptPDF } from "../../utils/pdfUtils";
import { useState } from "react";
import { dummyExportJobs, DataExportJob } from "../../lib/exportJobsDb";
import { dummyGrades, dummyUsers } from "../../lib/dummyDb";

// Assuming a simplified Table component from the previous example
const Table = ({ columns, data, rowKey, className = "" }) => (
    <div className="overflow-x-auto">
        <table className={`min-w-full divide-y divide-gray-200 ${className}`}>
            <thead className="bg-gray-50">
                <tr>
                    {columns.map(col => (
                        <th key={col.key} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {col.label}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {data.map(item => (
                    <tr key={item[rowKey || 'id']}>
                        {columns.map(col => (
                            <td key={col.key} className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                                {col.render ? col.render(item) : item[col.key]}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);


export default function AdminReports() {
  // Original logic and state are preserved
  const [module, setModule] = useState("Grades");
  const [format, setFormat] = useState<DataExportJob["format"]>("csv");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [jobs, setJobs] = useState<DataExportJob[]>(dummyExportJobs);

  function toCSV(data: any[]): string {
    if (!data.length) return '';
    const keys = Object.keys(data[0]);
    const rows = [keys.join(",")];
    for (const row of data) {
      rows.push(keys.map(k => JSON.stringify(row[k] ?? "")).join(","));
    }
    return rows.join("\n");
  }

  function toJSON(data: any[]): string {
    return JSON.stringify(data, null, 2);
  }

  function getExportData(module: string) {
    if (module === "Grades") return dummyGrades;
    if (module === "Users") return dummyUsers;
    if (module === "Attendance") return [{ date: "2025-09-25", present: 28, absent: 2 }];
    return [];
  }

  async function handleExport(e: React.FormEvent) {
    e.preventDefault();
    const exportId = Date.now();
    const createdAt = new Date().toISOString();
    setJobs(j => [
      {
        id: exportId,
        userEmail: "admin1@school.com",
        module,
        format,
        status: "processing",
        createdAt,
      },
      ...j,
    ]);

    // Simulate async export (1s delay)
    setTimeout(() => {
      const data = getExportData(module);
      let fileContent = "";
      let fileName = "";
      if (format === "csv") {
        fileContent = toCSV(data);
        fileName = `${module.toLowerCase()}-${createdAt.slice(0,10)}.csv`;
      } else {
        fileContent = toJSON(data);
        fileName = `${module.toLowerCase()}-${createdAt.slice(0,10)}.json`;
      }
      // Create a blob and object URL for download
      const blob = new Blob([fileContent], { type: format === "csv" ? "text/csv" : "application/json" });
      const fileUrl = URL.createObjectURL(blob);
      setJobs(jobs => jobs.map(job =>
        job.id === exportId
          ? {
              ...job,
              status: "completed",
              completedAt: new Date().toISOString(),
              fileUrl,
            }
          : job
      ));
    }, 1000);
  }

  // --- RENDERING START ---
  return (
    <DashboardLayout role="admin">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">📊 Report & Data Management</h1>

      <div className="grid grid-cols-1 gap-8">
        {/* SECTION 1: Official Transcript Generation */}
        <Card title="Official Transcript Generation" className="shadow-lg">
          <Table
            rowKey="id"
            columns={[
              { label: "Student Name", key: "student" },
              { label: "Email", key: "email" },
              { 
                label: "GPA", 
                key: "gpa", 
                render: (t) => <span className="font-semibold text-indigo-700">{t.gpa}</span> // Highlight GPA
              },
              { 
                label: "Last Issued", 
                key: "issuedAt",
                render: (t) => new Date(t.issuedAt).toLocaleDateString()
              },
              { 
                label: "Action", 
                key: "actions",
                render: (t) => (
                    <Button 
                        variant="ghost" 
                        onClick={() => generateTranscriptPDF(t)}
                        className="text-indigo-600 hover:text-indigo-800"
                    >
                        Download PDF
                    </Button>
                )
              },
            ]}
            data={dummyTranscripts}
          />
        </Card>

        {/* SECTION 2: System Data Export */}
        <Card title="System Data Export" className="shadow-lg">
          
          {/* Export Form - Improved spacing and focus styling */}
          <form onSubmit={handleExport} className="flex flex-col gap-4 p-4 mb-6 border-b border-gray-100 md:flex-row md:items-end md:gap-3">
            <div className="flex-1 min-w-[120px]">
                <label className="text-xs font-semibold text-gray-500 block mb-1">Data Module</label>
                <select value={module} onChange={e => setModule(e.target.value)} 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                >
                    <option value="Grades">Grades</option>
                    <option value="Attendance">Attendance</option>
                    <option value="Users">Users</option>
                </select>
            </div>
            
            <div className="flex-1 min-w-[100px]">
                <label className="text-xs font-semibold text-gray-500 block mb-1">Format</label>
                <select value={format} onChange={e => setFormat(e.target.value as any)} 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                >
                    <option value="csv">CSV (.csv)</option>
                    <option value="json">JSON (.json)</option>
                </select>
            </div>

            <div className="flex-1 min-w-[140px]">
                <label className="text-xs font-semibold text-gray-500 block mb-1">Date Range (From)</label>
                <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                />
            </div>
            
            <div className="flex-1 min-w-[140px]">
                <label className="text-xs font-semibold text-gray-500 block mb-1">Date Range (To)</label>
                <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                />
            </div>
            
            <Button variant="primary" type="submit" className="md:mt-auto py-2.5 px-6">
                ✨ Start Export
            </Button>
          </form>

          {/* Export Job History Table */}
          <h3 className="text-lg font-semibold text-gray-700 mb-4 p-4 pt-0">Export Job History</h3>
          <Table
            rowKey="id"
            columns={[
              { label: "Module", key: "module" },
              { label: "Format", key: "format", render: (job) => job.format.toUpperCase() },
              { 
                label: "Status", 
                key: "status",
                render: (job) => {
                    const statusClass = 
                        job.status === "completed" ? "bg-green-100 text-green-800" :
                        job.status === "processing" ? "bg-yellow-100 text-yellow-800 animate-pulse" :
                        "bg-gray-100 text-gray-800";
                    return <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${statusClass}`}>{job.status.charAt(0).toUpperCase() + job.status.slice(1)}</span>;
                }
              },
              { label: "Created At", key: "createdAt", render: (job) => new Date(job.createdAt).toLocaleTimeString([], { year: '2-digit', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) },
              { label: "Completed At", key: "completedAt", render: (job) => job.completedAt ? new Date(job.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "-" },
              { 
                label: "Download", 
                key: "download",
                render: (job) => job.status === "completed" && job.fileUrl ? (
                    <a href={job.fileUrl} className="text-blue-600 hover:text-blue-800 font-medium underline" download>
                        Download
                    </a>
                ) : (
                    <span className="text-gray-400">-</span>
                )
              },
            ]}
            data={jobs}
            className="text-sm"
          />
        </Card>
      </div>
    </DashboardLayout>
  );
}