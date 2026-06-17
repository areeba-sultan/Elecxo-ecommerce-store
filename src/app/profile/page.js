"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaHeart,
  FaDownload,
  FaGlobe,
  FaMapMarkerAlt,
  FaCreditCard,
  FaDesktop,
  FaTrash,
  FaHistory,
  FaSignOutAlt,
} from "react-icons/fa";

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/signup");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* HEADER */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 bg-white border-b shadow-sm">

        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition text-gray-700"
        >
          <FaArrowLeft />
        </button>

        <h1 className="text-gray-800 text-lg font-semibold">
          My Profile
        </h1>

        <div className="w-10" />
      </div>

      {/* CONTENT WRAPPER */}
      <div className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full">

        {/* PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col items-center">

          <div className="relative">
            <Image
              src="/images/profile.png"
              alt="profile"
              width={90}
              height={90}
              className="rounded-full object-cover"
            />
            <button className="absolute bottom-0 right-0 bg-sky-600 text-white p-1 rounded-full text-xs">
              ✎
            </button>
          </div>

          <h2 className="mt-3 text-gray-900 text-lg font-semibold">
            Sabrina Aryan
          </h2>

          <p className="text-sm text-gray-500">
            sabrina@gmail.com
          </p>

          <button
            onClick={() => setEditMode(!editMode)}
            className="mt-4 bg-sky-600 hover:bg-sky-700 text-white text-sm px-5 py-2 rounded-full transition"
          >
            Edit Profile
          </button>
        </div>

        {/* EDIT FORM */}
        {editMode && (
          <div className="bg-white mt-4 p-4 rounded-2xl border shadow-sm space-y-3 text-gray-800 border-gray-300">

            <input
              placeholder="First Name"
              className="w-full border p-3 rounded-xl focus:outline-sky-500 border-gray-200"
            />

            <input
              placeholder="Last Name"
              className="w-full border p-3 rounded-xl focus:outline-sky-500 border-gray-200"
            />

            <input
              placeholder="Email"
              className="w-full border p-3 rounded-xl focus:outline-sky-500 border-gray-200"
            />

            <button className="w-full bg-sky-600 text-white py-3 rounded-xl hover:bg-sky-700 transition">
              Save Changes
            </button>

          </div>
        )}

        {/* MENU CARD */}
        <div className="bg-white mt-6 rounded-2xl shadow-sm border overflow-hidden">

          <MenuItem icon={<FaHeart />} text="Favourites" />
          <MenuItem icon={<FaDownload />} text="Downloads" />

          <div className="border-t" />

          <MenuItem icon={<FaGlobe />} text="Languages" />
          <MenuItem icon={<FaMapMarkerAlt />} text="Location" />
          <MenuItem icon={<FaCreditCard />} text="Subscription" />
          <MenuItem icon={<FaDesktop />} text="Display" />

          <div className="border-t" />

          <MenuItem icon={<FaTrash />} text="Clear Cache" />
          <MenuItem icon={<FaHistory />} text="Clear History" />

        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

        {/* VERSION */}
        <p className="text-center text-xs text-gray-400 mt-8 mb-4">
          App Version 2.3
        </p>

      </div>
    </main>
  );
}

/* MENU ITEM */
function MenuItem({ icon, text }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer transition">

      <div className="flex items-center gap-3 text-gray-700">
        <span className="text-sky-600">{icon}</span>
        <span className="text-sm font-medium">{text}</span>
      </div>

      <span className="text-gray-400">›</span>

    </div>
  );
}