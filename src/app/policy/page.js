"use client";
import Footer from "../../../components/Footer";


export default function PolicyPage() {
  return (
    <main className="bg-gray-50 min-h-screen text-gray-800">

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-center mb-10 text-sky-600">
          ElecXo Policies & Information
        </h1>

        {/* ===== 1. Policy ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Policy</h2>
          <p className="text-gray-600">
            At ElecXo, we’re committed to providing high-quality products and
            transparent service. All our store policies are designed to ensure
            a smooth and safe shopping experience for our customers.
          </p>
        </div>

        {/* ===== 2. Security ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Security</h2>
          <p className="text-gray-600">
            Your privacy and data security are our top priorities. We use
            encrypted payment gateways and secure servers to protect your
            personal and financial information.
          </p>
        </div>

        {/* ===== 3. Privacy ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Privacy</h2>
          <p className="text-gray-600">
            We never share your data with third parties. Your details are used
            only for order processing, shipping updates, and improving our
            services.
          </p>
        </div>

        {/* ===== 4. Terms of Use ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Terms of Use
          </h2>
          <p className="text-gray-600">
            By using ElecXo, you agree to follow our terms and policies. Product
            details, availability, and prices are subject to change without
            notice.
          </p>
        </div>

        {/* ===== 5. Return Policy ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Return Policy
          </h2>
          <p className="text-gray-600">
            Returns are accepted within 7 days of delivery for defective or
            incorrect items. Products must be unused and in original packaging.
          </p>
        </div>

        {/* ===== 6. Compliance ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Compliance
          </h2>
          <p className="text-gray-600">
            ElecXo complies with all consumer protection laws and e-commerce
            regulations to ensure fairness and transparency.
          </p>
        </div>

        {/* ===== 7. Help You ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Help You</h2>
          <p className="text-gray-600">
            Need help? Visit our Contact page or reach us through live chat for
            assistance with orders, returns, or general inquiries.
          </p>
        </div>

        {/* ===== 8. Return & Cancellation ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Return & Cancellation
          </h2>
          <p className="text-gray-600">
            You can cancel an order before it’s shipped. Once shipped, please
            follow our Return Policy for assistance.
          </p>
        </div>

        {/* ===== 9. Membership ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Membership</h2>
          <p className="text-gray-600">
            Become an ElecXo member to enjoy exclusive deals, early access to
            sales, and special reward points on purchases.
          </p>
        </div>

        {/* ===== 10. Payments ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Payments</h2>
          <p className="text-gray-600">
            We accept all major payment methods including credit/debit cards,
            bank transfers, and cash on delivery (COD) in select areas.
          </p>
        </div>

        {/* ===== 11. Account ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Account</h2>
          <p className="text-gray-600">
            You can create, manage, and update your ElecXo account anytime. Your
            information remains safe and secure with us.
          </p>
        </div>

        {/* ===== 12. Shipping ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Shipping</h2>
          <p className="text-gray-600">
            We deliver across Pakistan within 3–5 business days. Shipping
            charges depend on product weight and delivery location.
          </p>
        </div>

        {/* ===== 13. Social ===== */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Social</h2>
          <p className="text-gray-600 mb-3">
            Stay connected with ElecXo through our social media platforms:
          </p>
          <div className="flex justify-center gap-6 text-blue-600">
            <a href="#" className="hover:text-blue-700">Facebook</a>
            <a href="#" className="hover:text-pink-600">Instagram</a>
            <a href="#" className="hover:text-sky-500">Twitter</a>
            <a href="#" className="hover:text-red-600">YouTube</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
