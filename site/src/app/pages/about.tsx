import { Link } from "react-router";
import { Building2, Target, Users, Award } from "lucide-react";
import { LogoMark } from "@/app/components/logo-mark";

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-charcoal)] to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <LogoMark size="lg" className="mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Rama Technologies
            </h1>
            <p className="text-xl text-gray-300">
              Building software for Ethiopian import/export businesses
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                  Our Mission
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Ethiopian import/export businesses operate in a unique environment: ECX contracts with strict deadlines, multi-currency cash management, warehouse cleaning operations that most ERPs ignore, and fleet logistics across challenging routes.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Generic business software doesn't understand these realities. That's why we built Rama TradeOps ERP — software that speaks your language and solves your specific problems.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[var(--rama-teal)]/10 to-[var(--rama-gold)]/10 rounded-xl p-8 border-2 border-[var(--rama-teal)]/20">
              <h3 className="text-2xl font-semibold text-[var(--rama-charcoal)] mb-6">
                What Makes Us Different
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-[var(--rama-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Built for ECX Operations
                    </h4>
                    <p className="text-gray-700">
                      We understand ECX contract lifecycles, pickup deadlines, and settlement flows.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-[var(--rama-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Tracks Warehouse Cleaning
                    </h4>
                    <p className="text-gray-700">
                      We track before/after weight and loss % — something most ERPs ignore.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-[var(--rama-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Designed for Business Owners
                    </h4>
                    <p className="text-gray-700">
                      No technical jargon. Just clear outcomes: control cash, avoid delays, see profit.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[var(--rama-gold)] text-white rounded-lg mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-4">
              Who We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Rama TradeOps is built for Ethiopian businesses in:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-[var(--rama-teal)]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-[var(--rama-teal)]" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                Coffee Export
              </h3>
              <p className="text-gray-700">
                Manage ECX coffee contracts, warehouse cleaning, and export logistics.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-[var(--rama-teal)]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-[var(--rama-teal)]" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                Sesame & Oilseeds
              </h3>
              <p className="text-gray-700">
                Track ECX sesame contracts, cleaning operations, and fleet to Djibouti.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-[var(--rama-teal)]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-[var(--rama-teal)]" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                General Import/Export
              </h3>
              <p className="text-gray-700">
                Manage multi-currency cash, warehouse operations, and fleet logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-4">
            Ready to See Rama TradeOps in Action?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Schedule a demo and see how we help you control your operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg hover:shadow-xl font-medium"
            >
              Request Demo
            </Link>
            <Link
              to="/product"
              className="border-2 border-[var(--rama-teal)] text-[var(--rama-teal)] px-8 py-4 rounded-lg hover:bg-[var(--rama-teal)] hover:text-white transition-colors font-medium"
            >
              View Product
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
