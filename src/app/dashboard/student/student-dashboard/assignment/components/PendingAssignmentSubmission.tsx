"use client";
import { useState } from "react";
import { CalendarDays, Upload, FileText, User, Users, X } from "lucide-react";

// 🔵 Helper: Convert YYYY-MM-DD → DD-MM-YYYY
const formatDateBD = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB"); // DD/MM/YYYY
};

export default function PendingAssignment() {
  const [files, setFiles] = useState<File[]>([]);
  const [formValues, setFormValues] = useState({
    studentName: "",
    rollNumber: "",
    classValue: "",
    sectionValue: "",
    subject: "",
    description: "",
  });
  const [sectionOptions, setSectionOptions] = useState<string[]>([]);
  const [errors, setErrors] = useState<any>({});

  const assignments = [
    { id: 1, title: "Math Assignment", subject: "Mathematics", startDate: "2025-12-02", endDate: "2025-12-05", description: "Complete Algebra Chapter 4 exercises." },
    { id: 2, title: "Bangla Essay", subject: "Bangla", startDate: "2025-12-03", endDate: "2025-12-08", description: "Write an essay on 'Amar School'." },
    { id: 3, title: "English Assignment", subject: "English", startDate: "2025-12-01", endDate: "2025-12-04", description: "Write summary of Lesson 7." },
  ];

  const today = new Date();

  // ✅ File handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
    const maxSize = 5 * 1024 * 1024;

    const validFiles: File[] = [];
    for (let i = 0; i < selectedFiles.length; i++) {
      const f = selectedFiles[i];
      if (!allowedTypes.includes(f.type)) {
        alert(`File ${f.name} is invalid. Only PDF, JPG, PNG allowed.`);
        continue;
      }
      if (f.size > maxSize) {
        alert(`File ${f.name} is too large. Max 5MB.`);
        continue;
      }
      validFiles.push(f);
    }

    if (validFiles.length) setFiles(prev => [...prev, ...validFiles]);
    e.target.value = "";
  };

  const removeFile = (index: number) => setFiles(prev => prev.filter((_, i) => i !== index));

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setFormValues({ ...formValues, classValue: val, sectionValue: "" });

    if (+val >= 1 && +val <= 8) setSectionOptions(["A", "B"]);
    else if (+val >= 9 && +val <= 12) setSectionOptions(["Science", "Commerce", "Arts"]);
    else setSectionOptions([]);
  };

  const handleSubmit = () => {
    const newErrors: any = {};
    // Student Name: min 3 chars, no numbers
    if (!formValues.studentName || formValues.studentName.trim().length < 3)
      newErrors.studentName = "Student Name must be at least 3 characters";
    else if (/\d/.test(formValues.studentName))
      newErrors.studentName = "Student Name cannot contain numbers";    if (!formValues.rollNumber) {
  newErrors.rollNumber = "Roll Number required";
} else if (!/^\d+$/.test(formValues.rollNumber)) {
  newErrors.rollNumber = "Roll Number must be an integer";
}
    if (!formValues.classValue) newErrors.classValue = "Class required";
    if (!formValues.sectionValue) newErrors.sectionValue = "Section required";
    if (!formValues.subject) newErrors.subject = "Subject required";
    if (!formValues.description) newErrors.description = "Description required";
    if (files.length === 0) newErrors.files = "At least one file required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-6 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-6">

        {/* Assignment Slider */}
        <div className="p-6 bg-white rounded-2xl shadow-lg border">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">📚 Pending Assignments</h2>
          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-blue-300">
            {assignments.map(a => {
              const isLate = today > new Date(a.endDate);
              return (
                <div key={a.id} className="min-w-[260px] p-4 bg-blue-50 rounded-xl shadow-sm border hover:shadow-md transition">
                  <h3 className="text-lg font-semibold text-blue-600">{a.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">Subject: {a.subject}</p>
                  <p className="text-gray-700 mt-2 text-sm">{a.description}</p>
                  <p className="text-gray-700 text-sm mt-2 flex items-center gap-1">
                    <CalendarDays size={16} /> Start: {formatDateBD(a.startDate)}
                  </p>
                  <p className="text-gray-700 text-sm flex items-center gap-1">
                    <CalendarDays size={16} /> End: {formatDateBD(a.endDate)}
                  </p>
                  <span className={`mt-3 inline-block px-3 py-1 text-xs rounded-xl ${isLate ? "bg-red-200 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {isLate ? "Late" : "Pending"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Submission Form */}
        <div className="p-6 bg-white rounded-2xl shadow-lg border">
          <h2 className="text-xl font-semibold mb-4 text-blue-600 flex items-center gap-2">
            <FileText size={20} /> Assignment Submission Form
          </h2>

          <div className="grid grid-cols-1 gap-4">

            {/* Student Name */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 border p-3 rounded-xl bg-gray-50">
                <User size={18} className="text-blue-500" />
                <input
                  type="text"
                  placeholder="Student Name"
                  value={formValues.studentName}
                  onChange={(e) => setFormValues({ ...formValues, studentName: e.target.value })}
                  className="bg-transparent w-full outline-none"
                />
              </div>
              {errors.studentName && <p className="text-red-600 text-sm mt-1">{errors.studentName}</p>}
            </div>

            {/* Roll Number */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 border p-3 rounded-xl bg-gray-50">
                <Users size={18} className="text-blue-500" />
                <input
                  type="text"
                  placeholder="Roll Number"
                  value={formValues.rollNumber}
                  onChange={(e) => setFormValues({ ...formValues, rollNumber: e.target.value })}
                  className="bg-transparent w-full outline-none"
                />
              </div>
              {errors.rollNumber && <p className="text-red-600 text-sm mt-1">{errors.rollNumber}</p>}
            </div>

            {/* Class & Section */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <select
                  value={formValues.classValue}
                  onChange={handleClassChange}
                  className="border p-3 rounded-xl bg-gray-50"
                >
                  <option value="">Select Class</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                {errors.classValue && <p className="text-red-600 text-sm mt-1">{errors.classValue}</p>}
              </div>

              <div className="flex flex-col">
                <select
                  value={formValues.sectionValue}
                  onChange={(e) => setFormValues({ ...formValues, sectionValue: e.target.value })}
                  className="border p-3 rounded-xl bg-gray-50"
                  disabled={sectionOptions.length === 0}
                >
                  <option value="">Select Section</option>
                  {sectionOptions.map((sec) => <option key={sec} value={sec}>{sec}</option>)}
                </select>
                {errors.sectionValue && <p className="text-red-600 text-sm mt-1">{errors.sectionValue}</p>}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col">
              <select
                value={formValues.subject}
                onChange={(e) => setFormValues({ ...formValues, subject: e.target.value })}
                className="border p-3 rounded-xl bg-gray-50"
              >
                <option value="">Select Subject</option>
                <option>Math</option>
                <option>Bangla</option>
                <option>English</option>
                <option>Science</option>
              </select>
              {errors.subject && <p className="text-red-600 text-sm mt-1">{errors.subject}</p>}
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <textarea
                placeholder="Assignment Description"
                value={formValues.description}
                onChange={(e) => setFormValues({ ...formValues, description: e.target.value })}
                className="border p-3 rounded-xl bg-gray-50"
                rows={4}
              />
              {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
            </div>

            {/* File Upload */}
            <div className="flex flex-col">
              <label className="border p-4 rounded-xl bg-gray-50 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Upload className="text-blue-600" />
                  <span>Upload Assignment File(s)</span>
                </div>
                <input type="file" className="hidden" multiple onChange={handleFileChange} />
              </label>
              {errors.files && <p className="text-red-600 text-sm mt-1">{errors.files}</p>}
            </div>

            {/* File List */}
            {files.length > 0 && (
              <div className="flex flex-col gap-3 mt-2">
                {files.map((f, idx) => {
                  const fileExt = f.name.split(".").pop()?.toLowerCase() || "";
                  const fileIcon = fileExt === "pdf" ? "📄" : ["jpg", "jpeg", "png"].includes(fileExt) ? "🖼️" : "📁";

                  return (
                    <div key={idx} className="flex items-center justify-between p-2 pl-3 pr-3 rounded-xl bg-white border shadow-sm hover:shadow-md transition">
                      <div className="flex items-center gap-2 truncate">
                        <span className="text-lg">{fileIcon}</span>
                        <span className="truncate">{f.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Submit Assignment
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
