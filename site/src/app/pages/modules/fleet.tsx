import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { Truck, CheckCircle, AlertCircle } from "lucide-react";

export function FleetModulePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-gold)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[var(--rama-gold)] text-white w-16 h-16 rounded-xl flex items-center justify-center">
              <Truck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)]">
                Fleet & Transport
              </h1>
              <p className="text-xl text-[var(--rama-gold)] mt-2">
                Know which trips made money — and get paid faster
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
                Which Trips Made Money?
              </h3>
              <p className="text-gray-700 text-sm">
                8 trucks to Djibouti last month. Which trips were profitable? Which lost money? You don't know.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Where Are My Trucks?
              </h3>
              <p className="text-gray-700 text-sm">
                Managing truck locations with phone calls is chaotic. You need live GPS visibility.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                Unpaid Invoices
              </h3>
              <p className="text-gray-700 text-sm">
                Which clients haven't paid? When is payment due? You lose track in Excel.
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
                    Vehicle & Driver Registry
                  </h4>
                  <p className="text-gray-700">
                    Manage all trucks, trailers, and drivers with their documents and licenses in one place.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Trip Planning + Execution Tracking
                  </h4>
                  <p className="text-gray-700">
                    Plan trips (route, cargo, driver) and track execution from start to delivery.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Live GPS Map + Geofence Alerts
                  </h4>
                  <p className="text-gray-700">
                    See where every truck is right now. Get alerts when trucks enter/exit geofences.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Maintenance & Accident Log
                  </h4>
                  <p className="text-gray-700">
                    Track service history, upcoming maintenance, and accident records for all vehicles.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Trip Profitability (Revenue vs Expense)
                  </h4>
                  <p className="text-gray-700">
                    See revenue, expenses, and profit for each trip — know which routes make money.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[var(--rama-charcoal)] mb-1">
                    Invoicing + Overdue Invoice Tracking
                  </h4>
                  <p className="text-gray-700">
                    Generate invoices for trips and track overdue payments so you get paid faster.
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
              <li>• See where all trucks are in real-time with GPS</li>
              <li>• Know which trips are profitable before you commit</li>
              <li>• Get paid faster with better invoicing and tracking</li>
              <li>• Reduce maintenance surprises with proper logs</li>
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
              id="SS-40-FLEET-LIVE-MAP"
              title="Fleet Live GPS Map"
              value="See where every truck is right now with geofence alerts."
              imageSrc="/images/SS-40-FLEET-LIVE-MAP.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-41-FLEET-DASHBOARD"
                title="Fleet Operations Dashboard"
                value="Active trips, trucks on road, upcoming maintenance."
                imageSrc="/images/SS-41-FLEET-DASHBOARD.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-42-TRIP-PROFIT"
                title="Trip Revenue, Expense & Profit"
                value="See exactly which trips made money and which didn't."
                aspectRatio="4/3"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-43-MAINTENANCE"
                title="Service & Maintenance Logs"
                value="Track vehicle service history and upcoming maintenance."
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-44-INVOICES"
                title="Overdue Invoices List"
                value="Know who hasn't paid and follow up faster."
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
                Request a Demo of Fleet & Transport
              </h2>
              <p className="text-lg text-gray-600">
                See how we help you control your fleet and increase profitability.
              </p>
            </div>

            <DemoForm preSelectedModule="fleet" />
          </div>
        </div>
      </section>
    </div>
  );
}
