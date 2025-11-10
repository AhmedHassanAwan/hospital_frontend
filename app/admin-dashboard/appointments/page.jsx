"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaUser, FaUserMd, FaCalendarAlt, FaClock, FaCheckCircle, FaTimesCircle, } from "react-icons/fa";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/appointment/allappointment");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/appointment/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading appointments...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        All Appointments (Admin Panel)
      </h1>

      {appointments.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">No appointments yet 😕</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-lg rounded-xl text-sm">
            <thead>
              <tr className="bg-blue-600 text-white text-left">
                <th className="p-3 w-[5%]">#</th>
                <th className="p-3 w-[20%]">Patient</th>
                <th className="p-3 w-[20%]">Doctor</th>
                <th className="p-3 w-[15%]">Date</th>
                <th className="p-3 w-[10%]">Time</th>
                <th className="p-3 w-[15%]">Status</th>
                <th className="p-3 w-[15%]">Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((a, i) => (
                <tr
                  key={a._id}
                  className="border-b hover:bg-gray-50 transition duration-200 text-gray-800"
                >
                  <td className="p-3 text-gray-600">{i + 1}</td>

             
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-green-500" />
                      <span className="font-medium">{a.patientId?.name || "Unknown"}</span>
                    </div>
                  </td>

   
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <FaUserMd className="text-blue-500" />
                      <span> {a.doctorId?.userId?.name || "Dr. Unknown"}</span>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-yellow-500" />
                      <span>
                        {a.appointmentDate
                          ? new Date(a.appointmentDate).toLocaleDateString()
                          : "—"}
                      </span>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <FaClock className="text-gray-600" />
                      <span>
                        {a.appointmentDate
                          ? new Date(a.appointmentDate).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                          : "—"}
                      </span>
                    </div>
                  </td>

          
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${a.status === "Booked"
                          ? "bg-green-100 text-green-700"
                          : a.status === "Cancelled"
                            ? "bg-red-100 text-red-600"
                            : a.status === "Completed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                    >
                      {a.status || "—"}
                    </span>
                  </td>

                
                  <td className="p-3">
                    <div className="flex gap-2">
                      {a.status === "Booked" && (
                        <>
                          <button
                            onClick={() => updateStatus(a._id, "Completed")}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md flex items-center gap-1"
                          >
                            <FaCheckCircle /> Done
                          </button>
                          <button
                            onClick={() => updateStatus(a._id, "Cancelled")}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md flex items-center gap-1"
                          >
                            <FaTimesCircle /> Cancel
                          </button>
                        </>
                      )}
                      {(a.status === "Cancelled" || a.status === "Completed") && (
                        <span className="text-gray-400 text-sm">—</span>
                      )}
                    </div>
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
