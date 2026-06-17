import Image from "next/image";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import Link from "next/link";
import homeTheaterData from "../../../../data/HomethreaterData";
export default function HomeThreaterPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="px-10 py-10">
        <h1 className="text-xl font-semibold text-gray-700 mb-6">Home Threater Items</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {homeTheaterData.map((item) => (
            <Link
              href={`/products/homethreater/${item.id}`}
              key={item.id}
              className="bg-white rounded-xl shadow hover:shadow-lg border hover:border-sky-300 transition-all duration-300 p-4 "
            >
              <div className="relative h-48 mb-3">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>
              <h3 className="font-semibold text-gray-700 text-sm mb-1">{item.name}</h3>
              <p className="text-sky-600 font-bold">{item.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
