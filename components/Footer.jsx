import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-8 py-12">

        {/* Top Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm text-gray-700">

          {/* Know Us */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Know Us</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-blue-500">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-blue-500">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Press
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Careers
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Elexo Earn
                </Link>
              </li>
            </ul>
          </div>

          {/* Policy */}
          <div>
            <Link href="/policy">
              <h3 className="font-semibold text-gray-900 mb-3 cursor-pointer">
                Policy
              </h3>
            </Link>

            <ul className="space-y-2">
              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Security
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Privacy
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Term of Use
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Return Policy
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>

          {/* Help You */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Help You</h3>

            <ul className="space-y-2">
              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Return & Cancellation
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Membership
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Payments
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Account
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Shipping
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Social</h3>

            <ul className="space-y-2">
              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Facebook
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Instagram
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  Twitter
                </Link>
              </li>

              <li>
                <Link href="/policy" className="hover:text-blue-500">
                  YouTube
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 mt-10 pt-8 grid grid-cols-1 md:grid-cols-3 text-sm text-gray-700">

          <div>
            <p className="font-semibold mb-1">Mail Us</p>
            <p>elexo@info.com</p>
            <p>elexoPakistan@info.in</p>
          </div>

          <div className="text-center my-4 md:my-0">
            <h2 className="text-2xl font-bold text-blue-500">
              Elec<span className="text-gray-900">XO</span>
            </h2>
          </div>

          <div className="md:text-right">
            <p className="font-semibold mb-1">Contact Us</p>
            <p>B-11 D.S.I.D.C Complex, F.I.E</p>
            <p>Sundar Industrial Area</p>
            <p>Pakistan, Lahore 54000</p>
            <p>+92 301 2345678</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;