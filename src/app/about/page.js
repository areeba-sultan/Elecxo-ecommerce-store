"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-gray-50 min-h-screen text-gray-800">
      {/* ===== Navbar ===== */}
      <Navbar />

      {/* ===== About Section ===== */}
      <section className="px-6 md:px-10 py-16">
        {/* Header */}
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-sky-600">About ElecXo</h2>
          <p className="text-gray-500 mt-4 max-w-3xl mx-auto">
            Welcome to <span className="font-semibold text-gray-800">ElecXo</span> — your one-stop destination for the
            latest and most reliable electronics. From cameras and TVs to home
            accessories, we bring innovation to your fingertips.
          </p>
        </div>

        {/* ===== Our Journey ===== */}
        <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-10 mb-12 border border-gray-100">
          <h3 className="text-2xl font-semibold text-sky-600 mb-4">
            Our Journey
          </h3>
          <p className="text-gray-600 leading-relaxed">
            <span className="font-semibold text-gray-800">ElecXo</span> was founded in 2024 with a simple mission — to
            make the latest technology accessible, affordable, and enjoyable for
            everyone. What started as a small idea has now evolved into a trusted
            electronics marketplace known for its quality and customer service.
          </p>
        </div>

        {/* ===== Mission, Vision & Values ===== */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {/* Mission */}
          <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-sky-600 mb-3">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver premium-quality electronics at competitive prices,
              empowering people to experience technology that makes life simpler
              and smarter.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-sky-600 mb-3">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To become the most trusted electronics brand globally by combining
              innovation, quality, and customer satisfaction in everything we do.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-sky-600 mb-3">
              Our Values
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We believe in honesty, reliability, and innovation. Our goal is to
              earn every customer’s trust through consistent excellence and
              transparency.
            </p>
          </div>
        </div>

        {/* ===== Team Section ===== */}
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            Meet the ElecXo Team
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Member 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100">
              <Image
                src="/images/team/founder.png"
                alt="Areeba Mehar"
                className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
              />
              <h4 className="font-semibold text-gray-800 text-lg">
                Areeba Mehar
              </h4>
              <p className="text-gray-500 text-sm">Founder & CEO</p>
            </div>

            {/* Member 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100">
              <Image
                src="/images/team/marketing.png"
                alt="Usman Ahmed"
                className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
              />
              <h4 className="font-semibold text-gray-800 text-lg">
                Usman Ahmed
              </h4>
              <p className="text-gray-500 text-sm">Marketing Head</p>
            </div>

            {/* Member 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100">
              <Image
                src="/images/team/support.png"
                alt="Sara Khan"
                className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
              />
              <h4 className="font-semibold text-gray-800 text-lg">Sara Khan</h4>
              <p className="text-gray-500 text-sm">Customer Support Lead</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </main>
  );
}
