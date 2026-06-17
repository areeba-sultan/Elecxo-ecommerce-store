"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  return (
    <main className="bg-gray-50 min-h-screen text-gray-800">
      {/* ===== Navbar ===== */}
      <Navbar />

      {/* ===== Contact Section ===== */}
      <section className="px-10 py-16">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-500 mt-3">
            We&apos;d love to hear from you! Whether you have a question about products, orders, or anything else — our team is ready to answer all your questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto bg-white shadow-md rounded-xl p-10">
          
          {/* ===== Left: Contact Info ===== */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-sky-600 text-xl" />
              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-gray-500">123 Mall Road, Lahore, Pakistan</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-sky-600 text-xl" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-500">+92 300 1234567</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-sky-600 text-xl" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-500">support@eshopper.com</p>
              </div>
            </div>

            <div className="mt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.90547973012!2d67.0723!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUxJzM4LjUiTiA2N8KwMDQnMjAuOCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="230"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-lg shadow-sm"
              ></iframe>
            </div>
          </div>

          {/* ===== Right: Contact Form ===== */}
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-200"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-200"
                required
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-200"
              required
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-200"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-sky-600 text-white py-3 rounded-md hover:bg-sky-800 transition font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footer />
    </main>
  );
}
