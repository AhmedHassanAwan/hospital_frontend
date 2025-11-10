"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdDashboard, MdOutlineLogout } from "react-icons/md";
import { FaUser, FaCalendarCheck, FaHistory, FaNotesMedical } from "react-icons/fa";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

    const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.clear();

    router.push("/login");
  };

  const menuItems = [
    { name: "Dashboard", icon: <MdDashboard />, path: "/dashboard" },
    { name: "Book Appointment", icon: <FaNotesMedical />, path: "/dashboard/book-appointment" },
    { name: "My Appointments", icon: <FaCalendarCheck />, path: "/dashboard/my-appointments" },
    { name: "Case History", icon: <FaHistory />, path: "/dashboard/case-history" },
    // { name: "Profile", icon: <FaUser />, path: "/dashboard/profile" },
  ];

  return (
    <div className="flex min-h-screen">
     
      <aside className="w-64 bg-white shadow-md p-5 hidden md:block">
        <div>
        <div className="flex items-center gap-2 mb-6">
          <img src="/favicon.ico" alt="Logo" className="w-8" />
          <h2 className="text-xl font-bold text-blue-600">Prescripto</h2>
        </div>

        <nav>
          {menuItems.map((item, i) => {
            const active = pathname === item.path;
            return (
              <Link
                key={i}
                href={item.path}
                className={`flex items-center gap-3 p-3 mb-2 rounded-lg transition-all duration-200
                ${
                  active
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-500 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
        </div>
         <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-100 transition-all duration-200"
        >
          <MdOutlineLogout className="text-lg" />
          <span>Logout</span>
        </button>
      </aside>
      <main className="flex-1 p-6 bg-gray-100">{children}</main>
    </div>
  );
}
