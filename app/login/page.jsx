
"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const router = useRouter();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email) return setError("Please enter your email");
  if (!formData.password) return setError("Please enter your password");

  setError("");

  try {
    const res = await axios.post("http://localhost:5000/login", formData);
    localStorage.setItem("user" , JSON.stringify(res.data.user))
    console.log(res.data.user);
    
    // console.log("✅ Logged in:", res.data);

    
    const user = res.data.user; 
    console.log(user);
    

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(user));

    alert("Login successful!");

    if (user.role === "admin") {
      router.push("/admin-dashboard");
    } else if (user.role === "doctor") {
      router.push("/doctor-dashboard");
    } else {
      router.push("/dashboard");
    }

  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
    setError(err.response?.data?.message || "Invalid email or password");
  }
};


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-2">Login</h2>
        <p className="text-center text-gray-500 mb-6">
          Please log in to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-2 rounded-md"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}
