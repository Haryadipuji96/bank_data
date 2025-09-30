"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext";
import {
  LayoutDashboard,
  Users,
  ChevronDown,
  FileText,
  BookOpen,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type MenuItem = {
  name: string;
  icon: any;
  path?: string;
  children?: { name: string; path: string }[];
};

const menu: MenuItem[] = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  {
    name: "Data Dosen",
    icon: Users,
    children: [
      { name: "Fakultas Ekonomi dan Bisnis Islam", path: "/febi" },
      { name: "Fakultas Syariah", path: "/dosen/tambah" },
      { name: "Fakultas Tarbiyah dan Keguruan", path: "/dosen/rekap" },
      { name: "Institut IAIT", path: "/" },
      { name: "Pascasarjana", path: "/" },
    ],
  },
  { name: "Data Tendik", icon: Users, path: "/tendik" },
  {
    name: "Dokumen SK",
    icon: FileText,
    children: [
      { name: "Institusi", path: "/" },
      { name: "Mahasiswa", path: "/" },
    ],
  },
  {
    name: "Dokumen",
    icon: BookOpen,
    children: [
      { name: "Dokumen MoU", path: "/" },
      { name: "Dokumen ST", path: "/" },
      { name: "Dokumen BA", path: "/" },
      { name: "Dokumen Peraturan", path: "/" },
    ],
  },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar({ isCollapsed }: { isCollapsed: boolean }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { user } = useUser();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleMenu = (name: string) => {
    setOpenMenu(openMenu === name ? null : name);
  };

  if (!isMounted) {
    return (
      <aside
        className={`${
          isCollapsed ? "w-20" : "w-64"
        } bg-[#0065F8] text-white flex flex-col transition-all duration-300`}
      >
        <div className="p-4 flex items-center space-x-3 border-b border-gray-700">
          <div className="w-12 h-12 rounded-full bg-gray-600 animate-pulse" />
          {!isCollapsed && (
            <div>
              <div className="w-20 h-4 bg-gray-600 rounded animate-pulse mb-1" />
              <div className="w-12 h-3 bg-gray-600 rounded animate-pulse" />
            </div>
          )}
        </div>
      </aside>
    );
  }

  return (
    <aside
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-[#0065F8] text-white flex flex-col transition-all duration-300`}
    >
      {/* Profile section */}
      <div className="p-4 flex items-center space-x-3 border-b border-white">
        <img
          src={user.avatar || "/avatar.png"}
          alt="Profile"
          className="w-12 h-12 rounded-full"
        />
        {!isCollapsed && (
          <div>
            <Link href="/profile" className="font-semibold">
              {user.name || "User"}
            </Link>
            <p className="text-green-400 text-sm">● Online</p>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className="p-4 font-bold text-white">Admin Panel</div>
      )}

      {/* Menu */}
      <nav className="flex-1 space-y-2 px-2">
        {menu.map((item) => (
          <div key={item.name}>
            {item.children ? (
              <button
                onClick={() => toggleMenu(item.name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition ${
                  openMenu === item.name
                    ? "bg-gray-100 text-gray-700"
                    : "hover:bg-blue-500"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {!isCollapsed && <span>{item.name}</span>}
                </div>
                {!isCollapsed && (
                  <ChevronDown
                    className={`transition-transform duration-200 ${
                      openMenu === item.name ? "rotate-180" : ""
                    }`}
                    size={16}
                  />
                )}
              </button>
            ) : (
              <Link
                href={item.path || "#"}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-blue-500 transition"
              >
                <item.icon size={18} />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            )}

            {/* Child menu dengan animasi */}
            <AnimatePresence initial={false}>
              {item.children && openMenu === item.name && !isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="ml-10 mt-1 flex flex-col space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.path}
                        className="px-3 py-1 rounded-md hover:bg-blue-500 text-sm"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>
    </aside>
  );
}
