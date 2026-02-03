import { Link } from "react-router";
import { Mail, Phone } from "lucide-react";
import { LogoMark } from "@/app/components/logo-mark";

export function Footer() {
  return (
    <footer className="bg-[var(--rama-charcoal)] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <LogoMark size="sm" />
              <span className="text-xl font-semibold">Rama Technologies</span>
            </div>
            <p className="text-gray-300 text-sm">
              Command Center for Ethiopian Import/Export Operations
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/modules/ecx" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  ECX & Contracts
                </Link>
              </li>
              <li>
                <Link to="/modules/cash" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  Cash Management
                </Link>
              </li>
              <li>
                <Link to="/modules/warehouse" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  Warehouse & Cleaning
                </Link>
              </li>
              <li>
                <Link to="/modules/fleet" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  Fleet & Transport
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/reports" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  Reports
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[var(--rama-gold)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-300">
                <Mail size={16} className="text-[var(--rama-teal)]" />
                <a href="mailto:rama.trading.plc@gmail.com" className="hover:text-[var(--rama-gold)] transition-colors">
                  rama.trading.plc@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone size={16} className="text-[var(--rama-teal)]" />
                <div className="flex flex-col">
                  <a href="tel:0993813229" className="hover:text-[var(--rama-gold)] transition-colors">0993813229</a>
                  <a href="tel:0989673340" className="hover:text-[var(--rama-gold)] transition-colors">0989673340</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} Rama Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
