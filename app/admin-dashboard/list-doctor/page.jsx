

"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [editDoctor, setEditDoctor] = useState(null);


  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/doctor/alldoctor");
      setDoctors(res.data || []);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      alert("Failed to fetch doctors.");
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await axios.delete(`http://localhost:5000/doctor/${id}`);
      setDoctors((prev) => prev.filter((doc) => doc._id !== id));
      alert("Doctor deleted successfully ✅");
    } catch (error) {
      console.error("Error deleting doctor:", error);
      alert("Failed to delete doctor!");
    }
  };


  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/doctor/${editDoctor._id}`,
        editDoctor
      );
      alert("Doctor updated successfully ✅");
      setEditDoctor(null);
      fetchDoctors();
    } catch (error) {
      console.error("Error updating doctor:", error);
      alert("Failed to update doctor!");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
        Manage Doctors 🩺
      </h2>

      {doctors.length === 0 ? (
        <p className="text-center text-gray-500 py-6">No doctors found</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Specialization</th>
                <th className="p-3 text-left">Experience</th>
                <th className="p-3 text-left">Fees</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doc, index) => (
                <tr
                  key={doc._id}
                  className="border-b hover:bg-gray-50 transition-all duration-200"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium text-gray-800">{doc.name}</td>
                  <td className="p-3">{doc.email}</td>
                  <td className="p-3">{doc.specialization}</td>
                  <td className="p-3">{doc.experience} yrs</td>
                  <td className="p-3">Rs. {doc.fees}</td>
                  <td className="p-3 text-center flex justify-center gap-3">
                    <button
                      onClick={() => setEditDoctor(doc)}
                      className="text-blue-600 hover:text-blue-800 transition"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => deleteDoctor(doc._id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

  
      {editDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-semibold text-center mb-4">
              Edit Doctor Details
            </h3>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={editDoctor.name}
                  onChange={(e) =>
                    setEditDoctor({ ...editDoctor, name: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Specialization
                </label>
                <input
                  type="text"
                  value={editDoctor.specialization}
                  onChange={(e) =>
                    setEditDoctor({
                      ...editDoctor,
                      specialization: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Experience (Years)
                </label>
                <input
                  type="number"
                  value={editDoctor.experience}
                  onChange={(e) =>
                    setEditDoctor({
                      ...editDoctor,
                      experience: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Fees</label>
                <input
                  type="number"
                  value={editDoctor.fees}
                  onChange={(e) =>
                    setEditDoctor({ ...editDoctor, fees: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>

              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={() => setEditDoctor(null)}
                  className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorList;

