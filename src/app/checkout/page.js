"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();

  const { cartItems, totalPrice, clearCart } = useCart();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    phone: "",
    payment: "cod",
  });

  // 🚨 redirect if cart empty
  useEffect(() => {
    if (cartItems.length === 0) {
      router.push("/myorders");
    }
  }, [cartItems, router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    // validation
    if (!form.name || !form.email || !form.address || !form.phone) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    // simulate API call
    setTimeout(() => {
      clearCart(); // ✅ proper cart clear

      setLoading(false);

      // success message
      alert("🎉 Order Placed Successfully!");

      router.push("/home");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-10 py-10">

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT FORM */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border">

          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            Checkout Details
          </h2>

          <div className="space-y-4 text-gray-500">

            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-sky-500"
            />

            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-sky-500"
            />

            <input
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-sky-500"
            />

            <input
              name="address"
              placeholder="Full Address"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-sky-500"
            />

            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-sky-500"
            />

            {/* PAYMENT */}
            <div>
              <h3 className="font-semibold mb-2">Payment Method</h3>

              <select
                name="payment"
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
              >
                <option value="cod">Cash on Delivery</option>
                <option value="card">Credit / Debit Card</option>
                <option value="paypal">PayPal</option>
              </select>
            </div>

          </div>
        </div>

        {/* RIGHT SUMMARY */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border h-fit sticky top-6">

          <h2 className="text-xl font-bold mb-5 text-gray-900">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-600 mb-2">
            <span>Items</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between items-center mb-6 text-gray-700">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-sky-600">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            onClick={placeOrder}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white transition ${
              loading
                ? "bg-gray-400"
                : "bg-sky-600 hover:bg-sky-700"
            }`}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <button
            onClick={() => router.push("/myorders")}
            className="w-full mt-3 border py-3 rounded-xl hover:bg-gray-50 text-gray-600"
          >
            Back to Cart
          </button>

        </div>

      </div>
    </div>
  );
}