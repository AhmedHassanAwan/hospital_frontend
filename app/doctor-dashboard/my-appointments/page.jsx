
"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [caseNote, setCaseNote] = useState("");
  const [showModal, setShowModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const doctorId = user?.doctorId || user?._id;

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/appointment/doctor/${doctorId}`
        );
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching doctor appointments:", err);
      }
    };
    if (doctorId) fetchAppointments();
  }, [doctorId]);


  const handleAddCaseNote = (id) => {
    setSelectedAppointment(id);
    setShowModal(true);
  };

  const handleSaveCaseNote = async () => {
    if (!caseNote) return alert("Please enter case note first");

    try {
      const res = await axios.put(
        `http://localhost:5000/appointment/appointment/${selectedAppointment}/casenote`,
        { caseNotes: caseNote }
      );

      alert(" Case  saved successfully!");
      setShowModal(false);
      setCaseNote("");
    } catch (err) {
      console.error("Error saving case note:", err);
      alert(" Error saving case note");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">
        Welcome, {user?.name || "Doctor"} 
      </h1>

      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          My Appointments
        </h2>

        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No appointments yet.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="py-2 px-4 text-left">#</th>
                <th className="py-2 px-4 text-left">Patient</th>
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Time</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a, index) => (
                <tr key={a._id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{a.patientId?.name}</td>
                  <td className="py-2 px-4">{a.patientId?.email}</td>
                  <td className="py-2 px-4">
                    {new Date(a.appointmentDate).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4">{a.appointmentTime}</td>
                  <td className="py-2 px-4">{a.status}</td>
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => handleAddCaseNote(a._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
                    >
                      Add Case Note
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Add Case Note
            </h3>
            <textarea
              className="w-full border rounded-lg p-2 mb-4 h-24"
              placeholder="Enter case details..."
              value={caseNote}
              onChange={(e) => setCaseNote(e.target.value)}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCaseNote}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
