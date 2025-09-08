// src/App.jsx
import React, { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [marks, setMarks] = useState(["", "", "", "", ""]);
  const [editIndex, setEditIndex] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [divisionFilter, setDivisionFilter] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const [buttonClicked, setButtonClicked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age || marks.some((m) => m === "")) {
      alert("Please fill all fields.");
      return;
    }

    const total = marks.reduce((acc, val) => acc + parseFloat(val), 0);
    const percentage = total / 5;
    let division = "Fail";
    if (percentage >= 60) division = "First";
    else if (percentage >= 45) division = "Second";
    else if (percentage >= 35) division = "Third";

    const newStudent = { name, age, marks, percentage, division };

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = newStudent;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, newStudent]);
    }

    setName("");
    setAge("");
    setMarks(["", "", "", "", ""]);
    setButtonClicked(true);
    setTimeout(() => setButtonClicked(false), 1500); // revert color after 1.5s
  };

  const handleEdit = (index) => {
    const s = students[index];
    setName(s.name);
    setAge(s.age);
    setMarks(s.marks);
    setEditIndex(index);
  };

  const handleDelete = () => {
    const updated = students.filter((_, i) => i !== deleteIndex);
    setStudents(updated);
    setDeleteIndex(null);
    setShowModal(false);
  };

  const filteredStudents = students.filter((s) => {
    const matchesName = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDivision = divisionFilter ? s.division === divisionFilter : true;
    return matchesName && matchesDivision;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Student Data Entry
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          {marks.map((m, i) => (
            <input
              key={i}
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              placeholder={`Marks ${i + 1}`}
              type="number"
              value={m}
              onChange={(e) => {
                const newMarks = [...marks];
                newMarks[i] = e.target.value;
                setMarks(newMarks);
              }}
            />
          ))}
          <button
            type="submit"
            className={`col-span-1 md:col-span-2 py-2 rounded-lg font-semibold shadow-md transition-colors duration-300
              ${
                buttonClicked
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
          >
            {editIndex !== null ? "Update Student" : "Add Student"}
          </button>
        </form>

        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            className="border rounded-lg p-2 flex-1 focus:ring-2 focus:ring-blue-500"
            placeholder="Search by Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
            value={divisionFilter}
            onChange={(e) => setDivisionFilter(e.target.value)}
          >
            <option value="">All Divisions</option>
            <option value="First">First</option>
            <option value="Second">Second</option>
            <option value="Third">Third</option>
            <option value="Fail">Fail</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 border-collapse rounded-lg shadow-sm">
            <thead>
              <tr className="bg-blue-200 text-blue-900">
                <th className="p-2 border border-gray-300">Name</th>
                <th className="p-2 border border-gray-300">Age</th>
                <th className="p-2 border border-gray-300">Percentage</th>
                <th className="p-2 border border-gray-300">Division</th>
                <th className="p-2 border border-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center text-gray-500 p-4 border border-gray-300"
                  >
                    No students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s, i) => (
                  <tr
                    key={i}
                    className="even:bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <td className="p-2 border border-gray-300">{s.name}</td>
                    <td className="p-2 border border-gray-300">{s.age}</td>
                    <td className="p-2 border border-gray-300">
                      {s.percentage.toFixed(2)}%
                    </td>
                    <td className="p-2 border border-gray-300">{s.division}</td>
                    <td className="p-2 border border-gray-300 space-x-2">
                      <button
                        onClick={() => handleEdit(i)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setDeleteIndex(i);
                          setShowModal(true);
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
            
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <p className="mb-4 text-lg font-semibold text-gray-700">
              Are you sure you want to delete this student?
            </p>
            <div className="space-x-4">
              <button
                onClick={handleDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
