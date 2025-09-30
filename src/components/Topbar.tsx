"use client";
import { Bell, Mail } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useState } from "react";

export default function Topbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { user, updateUser } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleEditProfile = () => {
    const newName = prompt("Masukkan nama baru:", user.name) || user.name;
    const newAvatar =
      prompt("Masukkan URL foto profil baru:", user.avatar) || user.avatar;

    updateUser({
      name: newName,
      avatar: newAvatar,
    });
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    onToggleSidebar(); // trigger parent untuk collapse sidebar
  };

  return (
    <header className="flex items-center justify-between bg-white text-gray-800 px-6 py-3 shadow-md">
  {/* Kiri: hamburger */}
  <div className="flex items-center gap-4">
    <button
      onClick={toggleMenu}
      className="relative w-8 h-8 flex flex-col justify-center items-center group"
    >
      <span
        className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
          menuOpen ? "rotate-45 translate-y-1.5" : ""
        }`}
      ></span>
      <span
        className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 my-1 ${
          menuOpen ? "opacity-0" : ""
        }`}
      ></span>
      <span
        className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
          menuOpen ? "-rotate-45 -translate-y-1.5" : ""
        }`}
      ></span>
    </button>
  </div>

  {/* Kanan: Search + Icon + Profile */}
  <div className="flex items-center gap-5">
    {/* Search box */}
    <div className="hidden md:flex">
      <input
        type="text"
        placeholder="Search..."
        className="w-60 rounded-md px-3 py-1 text-gray-800 bg-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <Bell className="cursor-pointer text-gray-600" />
    <Mail className="cursor-pointer text-gray-600" />

    <div
      className="flex items-center gap-2 cursor-pointer"
      onClick={handleEditProfile}
    >
      <img
        src={user.avatar}
        alt="profile"
        className="w-8 h-8 rounded-full border border-gray-300"
      />
      <span className="hidden sm:inline font-medium">{user.name}</span>
    </div>
  </div>
</header>
  );
}
