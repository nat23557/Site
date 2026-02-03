import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { DollarSign, CheckCircle, AlertCircle } from "lucide-react";

export function CashModulePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-gold)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[var(--rama-gold)] text-white w-16 h-16 rounded-xl flex items-center justify-center">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)]">
                Cash Management
              </h1>
              <p className="text-xl text-[var(--rama-gold)] mt-2">
                Know your real cash in ETB & USD — instantly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What It Solves */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-8">
            What It Solves
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Multi-Bank Confusion
              </h3>
              <p className="text-gray-700 text-sm">
                Cash in CBE, Awash, Dashen — some ETB, some USD. What's the total? Excel is too slow.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Ran Out of Cash
              </h3>
              <p className="text-gray-700 text-sm">
                You thought you had cash, but you ran out mid-operation because you didn't track outflows.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                No Visibility on Cash Flow
              </h3>
              <p className="text-gray-700 text-sm">
                Where is cash going? Contracts? Trips? Salaries? You don't know.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-8">
            What You Get
          </h2>
          <div className="bg-white rounded-xl p-8 shadow-md mb-8">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Multi-Bank Tracking
                  </h4>
                  <p className="text-gray-700">
                    Track cash across CBE, Awash, Dashen, and any other bank — all in one dashboard.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Multi-Currency Support (ETB + USD)
                  </h4>
                  <p className="text-gray-700">
                    Automatically convert USD to ETB using current bank rates to see your total position.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Cash Inflow vs Outflow Analytics
                  </h4>
                  <p className="text-gray-700">
                    See where cash comes from (settlements, payments) and where it goes (contracts, trips, operations).
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Low Balance Warnings
                  </h4>
                  <p className="text-gray-700">
                    Get alerts before you run out of cash so you can act before it's a problem.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Cash Summary Export
                  </h4>
                  <p className="text-gray-700">
                    Export detailed cash reports by bank, currency, and date range for your accountant.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-[var(--rama-charcoal)] mb-3">
              Key Outcomes:
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Know your total cash in ETB and USD instantly</li>
              <li>• Avoid running out of cash mid-operation</li>
              <li>• See where cash is going and control it</li>
              <li>• Make better decisions with real cash data</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-8">
            See It In Action
          </h2>
          <div className="space-y-8">
            <ScreenshotPlaceholder
              id="SS-20-CASH-SNAPSHOT"
              title="Cash Snapshot Dashboard"
              value="Your real cash position across all banks and currencies."
              imageSrc="/images/SS-20-CASH-SNAPSHOT.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-21-CASH-ANALYTICS"
                title="Inflow vs Outflow Analytics"
                value="See cash movement: where it comes from, where it goes."
                imageSrc="/images/SS-21-CASH-ANALYTICS.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-22-CASH-SUMMARY"
                title="Cash Summary Report"
                value="Detailed cash report by bank, currency, and date."
                imageSrc="/images/SS-22-CASH-SUMMARY.png"
                aspectRatio="4/3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[var(--rama-teal)]/5 to-[var(--rama-gold)]/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
                Request a Demo of Cash Management
              </h2>
              <p className="text-lg text-gray-600">
                See how we help you control your cash position.
              </p>
            </div>

            <DemoForm preSelectedModule="cash" />
          </div>
        </div>
      </section>
    </div>
  );
}
