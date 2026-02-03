import { DemoForm } from "@/app/components/demo-form";
import { Mail, Phone, MapPin } from "lucide-react";
import { LogoMark } from "@/app/components/logo-mark";

export function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-teal)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)] mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600">
              Ready to control your operations? Request a demo and we'll show you how Rama TradeOps works for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="mb-8">
                <LogoMark size="md" className="mb-4" />
                <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-4">
                  Rama Technologies
                </h2>
                <p className="text-lg text-gray-600">
                  Building software for Ethiopian import/export businesses
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[var(--rama-teal)]/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[var(--rama-teal)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:rama.trading.plc@gmail.com"
                      className="text-gray-600 hover:text-[var(--rama-teal)] transition-colors"
                    >
                      rama.trading.plc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--rama-teal)]/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[var(--rama-teal)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Phone
                    </h3>
                    <div className="flex flex-col gap-1">
                      <a
                        href="tel:0993813229"
                        className="text-gray-600 hover:text-[var(--rama-teal)] transition-colors"
                      >
                        0993813229
                      </a>
                      <a
                        href="tel:0989673340"
                        className="text-gray-600 hover:text-[var(--rama-teal)] transition-colors"
                      >
                        0989673340
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--rama-teal)]/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[var(--rama-teal)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                      Location
                    </h3>
                    <p className="text-gray-600">
                      Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-gradient-to-br from-[var(--rama-teal)]/5 to-[var(--rama-gold)]/5 rounded-xl p-8 border border-[var(--rama-teal)]/20">
                <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4">
                  What Happens After You Request a Demo?
                </h3>
                <ol className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="bg-[var(--rama-teal)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      1
                    </span>
                    <span>We'll contact you within 24 hours to schedule a convenient time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-[var(--rama-teal)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      2
                    </span>
                    <span>During the demo, we'll show you the modules most relevant to your business</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-[var(--rama-teal)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      3
                    </span>
                    <span>We'll answer your questions and discuss how Rama TradeOps can help you</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-[var(--rama-teal)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      4
                    </span>
                    <span>No pressure — just a clear understanding of how we can work together</span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Demo Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <h2 className="text-2xl font-bold text-[var(--rama-charcoal)] mb-2">
                  Request a Demo
                </h2>
                <p className="text-gray-600 mb-6">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <DemoForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-4">
              Why Business Owners Choose Rama TradeOps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                Built for ECX
              </h3>
              <p className="text-gray-700">
                The only ERP that understands ECX contract lifecycles and deadlines
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                Tracks Cleaning
              </h3>
              <p className="text-gray-700">
                Track warehouse cleaning operations and losses — rare in ERPs
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-2">
                Shows Real Profit
              </h3>
              <p className="text-gray-700">
                See profit per trip and real cash position across banks and currencies
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
