import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import headphoneData from "../../../../data/Headphonedata";

export default function HeadphonePage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="px-10 py-10">
        <h1 className="text-xl font-semibold text-gray-700 mb-6">
          Headphone & AirPods
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {headphoneData.map((item) => (
            <Link
              key={item.id}
              href={`/products/headphone/${item.id}`}   // ✅ IMPORTANT FIX
              className="bg-white rounded-xl border hover:border-sky-300 shadow hover:shadow-lg transition-all duration-300 p-4 block"
            >
              <div className="relative h-48 mb-3">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <h3 className="font-semibold text-gray-700 text-sm mb-1">
                {item.name}
              </h3>

              <p className="text-sky-600 font-bold">{item.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}