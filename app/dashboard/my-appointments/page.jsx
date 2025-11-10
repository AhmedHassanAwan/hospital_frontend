"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaUserMd, FaCalendarAlt, FaClock, FaTimesCircle } from "react-icons/fa";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [patientId, setPatientId] = useState(null);


  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setPatientId(parsed._id || parsed.id);
      } else {
        console.warn("⚠️ No logged-in user found!");
      }
    }
  }, []);


  const fetchAppointments = async () => {
    if (!patientId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/appointment/myappointments/${patientId}`
      );
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };


  const cancelAppointment = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      await axios.put(`http://localhost:5000/appointment/${id}`, {
        status: "Cancelled",
      });
      fetchAppointments();
    } catch (err) {
      console.error("Cancel error:", err);
    }
  };


  useEffect(() => {
    if (patientId) fetchAppointments();
  }, [patientId]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading appointments...
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        My Appointments 🗓️
      </h1>

      {appointments.length === 0 ? (
        <div className="text-center text-gray-500 mt-10 text-lg">
          No appointments found 😕
        </div>
      ) : (
        <div className="overflow-x-auto shadow-lg border border-gray-200 rounded-2xl bg-white">
          <table className="w-full text-sm md:text-base">
            <thead className="bg-blue-600 text-white">
              <tr className="text-center">
                <th className="p-3 w-[20%]">Doctor</th>
                <th className="p-3 w-[20%]">Specialization</th>
                <th className="p-3 w-[20%]">Date</th>
                <th className="p-3 w-[15%]">Time</th>
                <th className="p-3 w-[15%]">Status</th>
                <th className="p-3 w-[10%]">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a, i) => (
                <tr
                  key={a._id || i}
                  className="border-b hover:bg-gray-50 text-center"
                >
                  <td className="p-3 flex items-center gap-2 justify-center">
                    <FaUserMd className="text-blue-500" />
                    {a.doctorId?.name || "Dr. Unknown"}
                  </td>
                  <td className="p-3">{a.doctorId?.specialization}</td>
                  <td className="p-3">
                    <div className="flex flex-col items-center">
                      <span className="flex items-center gap-1 text-gray-700">
                        <FaCalendarAlt className="text-green-500" />
                        {new Date(a.appointmentDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="flex items-center justify-center gap-1 text-gray-700">
                      <FaClock className="text-yellow-500" />
                      {a.appointmentTime}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        a.status === "Booked"
                          ? "bg-green-100 text-green-700"
                          : a.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {a.status === "Cancelled" ? (
                      <span className="text-gray-400 text-sm">—</span>
                    ) : (
                      <button
                        onClick={() => cancelAppointment(a._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md flex items-center gap-1 justify-center mx-auto text-sm"
                      >
                        <FaTimesCircle /> Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


