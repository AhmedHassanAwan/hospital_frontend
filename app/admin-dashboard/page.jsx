"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUserMd, FaCalendarCheck, FaUsers, FaClipboardList } from "react-icons/fa";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    appointments: 0,
    patients: 0,
  });
  const [latestBookings, setLatestBookings] = useState([]);

  // ✅ Fetch counts + latest appointments
  const fetchDashboardData = async () => {
    try {
      const [doctorRes, appointmentRes, patientRes] = await Promise.all([
        axios.get("http://localhost:5000/doctor/alldoctor"),
        axios.get("http://localhost:5000/appointment/allappointment"),
        axios.get("http://localhost:5000/appointment/allappointment"),
      ]);

      setStats({
        doctors: doctorRes.data.length,
        appointments: appointmentRes.data.length,
        patients: patientRes.data.length,
      });

      // Latest 5 bookings (sorted newest first)
      const latest = [...appointmentRes.data]
        .sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate))
        .slice(0, 5);

      setLatestBookings(latest);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">
        Welcome Admin
      </h1>


      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-md rounded-xl p-5 flex items-center gap-4">
          <FaUserMd className="text-4xl text-blue-600" />
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Doctors</h2>
            <p className="text-2xl font-bold text-blue-700">{stats.doctors}</p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex items-center gap-4">
          <FaCalendarCheck className="text-4xl text-purple-600" />
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Appointments</h2>
            <p className="text-2xl font-bold text-purple-700">{stats.appointments}</p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex items-center gap-4">
          <FaUsers className="text-4xl text-green-600" />
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Patients</h2>
            <p className="text-2xl font-bold text-green-700">{stats.patients}</p>
          </div>
        </div>
      </div>

      {/* ✅ Latest Bookings */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
          <FaClipboardList className="text-blue-600" /> Latest Bookings
        </h2>

        <ul className="divide-y divide-gray-200">
          {latestBookings.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No recent appointments.
            </p>
          ) : (
            latestBookings.map((a) => (
              <li
                key={a._id}
                className="flex justify-between items-center py-3 px-2 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
                    alt="doctor"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-blue-700">
                      {a.doctorId?.userId?.name || "Dr. Unknown"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {a.doctorId?.specialization} – Booking on{" "}
                      {new Date(a.appointmentDate).toLocaleDateString()}
                    </p>

                  </div>
                </div>

                <span
                  className={`text-sm font-medium ${a.status === "Cancelled"
                    ? "text-red-600"
                    : a.status === "Completed"
                      ? "text-green-600"
                      : "text-blue-600"
                    }`}
                >
                  {a.status}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
