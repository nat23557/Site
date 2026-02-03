import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { FileText, CheckCircle, AlertCircle } from "lucide-react";

export function ECXModulePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-teal)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[var(--rama-teal)] text-white w-16 h-16 rounded-xl flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)]">
                ECX & Contract Tracking
              </h1>
              <p className="text-xl text-[var(--rama-teal)] mt-2">
                Never miss an ECX deadline again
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
                Missed Deadlines
              </h3>
              <p className="text-gray-700 text-sm">
                One missed pickup deadline means losing the entire contract and your deposit.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Lost Track of Settlement
              </h3>
              <p className="text-gray-700 text-sm">
                Forget when payment is due? You lose money and credibility with ECX.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Contract vs Stock Mismatch
              </h3>
              <p className="text-gray-700 text-sm">
                You bought 10 tons on contract but only have 9.5 tons in the warehouse. Where's the rest?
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
                    Full Contract Lifecycle Tracking
                  </h4>
                  <p className="text-gray-700">
                    From "Purchased" to "Delivered" to "Cleaned" to "Exported" to "Settled" — see exactly where each contract is.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Automatic Deadline Alerts
                  </h4>
                  <p className="text-gray-700">
                    Get alerts for pickup deadlines, cleaning deadlines, export deadlines, and settlement dates.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Contract vs Physical Stock Reconciliation
                  </h4>
                  <p className="text-gray-700">
                    Match contract quantities with actual warehouse stock automatically.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Settlement Visibility
                  </h4>
                  <p className="text-gray-700">
                    Know when settlement payments are due and track when they're received.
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
              <li>• Never miss an ECX deadline</li>
              <li>• Avoid contract penalties and lost deposits</li>
              <li>• Know exactly which contracts are profitable</li>
              <li>• Get paid on time with settlement tracking</li>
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
              id="SS-10-ECX-CONTRACT-LIST"
              title="ECX Contract List"
              value="See all active contracts, their status, and upcoming deadlines."
              imageSrc="/images/SS-10-ECX-CONTRACT-LIST.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-11-ECX-CONTRACT-DETAIL"
                title="Contract Timeline & Detail"
                value="Track every stage with dates, documents, and progress."
                imageSrc="/images/SS-11-ECX-CONTRACT-DETAIL.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-12-ECX-CONSOLE"
                title="Pickup & Overdue Console"
                value="Urgent: what needs pickup today, what's overdue."
                imageSrc="/images/SS-12-ECX-CONSOLE.png"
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
                Request a Demo of ECX Tracking
              </h2>
              <p className="text-lg text-gray-600">
                See how we help you never miss another deadline.
              </p>
            </div>

            <DemoForm preSelectedModule="ecx" />
          </div>
        </div>
      </section>
    </div>
  );
}
