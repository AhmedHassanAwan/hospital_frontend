

"use client";
import { useState } from "react";
import axios from "axios";

const specializations = [ "General Physician", "Cardiologist", "Dentist", "Orthopedic", "Dermatologist","Neurologist","Pediatrician","Gynecologist", "Psychiatrist","ENT Specialist",    "Urologist","Radiologist"           
];

const experienceYears = [1, 2, 3, 4,  5,  6 , 7 ];
const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function DoctorForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
    experience: 1,
    qualification: "",
    fees: "",
    startTime: "",
    endTime: "",
    availableDays: [], 
  });


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDayChange = (day) => {
    setForm((prev) => {
      const updatedDays = prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day];
      return { ...prev, availableDays: updatedDays };
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/doctor/add-doctor", form);
      console.log("✅ Doctor Added:", res.data);
      alert("Doctor added successfully!");
      
      setForm({ name: "", email: "", password: "", specialization: "", experience: 1, qualification: "", fees: "", startTime: "", endTime: "", availableDays: [],
      });
    } catch (err) {
      console.error("❌ Error:", err.response?.data || err.message);
      // toast.error(err.response?.data?.message || "Error while saving!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow-md"
    >

      <div>
        <label className="block text-gray-700 mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Enter doctor name"
          required
        />
      </div>

    
      <div>
        <label className="block text-gray-700 mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Enter email"
          required
        />
      </div>

    
      <div>
        <label className="block text-gray-700 mb-1">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Set password"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-1">Specialization</label>
        <select
          name="specialization"
          value={form.specialization}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          required
        >
          <option value="">Select specialization</option>
          {specializations.map((sp, index) => (
            <option key={index} value={sp}>
              {sp}
            </option>
          ))}
        </select>
      </div>

   
      <div>
        <label className="block text-gray-700 mb-1">Experience (Years)</label>
        <select
          name="experience"
          value={form.experience}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        >
          {experienceYears.map((yr) => (
            <option key={yr} value={yr}>
              {yr} Years
            </option>
          ))}
        </select>
      </div>


      <div>
        <label className="block text-gray-700 mb-1">Qualification</label>
        <input
          type="text"
          name="qualification"
          value={form.qualification}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          placeholder="MBBS, FCPS, etc."
        />
      </div>


      <div>
        <label className="block text-gray-700 mb-1">Consultation Fees</label>
        <input
          type="number"
          name="fees"
          value={form.fees}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
          placeholder="2000"
        />
      </div>

  
      <div className="md:col-span-2">
        <label className="block text-gray-700 mb-1">Available Days</label>
        <div className="flex flex-wrap gap-4">
          {weekDays.map((day) => (
            <label key={day} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={day}
                checked={form.availableDays.includes(day)}
                onChange={() => handleDayChange(day)}
              />
              <span>{day}</span>
            </label>
          ))}
        </div>
      </div>


      <div>
        <label className="block text-gray-700 mb-1">Start Time</label>
        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        />
      </div>
      <div>
        <label className="block text-gray-700 mb-1">End Time</label>
        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        />
      </div>


      <div className="col-span-2 text-center mt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Doctor
        </button>
      </div>
    </form>
  );
}
