"use client";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    // 🔥 delete all stored data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // ya poora clear:
    // localStorage.clear();

    // 🟢 redirect to login
    router.push("/login");
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-blue-600 text-white">
      {/* Logo clickable hai */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={handleLogout}
      >
        Prescripto Admin
      </h1>
    </div>
  );
}
