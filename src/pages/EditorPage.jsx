import React, { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import CertificateTemplate from "../components/CertificateTemplate";
import studentsData from "../data/students.json";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function EditorPage() {
  const navigate = useNavigate();
  const certificateOptions = [
    "Certificate of Completion",
    "Certificate of Participation",
    "Certificate of Acknowledgement",
  ];

  const [title, setTitle] = useState("Certificate of Completion");
  const [body, setBody] = useState(
    "This is to certify that the following individual has successfully completed the course."
  );
  const [name, setName] = useState("John Doe");
  const [date, setDate] = useState("November 13, 2025");
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [tempSelected, setTempSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [cls, setCls] = useState("");
  const [sec, setSec] = useState("");
  const [logo, setLogo] = useState(null);

  const location = useLocation();
const selectedTheme = location.state?.theme || {};


  const certRef = useRef();
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setTempSelected(selectedStudents);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedStudents]);

  const toggleSelect = (student) => {
    if (tempSelected.some((s) => s.admNo === student.admNo)) {
      setTempSelected(tempSelected.filter((s) => s.admNo !== student.admNo));
    } else {
      setTempSelected([...tempSelected, student]);
    }
  };

  const filteredStudents = studentsData.filter(
    (s) =>
      (cls ? s.class === cls : true) &&
      (sec ? s.section === sec : true) &&
      (s.name.toLowerCase().includes(search.toLowerCase()) || s.admNo.includes(search))
  );

  const handleDownload = async () => {
    const zip = new JSZip();

    if (selectedStudents.length === 0) {
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "px", [canvas.width, canvas.height]);
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`${name}-certificate.pdf`);
      return;
    }

    for (const student of selectedStudents) {
      setName(student.name);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "px", [canvas.width, canvas.height]);
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      const pdfBlob = pdf.output("blob");
      zip.file(`${student.name}-certificate.pdf`, pdfBlob);
    }

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, "Certificates.zip");
    setName(selectedStudents[0]?.name || "John Doe");
  };

  const handleSelectClick = () => {
    setSelectedStudents(tempSelected);
    setDropdownOpen(false);
    if (tempSelected.length === 1) setName(tempSelected[0].name);
    else if (tempSelected.length > 1) setName(tempSelected.map((s) => s.name).join(", "));
    else setName("John Doe");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        🎓 Certificate Generator Dashboard
      </h1>
      <button
          onClick={() => navigate("/")}
          className="mb-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg 
             hover:bg-gray-300 transition shadow"
            >
            ⬅ Back to ThemeCard
            </button>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-1 flex flex-col relative">
          <div ref={dropdownRef} className="w-full">
            <button
              onClick={() => {
                setDropdownOpen(!dropdownOpen);
                setTempSelected(selectedStudents);
              }}
              className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium mb-2"
            >
               Select Students
            </button>

            {dropdownOpen && (
              <div className="absolute z-50 w-full bg-white border rounded-lg shadow-lg p-3 max-h-64 overflow-y-auto">
                <input
                  placeholder="Search by name or admission no"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border px-2 py-1 rounded mb-2"
                />
                <div className="flex mb-2 gap-2">
                  <select
                    value={cls}
                    onChange={(e) => setCls(e.target.value)}
                    className="border px-2 py-1 rounded"
                  >
                    <option value="">Class</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                  <select
                    value={sec}
                    onChange={(e) => setSec(e.target.value)}
                    className="border px-2 py-1 rounded"
                  >
                    <option value="">Section</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>

                <ul className="text-sm">
                  {filteredStudents.map((s) => (
                    <li key={s.admNo} className="flex items-center mb-1">
                      <input
                        type="checkbox"
                        checked={tempSelected.some((sel) => sel.admNo === s.admNo)}
                        onChange={() => toggleSelect(s)}
                        className="mr-2"
                      />
                      {s.admNo} — {s.name} (Class {s.class}-{s.section})
                    </li>
                  ))}
                </ul>

                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={() => setDropdownOpen(false)}
                    className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleSelectClick}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Select
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Selected Students */}
          {selectedStudents.length > 0 && (
            <div className="bg-white p-4 rounded-xl shadow-md mt-2">
              <h3 className="font-semibold mb-2">Selected Students:</h3>
              <ul className="text-sm">
                {selectedStudents.map((s) => (
                  <li key={s.admNo}>
                    {s.admNo} — {s.name} (Class {s.class}-{s.section})
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="bg-white p-6 rounded-2xl shadow-lg mt-4">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              ✏️ Edit Certificate Details
            </h2>

            <div className="space-y-5">
              {/* Logo */}
              <div>
                <label className="block text-gray-600 text-sm font-medium mb-1">
                  Certificate Logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogo(URL.createObjectURL(e.target.files[0]))}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                />
              </div> 

              {/* Certificate Type Dropdown + Custom */}
              <div>
                <label className="block text-gray-600 text-sm font-medium mb-1">
                  Certificate Type / Title
                </label>
                <select
                  value={certificateOptions.includes(title) ? title : "Custom"}
                  onChange={(e) => {
                    if (e.target.value === "Custom") setTitle("");
                    else setTitle(e.target.value);
                  }}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 mb-2"
                >
                  {certificateOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  <option value="Custom">Custom</option>
                </select>
                {!certificateOptions.includes(title) && (
                  <input
                    type="text"
                    placeholder="Enter custom certificate title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                  />
                )}
              </div>

              {/* Body */}
              <div>
                <label className="block text-gray-600 text-sm font-medium mb-1">
                  Certificate Body Text
                </label>
                <textarea
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 text-sm font-medium mb-1">
                  Student Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-gray-600 text-sm font-medium mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                onClick={handleDownload}
                className="mt-6 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-medium"
              >
                ⬇️ Download Certificate(s) (ZIP)
              </button>
            </div>
          </div>
        </div>

        { }
        <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center justify-center lg:col-span-2 overflow-auto">
          <CertificateTemplate
            ref={certRef}
            title={title}
            body={body}
            name={name}
            date={date}
            logo={logo}
            editable={true}
            theme={selectedTheme}
          />
        </div>
      </div>
    </div>
  );
}

export default EditorPage;
