
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdDashboard, MdOutlineLogout, MdOutlineEventAvailable,} from "react-icons/md";
import { FaUserMd, FaUser } from "react-icons/fa";
import { AiOutlineUserAdd } from "react-icons/ai";

export default function AdminDashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.clear();

    router.push("/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <MdDashboard />,
      path: "/admin-dashboard",
    },
    {
      name: "Add Doctor",
      icon: <AiOutlineUserAdd />,
      path: "/admin-dashboard/add-doctor",
    },
    {
      name: "Doctor List",
      icon: <FaUserMd />,
      path: "/admin-dashboard/list-doctor",
    },
    {
      name: "Appointments",
      icon: <MdOutlineEventAvailable />,
      path: "/admin-dashboard/appointments",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 hidden md:flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-10">
            <img src="/favicon.ico" alt="Logo" className="w-8" />
            <h2 className="text-xl font-bold text-blue-600">
              Prescripto Admin
            </h2>
          </div>

          <nav>
            {menuItems.map((item, i) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={i}
                  href={item.path}
                  className={`flex items-center gap-3 p-3 mb-3 rounded-lg transition-all duration-200 ${
                    active
                      ? "bg-blue-100 text-blue-600 border-r-4 border-blue-500 font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.name}</span>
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


      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
