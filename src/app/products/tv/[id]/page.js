'use client';
import { useCart } from "@/context/CartContext";
import { notFound } from "next/navigation";
import Image from "next/image";
import { use } from "react";
import Navbar from "../../../../../components/Navbar";
import Footer from "../../../../../components/Footer";
import tvData from "../../../../../data/Tvdata";


export default function ProductDetail({ params }) {
  const { addToCart } = useCart();
  const resolvedParams = use(params); // ✅ unwrap Promise
  const { id } = resolvedParams;
  const product = tvData.find((item) => item.id.toString() === id);

  if (!product) {
    return notFound();
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="px-8 py-10">
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-10">
          
          {/* === Product Image === */}
          <div className="relative w-full md:w-1/2 flex justify-center items-center">
            <div className="w-full h-96 bg-gray-100 rounded-xl flex justify-center items-center p-6">
              <Image
                src={product.img}
                alt={product.name}
                width={400}
                height={400}
                className="object-contain rounded-lg"
              />
            </div>
          </div>

          {/* === Product Details === */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-800 mt-5 mb-3">
                {product.name}
              </h1>

              {/* Description Heading */}
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Product Description
              </h2>

              {/* Description (from data file) */}
              <p className="text-gray-600 mb-5 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <p className="text-sky-600 text-2xl font-semibold mb-2">
                {product.price}
              </p>

              {/* Rating */}
              <p className="text-yellow-500 text-lg mb-6">
                ⭐ {product.rating} / 5
              </p>
            </div>

             {/* === Buttons === */}
            <div className="flex gap-4 mt-4 ">
              <button onClick={() => addToCart(product)} className="bg-sky-600 text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-sky-700 transition mb-6">
                Add to Cart
              </button>
              <button className="border border-sky-600 text-sky-600 px-8 py-3 rounded-lg text-sm font-semibold hover:bg-sky-600 hover:text-white transition mb-6">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
