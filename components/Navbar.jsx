"use client";
import { useState } from "react";
import Image from "next/image";
import { FaHome, FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";
import categories from "../data/CategoriesData";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false); // drawer state
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.toLowerCase().includes("phone")) {
      router.push('/products/headphone');
    } else if (query.toLowerCase().includes("laptop")) {
      router.push('/products/laptop');
    } else if (query.toLowerCase().includes("camera")) {
      router.push("/products/camera");
    } else if (query.toLowerCase().includes("threater")) {
      router.push("/products/homethreater");
    } else if (query.toLowerCase().includes("accessories")) {
      router.push("/products/accessories");
    } else if (query.toLowerCase().includes("storage")) {
      router.push("/products/storage");
    } else {
      router.push("/search?query=" + query);
    }
  };

  const { cartCount } = useCart();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="w-full bg-gray-50 shadow-sm sticky top-0 z-50">
      {/* ===== Top Navbar ===== */}
      <div className="flex justify-between items-center py-3 px-8 border-b border-gray-200">
        {/* Logo + Home */}
        <div className="flex items-center gap-1">
          <h1 className="text-2xl font-bold text-sky-600">Elec</h1>
          <span className="text-2xl font-bold text-gray-800">xo</span>
          <Link href="/">
            <FaHome className="text-gray-600 text-xl ml-4 cursor-pointer" />
          </Link>
        </div>

        {/* Search Bar - hidden on small screens */}
        <div className="hidden md:flex w-1/2 items-center bg-gray-100 px-4 py-2 rounded-lg border">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search your item"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-600 placeholder-gray-400"
            />
          </form>
        </div>

        {/* Icons Section */}
        <div className="flex items-center gap-6 relative z-50">
          {/* Profile Icon - hidden on small screens */}
          <div
            className="relative hidden md:block"
            onMouseEnter={() => setShowMenu(true)}
            onMouseLeave={() => setShowMenu(false)}
          >
            <FaUser className="text-gray-600 text-xl cursor-pointer hover:text-sky-600 transition" />
            {showMenu && (
              <div
                className="absolute right-0 mt-3 w-44 bg-white border border-gray-200 rounded-xl shadow-lg text-gray-800 overflow-hidden z-50"
                style={{ top: "100%", left: "auto" }}
              >
                <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">Profile</Link>
                <Link href="/signup" className="block px-4 py-2 text-sm hover:bg-gray-100">Signup</Link>
                <Link href="/login" className="block px-4 py-2 text-sm hover:bg-gray-100">Login</Link>
                <Link href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Logout</Link>
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <Link href="/myorders">
            <div className="relative cursor-pointer">
              <FaShoppingCart size={22} className="text-gray-600 text-xl hover:text-sky-600 transition cursor-pointer" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-sky-600 text-white text-xs rounded-full px-1.5">
                  {cartCount}
                </span>
              )}
            </div>
          </Link>

          {/* Hamburger - only on small screens */}
          <button
            className="md:hidden text-gray-600 text-2xl"
            onClick={() => setDrawerOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </div>

      {/* ===== Categories Section - hidden on small screens ===== */}
      <div className="hidden md:block bg-gray-100 px-10 pt-4 pb-2">
        <div className="border border-gray-200 rounded-md px-4 py-1 w-fit shadow-sm mb-4 bg-white">
          <Link href="/products" className="font-semibold text-sm text-gray-700">Show All</Link>
        </div>
        <div className="flex flex-wrap gap-10">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.path}
              className="relative flex items-center justify-between w-40 h-14 px-3 border border-gray-300 rounded-lg bg-white hover:border-sky-500 hover:shadow-md transition-all duration-300 group"
            >
              <p className="text-sm font-medium text-gray-700">{cat.name}</p>
              <div className="absolute right-[-18px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Image src={cat.img} alt={cat.name} width={80} height={80} className="object-contain drop-shadow-md" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ===== Mobile Drawer ===== */}
      {/* Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl transform transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b">
          <div className="flex items-center gap-1">
            <span className="text-xl font-bold text-sky-600">Elec</span>
            <span className="text-xl font-bold text-gray-800">xo</span>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="text-gray-600 text-2xl">
            <FaTimes />
          </button>
        </div>

        {/* Search inside drawer */}
        <div className="px-5 py-3 border-b">
          <form onSubmit={(e) => { handleSearch(e); setDrawerOpen(false); }}>
            <input
              type="text"
              placeholder="Search your item"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-gray-100 px-4 py-2 rounded-lg outline-none text-gray-600 placeholder-gray-400 border"
            />
          </form>
        </div>

        {/* Profile Links */}
        <div className="px-5 py-3 border-b">
          <p className="text-xs text-gray-400 uppercase mb-2">Account</p>
          <Link href="/profile" onClick={() => setDrawerOpen(false)} className="block py-2 text-sm text-gray-700 hover:text-sky-600">Profile</Link>
        </div>

        {/* Categories inside drawer */}
        <div className="px-5 py-3 overflow-y-auto">
          <p className="text-xs text-gray-400 uppercase mb-2">Categories</p>
          <Link href="/products" onClick={() => setDrawerOpen(false)} className="block py-2 text-sm text-gray-700 hover:text-sky-600 font-semibold">Show All</Link>
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.path}
              onClick={() => setDrawerOpen(false)}
              className="block py-2 text-sm text-gray-700 hover:text-sky-600"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}