import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl font-bold">V</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-wide">
                  VegKart
                </h3>
                <p className="text-xs text-green-400 font-medium">
                  Farm to Table
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 mb-5 leading-relaxed">
              Fresh vegetables delivered directly from farms to your doorstep.
              Experience the taste of organic, locally sourced produce.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, color: "text-blue-500" },
                { icon: Instagram, color: "text-pink-500" },
                { icon: Twitter, color: "text-sky-400" },
                { icon: Youtube, color: "text-red-500" },
              ].map(({ icon: Icon, color }, i) => (
                <a
                  key={i}
                  href="#"
                  className={`w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition transform hover:scale-105 ${color}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-green-500 after:-bottom-1 after:left-0">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["About Us", "Our Farmers", "How It Works", "Blog", "Career"].map(
                (item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-green-400 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-green-500 after:-bottom-1 after:left-0">
              Customer Service
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Contact Us",
                "FAQs",
                "Shipping Info",
                "Returns",
                "Track Order",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:absolute after:w-10 after:h-0.5 after:bg-green-500 after:-bottom-1 after:left-0">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>123 Farm Road, Green Valley, State 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>+91 1234 567 890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>hello@vegkart.com</span>
              </li>
            </ul>

            {/* Payment Methods */}
            <div className="mt-6">
              <h5 className="text-white font-semibold text-sm mb-3">
                Payment Methods
              </h5>
              <div className="flex flex-wrap gap-2">
                {["💳 Card", "🏦 UPI", "💰 COD"].map((method, i) => (
                  <div
                    key={i}
                    className="bg-gray-800 px-3 py-1.5 rounded text-xs font-medium text-gray-300 border border-gray-700"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 mt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2025 VegKart. All rights reserved.</p>
            <div className="flex gap-6">
              <a
                href="#"
                className="hover:text-green-400 transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-green-400 transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-green-400 transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
