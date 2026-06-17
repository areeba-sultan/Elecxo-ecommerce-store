import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import productsData from "../../../data/ProductsData";
import Image from "next/image";
export default function ProductsPage() {
  const { tv, camera, laptop, accessories, storage , headphone , homethreater} = productsData;
  
  const allProducts = [
    ...tv,
    ...camera,
    ...laptop,
    ...accessories,
    ...storage,
    ...headphone,
    ...homethreater,
  ];
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />

      <section className="px-10 py-10">
        <h1 className="text-2xl font-bold text-gray-700 mb-6">All Products</h1>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 p-4"
            >
              <div className="w-full h-48 flex items-center justify-center mb-3 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={product.img}
              alt={product.name}
              width={200}
              height={200}
              className="object-contain"
             />
           </div>
              <h3 className="font-semibold text-gray-700 text-sm mb-1">
                {product.name}
              </h3>
              <p className="text-sky-600 font-bold">{product.price}</p>
              <p className="text-xs text-gray-500 mt-1">{product.category}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
