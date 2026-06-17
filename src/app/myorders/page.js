"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import {
  FaArrowLeft,
} from "react-icons/fa";

export default function CartPage() {
  const router = useRouter();

  const { cartItems, increaseQty, decreaseQty, removeFromCart, totalPrice } =
    useCart();

  // ===== EMPTY CART =====
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

        <div className="text-6xl mb-4">🛒</div>

        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center">
          Your cart is empty
        </h2>

        <p className="text-gray-500 mt-2 text-center max-w-md">
          Looks like you haven’t added anything yet. Start shopping to fill it up!
        </p>

        <button
          onClick={() => router.push("/")}
          className="mt-6 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen px-4 md:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-4">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-2xl shadow-sm border flex flex-col md:flex-row items-center justify-between gap-6"
              >

                {/* PRODUCT INFO */}
                <div className="flex items-center gap-4 w-full">

                  <Image
                    src={item.img}
                    alt={item.name}
                    width={120}
                    height={120}
                    className="object-cover rounded-xl bg-gray-100"
                  />

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {item.name}
                    </h2>

                    <p className="text-sky-600 font-bold mt-1">
                      ${item.price.toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm mt-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* QTY */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-9 h-9 border rounded-lg hover:bg-gray-100 text-gray-500"
                  >
                    -
                  </button>

                  <span className="w-6 text-center font-medium text-gray-700" >
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-9 h-9 border rounded-lg hover:bg-gray-100 text-gray-500"
                  >
                    +
                  </button>
                </div>

                {/* PRICE */}
                <div className="font-bold text-gray-900 min-w-[90px] text-right">
                  ${(item.price * item.qty).toFixed(2)}
                </div>

              </div>
            ))}

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border h-fit sticky top-6">

            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-gray-600">

              <div className="flex justify-between">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

            </div>

            <hr className="my-5" />

            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold text-gray-900">
                Total
              </span>

              <span className="text-2xl font-bold text-sky-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            {/* CHECKOUT */}
            <button
              onClick={() => router.push("/checkout")}
              className="w-full bg-sky-600 text-white py-3 rounded-xl hover:bg-sky-700 transition font-medium"
            >
              Proceed to Checkout
            </button>

            {/* CONTINUE SHOPPING */}
            <button
              onClick={() => router.push("/")}
              className="w-full mt-3 border py-3 rounded-xl hover:bg-gray-50 transition text-gray-700 border-gray-300"
            >
              Continue Shopping
            </button>

          </div>

        </div>
      </div>
  );
}