"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({ total: 0, upcoming: 0, completed: 0 });

  const user = JSON.parse(localStorage.getItem("user"));
  const patientId = user?.id;


  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/appointment/myappointments/${patientId}`
        );
        console.log("📋 My Appointments Response:", res.data);
        setAppointments(res.data);

        // calculate stats
        const total = res.data.length;
        const upcoming = res.data.filter((a) => a.status === "Booked").length;
        const completed = res.data.filter(
          (a) => a.status === "Completed"
        ).length;

        setStats({ total, upcoming, completed });
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    if (patientId) fetchAppointments();
  }, [patientId]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-8 text-gray-800">
        Welcome, {user?.name}
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card title="Total Appointments" value={stats.total} color="blue" />
        <Card title="Upcoming" value={stats.upcoming} color="green" />
        <Card title="Completed" value={stats.completed} color="purple" />
      </div>

      {/* Appointment List */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          My Appointments
        </h2>

        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center">No appointments yet.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="py-2 px-4 text-left">Doctor</th>
                <th className="py-2 px-4 text-left">Specialization</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Time</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a._id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">
                    {a.doctorId?.userId?.name || a.doctorId?.name || "Dr. Unknown"}
                  </td>
                  <td className="py-2 px-4">
                    {a.doctorId?.specialization || "N/A"}
                  </td>

                  <td className="py-2 px-4">
                    {new Date(a.appointmentDate).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4">{a.appointmentTime}</td>
                  <td
                    className={`py-2 px-4 font-medium ${a.status === "Booked"
                        ? "text-blue-600"
                        : a.status === "Completed"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                  >
                    {a.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Book Appointment Button
      <div className="mt-6 text-center">
        <button
          onClick={() => (window.location.href = "/bookappointment")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          + Book New Appointment
        </button>
      </div> */}
    </div>
  );
}

// ✅ Small Reusable Card Component
function Card({ title, value, color }) {
  const colors = {
    blue: "border-blue-600 text-blue-700",
    green: "border-green-600 text-green-700",
    purple: "border-purple-600 text-purple-700",
  };

  return (
    <div
      className={`bg-white shadow-md rounded-xl p-5 border-t-4 ${colors[color]
        }`}
    >
      <h2 className="text-gray-700 font-semibold">{title}</h2>
      <p className={`text-3xl font-bold ${colors[color].split(" ")[1]}`}>
        {value}
      </p>
    </div>
  );
}
