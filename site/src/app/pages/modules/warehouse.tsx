import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { Package, CheckCircle, AlertCircle } from "lucide-react";

export function WarehouseModulePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-teal)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[var(--rama-teal)] text-white w-16 h-16 rounded-xl flex items-center justify-center">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)]">
                Warehouse & Cleaning Operations
              </h1>
              <p className="text-xl text-[var(--rama-teal)] mt-2">
                Track every kilogram — before, after, and loss %
              </p>
            </div>
          </div>
          <p className="text-xl text-[var(--rama-gold)] font-semibold mt-4">
            RARE + POWERFUL: Most ERPs don't track cleaning. We do.
          </p>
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
                Mysterious Losses
              </h3>
              <p className="text-gray-700 text-sm">
                You received 10,000kg. After cleaning, only 9,650kg. Where did 350kg go? Waste? Theft?
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                No Stock Visibility
              </h3>
              <p className="text-gray-700 text-sm">
                How much is ready to export? How much is still being cleaned? You don't know.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Quality Issues Too Late
              </h3>
              <p className="text-gray-700 text-sm">
                You find out about quality problems when the buyer rejects the shipment — too late.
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
                    Warehouse & Commodity Catalog
                  </h4>
                  <p className="text-gray-700">
                    Manage multiple warehouses and commodity types (coffee, sesame, etc.) in one system.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Stock In/Out Tracking with Bin Cards
                  </h4>
                  <p className="text-gray-700">
                    Track every movement: stock in from ECX, stock out to cleaning, stock ready for export.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Cleaning Workflow + Loss Tracking
                  </h4>
                  <p className="text-gray-700">
                    Record before weight, after weight, and calculate loss % automatically for every cleaning batch.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Quality Control (QC) Flags
                  </h4>
                  <p className="text-gray-700">
                    Flag quality issues during cleaning and track them to avoid shipping bad batches.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Stock Ready for Export Dashboard
                  </h4>
                  <p className="text-gray-700">
                    See at a glance how much stock is cleaned, QC-passed, and ready to ship.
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
              <li>• Track every kilogram before and after cleaning</li>
              <li>• Reduce loss with visibility and accountability</li>
              <li>• Know what's ready to export vs still being cleaned</li>
              <li>• Catch quality issues early with QC tracking</li>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-30-WH-STOCK-LEVELS"
                title="Warehouse Stock Levels"
                value="See stock by warehouse, commodity, and status."
                imageSrc="/images/SS-30-WH-STOCK-LEVELS.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-31-WH-CLEANING-REPORT"
                title="Cleaning & Loss Report"
                value="Track before/after weight and loss % for every batch."
                imageSrc="/images/SS-31-WH-CLEANING-REPORT.png"
                aspectRatio="4/3"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-32-WH-DASHBOARD"
                title="Warehouse KPI Dashboard"
                value="Total stock, cleaning progress, export-ready — at a glance."
                imageSrc="/images/SS-32-WH-DASHBOARD.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-33-WH-QC"
                title="QC Failures & Quality Analysis"
                value="Flag and track quality issues to maintain standards."
                imageSrc="/images/SS-33-WH-QC.png"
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
                Request a Demo of Warehouse & Cleaning
              </h2>
              <p className="text-lg text-gray-600">
                See how we help you reduce loss and control quality.
              </p>
            </div>

            <DemoForm preSelectedModule="warehouse" />
          </div>
        </div>
      </section>
    </div>
  );
}
