
"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, Clock, Stethoscope, User } from "lucide-react";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [form, setForm] = useState({ date: "", time: "" });

  useEffect(() => {
    axios
      .get("http://localhost:5000/doctor/alldoctor")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  }, []);


  const handleBook = async (e) => {
    e.preventDefault();
    if (!form.date || !form.time) return alert("Please select date & time");

    const user = JSON.parse(localStorage.getItem("user"))
    
    if (!user) {
      return alert("please login ")
      
    }

    const body = {
      doctorId: selectedDoctor._id,
      patientId: user.id,
      appointmentDate: form.date,
      appointmentTime: form.time,
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/appointment/bookappointment",
        body
      );
      alert("Appointment booked successfully!");
      setSelectedDoctor(null);
      setForm({ date: "", time: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Error booking appointment");
    }
  };



  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
        Book Appointment 
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc._id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <User className="w-5 h-5 text-blue-600" /> {doc.name}
            </h3>
            <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
              <Stethoscope className="w-4 h-4 text-green-600" />{" "}
              {doc.specialization}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Available: {doc.availableDays?.join(", ")}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Timings: {doc.startTime} - {doc.endTime}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Fees: Rs {doc.fees}
            </p>

            <button
              onClick={() => setSelectedDoctor(doc)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

 
      {selectedDoctor && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Book with {selectedDoctor.name}
            </h3>

            <form onSubmit={handleBook} className="space-y-4">
         
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  <Calendar className="inline w-4 h-4 text-blue-600" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
                <small className="text-gray-500 text-xs">
                  Available on: {selectedDoctor.availableDays.join(", ")}
                </small>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  <Clock className="inline w-4 h-4 text-blue-600" /> Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  min={selectedDoctor.startTime}
                  max={selectedDoctor.endTime}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>

   
              <div className="flex gap-3 mt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
