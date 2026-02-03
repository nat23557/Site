import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "@/app/components/logo-mark";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[var(--rama-charcoal)]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <LogoMark size="sm" />
            <span className="text-[var(--rama-charcoal)] text-xl font-semibold">
              Rama Technologies
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/product"
              className="text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] transition-colors"
            >
              Product
            </Link>
            <Link
              to="/reports"
              className="text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] transition-colors"
            >
              Reports
            </Link>
            <Link
              to="/about"
              className="text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="bg-[var(--rama-gold)] text-white px-6 py-2.5 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-md hover:shadow-lg"
            >
              Request Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)]"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--rama-charcoal)]/10 bg-white">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/product"
              className="block text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Product
            </Link>
            <Link
              to="/reports"
              className="block text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Reports
            </Link>
            <Link
              to="/about"
              className="block text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block text-[var(--rama-charcoal)] hover:text-[var(--rama-teal)] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="block bg-[var(--rama-gold)] text-white px-6 py-2.5 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors text-center shadow-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Request Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
