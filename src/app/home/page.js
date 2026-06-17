"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Homedata from "../../../data/Homedata";
import Link from "next/link";

export default function Home() { 
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    router.replace("/signup");
  } else {
    setCheckingAuth(false);
  }
}, [router]);

if (checkingAuth) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
      
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>

      {/* Text */}
      <p className="mt-4 text-gray-600 text-sm tracking-wide">
        Checking authentication...
      </p>
    </div>
  );
}

  const {todaysDeals, relatedItems} = Homedata;
  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* Banner */}
      <section className="px-4 md:px-10 mt-8">
        <div className="bg-gradient-to-r from-purple-200 to-blue-200 rounded-2xl flex flex-col md:flex-row items-center justify-between p-6 md:p-10">
          <div className="md:ml-10 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">LG GRAM I7</h1>
            <p className="text-gray-600 mt-2">12th Gen Core i7 / Win11 / Microsoft 365</p>
            <p className="mt-4 text-lg font-semibold text-green-600">Starting at $499</p>
            <button className="mt-4 px-5 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700">
              Shop Now
            </button>
          </div>
          <Image className="mt-4 md:mt-0 md:mr-30" src="/images/lg.png" alt="LG Gram" width={300} height={300} />
        </div>
      </section>

      {/* === Today's Deal === */}
      <section className="px-4 md:px-10 mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">Today&apos;s Deal</h2>
          <Link href="/products/tv" className="text-sky-600 text-sm cursor-pointer">View All →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {todaysDeals.map((item) => (
            <Link href="/products/tv" key={item.id}>
              <div className="bg-gray-100 p-4 border hover:border-sky-300 rounded-xl shadow-sm hover:shadow-md transition flex flex-col items-start">
                <div className="w-full h-32 md:h-40 flex justify-center items-center">
                  <Image src={item.img} alt={item.name} width={200} height={150} className="rounded-lg object-contain" />
                </div>
                <h3 className="mt-3 text-gray-700 font-semibold text-sm text-left">{item.name}</h3>
                <p className="text-sky-600 font-bold mt-1">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* === Related Items === */}
      <section className="px-4 md:px-10 mt-10 pb-16">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">Your Related Items</h2>
          <Link href="/products/headphone" className="text-sky-600 text-sm cursor-pointer">View All →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {relatedItems.map((item) => (
            <Link href="/products/headphone" key={item.id}>
              <div className="bg-white p-4 border hover:border-sky-300 rounded-xl shadow-sm hover:shadow-md transition">
                <Image src={item.img} alt={item.name} width={200} height={150} className="rounded-lg mx-auto" />
                <h3 className="mt-3 text-gray-700 font-semibold text-sm">{item.name}</h3>
                <p className="text-sky-600 font-bold mt-1">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* ====== Televisions Section ====== */}
        <div className="text-gray-700 mt-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Televisions</h2>
            <Link href="/products/tv" className="text-sky-600 text-sm cursor-pointer">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: "LG UHD Smart TV", price: 569, img: "/tv/tv1.png" },
              { name: "Mi LED TV 4C 43 inch", price: 509, img: "/tv/tv5.png" },
              { name: "Samsung LED 43 inch", price: 289, img: "/tv/tv6.png" },
              { name: "OnePlus Q1 Series", price: 195, img: "/tv/tv7.png" },
            ].map((tv, idx) => (
              <Link href="/products/tv" key={idx}>
                <div className="bg-white rounded-2xl border hover:border-sky-300 shadow p-4 hover:shadow-lg transition border-gray-200">
                  <div className="h-32 md:h-40 w-full relative mb-3 flex justify-center items-center">
                    <Image src={tv.img} alt={tv.name} fill className="p-4 object-contain" />
                  </div>
                  <h3 className="font-semibold text-gray-700 text-sm mb-2">{tv.name}</h3>
                  <p className="text-sky-600 font-bold text-sm">${tv.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Banners */}
        <section className="py-10 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* boAt Banner */}
            <div className="relative bg-black text-white rounded-2xl overflow-hidden flex items-center justify-between min-h-48">
              <div className="p-6 md:p-8 z-10">
                <h2 className="text-xl md:text-2xl font-bold mb-2">boAt Bassheads 900</h2>
                <p className="text-gray-300 mb-2">Wired On Ear Headphones with Mic</p>
                <p className="text-lg mb-4">at Just <span className="text-green-400 font-bold">39 $</span></p>
                <button className="bg-green-500 text-black font-semibold px-4 py-2 rounded-md hover:bg-green-400 transition">
                  SHOP NOW
                </button>
              </div>
              <div className="absolute inset-0 opacity-40">
                <Image src="/images/head.png" alt="boAt Bassheads 900" fill className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-80"></div>
            </div>

            {/* AirPods Banner */}
            <div className="bg-blue-400 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between overflow-hidden min-h-48">
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold">AirPods <span className="text-white/90">Pro</span></h2>
                <p className="mt-3 text-sm">
                  From <span className="font-semibold">₹3095.00/mo.</span> Per Month with EMI, <br />
                  or <br />
                  <span className="font-semibold">MRP $239.00</span> <br />
                  <span className="text-sm text-white/90">(Incl. of all taxes)</span>
                </p>
              </div>
              <div className="relative w-full md:w-1/2 h-48 md:h-full">
                <Image src="/images/Sgirl.png" alt="AirPods Pro" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ====== Headphones Section ====== */}
        <div className="text-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Headphones</h2>
            <Link href="/products/headphone" className="text-sky-600 text-sm cursor-pointer">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: "boAt Rockerz 450", price: 559, img: "/headphone/head5.png" },
              { name: "Sony WH-1000XM5", price: 599, img: "/headphone/head6.png" },
              { name: "OnePlus Bullets Z2", price: 259, img: "/headphone/head7.png" },
              { name: "JBL Tune 510BT", price: 159, img: "/headphone/head9.png" },
            ].map((item, idx) => (
              <Link href="/products/headphone" key={idx}>
                <div className="bg-white border hover:border-sky-300 rounded-2xl shadow p-4 hover:shadow-lg transition border-gray-200">
                  <div className="h-32 md:h-40 w-full relative mb-3 flex justify-center items-center">
                    <Image src={item.img} alt={item.name} fill className="p-4 object-contain" />
                  </div>
                  <h3 className="font-semibold text-gray-700 text-sm mb-2">{item.name}</h3>
                  <p className="text-sky-600 font-bold text-sm">${item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
