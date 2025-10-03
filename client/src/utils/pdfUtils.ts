import jsPDF from "jspdf";
import "jspdf-autotable";
import { Transcript } from "../lib/transcriptDb";

export function generateTranscriptPDF(transcript: Transcript) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Official Academic Transcript", 14, 18);
  doc.setFontSize(12);
  doc.text(`Student: ${transcript.student}`, 14, 30);
  doc.text(`Email: ${transcript.email}`, 14, 38);
  doc.text(`GPA: ${transcript.gpa}`, 14, 46);
  doc.text(`Issued: ${new Date(transcript.issuedAt).toLocaleString()}`, 14, 54);

  // Table of courses
  (doc as any).autoTable({
    startY: 62,
    head: [["Course", "Grade"]],
    body: transcript.courses.map(c => [c.name, c.grade]),
    theme: "grid",
    headStyles: { fillColor: [44, 62, 80] },
    styles: { fontSize: 12 },
  });

  doc.save(`Transcript-${transcript.student.replace(/\s/g, "_")}.pdf`);
}
