"use client";
import React, { useEffect, useState } from "react";
import { CalendarCheck, Users, ClipboardList } from "lucide-react";
import axios from "axios";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const doctorId = user?.doctorId || user?._id;

      const res = await axios.get(`http://localhost:5000/appointment/doctor/${doctorId}`);
      setAppointments(res.data);
      const uniquePatients = [
        ...new Map(res.data.map((a) => [a.patientId._id, a.patientId])).values(),
      ];
      setPatients(uniquePatients);
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border">
          <div>
            <h2 className="text-gray-500 text-sm font-medium">Appointments</h2>
            <p className="text-3xl font-semibold text-purple-600">
              {appointments.length}
            </p>
          </div>
          <CalendarCheck className="text-purple-500 w-10 h-10" />
        </div>

        <div className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border">
          <div>
            <h2 className="text-gray-500 text-sm font-medium">Patients</h2>
            <p className="text-3xl font-semibold text-green-600">
              {patients.length}
            </p>
          </div>
          <Users className="text-green-500 w-10 h-10" />
        </div>
      </div>


      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-700">Latest Bookings</h2>
        </div>

        {appointments.length === 0 ? (
          <p className="text-gray-400 text-sm">No recent bookings</p>
        ) : (
          <div className="space-y-4">
            {appointments.slice(0, 5).map((a, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b pb-3 last:border-none"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {a.patientId?.name || "Unknown"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Booking on{" "}
                    {new Date(a.appointmentDate).toLocaleDateString()} at{" "}
                    {a.appointmentTime}
                  </p>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    a.status === "Booked"
                      ? "text-blue-600"
                      : a.status === "Completed"
                      ? "text-green-600"
                      : "text-gray-500"
                  }`}
                >
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
