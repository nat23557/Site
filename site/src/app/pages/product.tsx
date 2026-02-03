import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { SeoHead } from "@/app/components/seo-head";
import {
  LayoutDashboard,
  FileText,
  DollarSign,
  Package,
  Truck,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  MapPin,
} from "lucide-react";

export function ProductPage() {
  return (
    <div>
      <SeoHead
        title="Product - Rama TradeOps ERP"
        description="Modular ERP system designed for Ethiopian import/export businesses. Track ECX contracts, cash, warehouse cleaning, fleet, and reports."
      />
      {/* Product Intro */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-[var(--rama-teal)]/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)] mb-6">
              Rama TradeOps ERP
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Modular system designed for Ethiopian import/export businesses operating with ECX
            </p>
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg hover:shadow-xl font-medium"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Executive Command Center Module */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                  Executive Command Center
                </h2>
              </div>

              <p className="text-lg text-gray-600 mb-6">
                One screen overview for business owners who need to know everything — fast.
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    See cash, contracts, stock, trucks, and profit at a glance
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Real-time KPIs updated automatically from all modules
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Alerts for urgent items: overdue pickups, low cash, maintenance due
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-semibold text-[var(--rama-charcoal)] mb-2">
                  Key Outcomes:
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Control your entire operation from one screen</li>
                  <li>• Spot problems before they become expensive</li>
                  <li>• Make decisions based on real numbers, not guesses</li>
                </ul>
              </div>
            </div>

            <div>
              <ScreenshotPlaceholder
                id="SS-00-EXEC-DASHBOARD-HERO"
                title="Executive Dashboard"
                value="Your command center: cash, contracts, stock, fleet, and profit in one view."
                imageSrc="/images/SS-00-EXEC-DASHBOARD-HERO.png"
                aspectRatio="16/9"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ECX & Contract Tracking Module */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                ECX & Contract Tracking Module
              </h2>
            </div>
            <p className="text-xl text-[var(--rama-gold)] font-semibold mb-4">
              KEY DIFFERENTIATOR
            </p>
            <p className="text-lg text-gray-600">
              The only ERP built specifically for ECX contract lifecycles in Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                The Problem
              </h3>
              <p className="text-gray-700">
                Miss a pickup deadline? You lose the contract and your deposit. Forget when settlement is due? You lose money. Can't reconcile physical stock with contract quantities? Chaos.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                What It Does
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Track full contract lifecycle: Purchased → Delivered → Cleaned → Exported → Settled</li>
                <li>• Automatic deadline alerts (pickup, cleaning, export, settlement)</li>
                <li>• Reconcile contract quantities with physical warehouse stock</li>
                <li>• Settlement visibility: know when payments are due and received</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h4 className="font-semibold text-[var(--rama-charcoal)] mb-3">
              Key Outcomes:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Never miss an ECX deadline</li>
              <li>• Avoid contract penalties and lost deposits</li>
              <li>• Know exactly which contracts are profitable</li>
              <li>• Get paid on time with settlement tracking</li>
            </ul>
          </div>

          <div className="space-y-6">
            <ScreenshotPlaceholder
              id="SS-10-ECX-CONTRACT-LIST"
              title="ECX Contract List"
              value="See all active contracts, their status, and upcoming deadlines in one view."
              imageSrc="/images/SS-10-ECX-CONTRACT-LIST.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-11-ECX-CONTRACT-DETAIL"
                title="Contract Timeline & Detail"
                value="Track every stage: from purchase to settlement, with dates and documents."
                imageSrc="/images/SS-11-ECX-CONTRACT-DETAIL.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-12-ECX-CONSOLE"
                title="Pickup & Overdue Console"
                value="Urgent view: what needs to be picked up today, what's overdue."
                imageSrc="/images/SS-12-ECX-CONSOLE.png"
                aspectRatio="4/3"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg font-medium"
            >
              Request Demo of This Module
            </Link>
          </div>
        </div>
      </section>

      {/* Cash Management Module */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[var(--rama-gold)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                Cash Management Module
              </h2>
            </div>
            <p className="text-lg text-gray-600">
              Know your real cash position across all banks and currencies — instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                The Problem
              </h3>
              <p className="text-gray-700">
                You have cash in 3 banks: CBE, Awash, Dashen. Some in ETB, some in USD. What's your real cash position? Most businesses use Excel. It's wrong by the time you finish calculating.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                What It Does
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Multi-bank tracking (CBE, Awash, Dashen, etc.)</li>
                <li>• Multi-currency support (ETB + USD)</li>
                <li>• Auto conversion using current bank rates</li>
                <li>• Cash inflow vs outflow analytics</li>
                <li>• Low balance warnings before you run out</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h4 className="font-semibold text-[var(--rama-charcoal)] mb-3">
              Key Outcomes:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Know your total cash in ETB and USD instantly</li>
              <li>• Avoid running out of cash mid-operation</li>
              <li>• See where cash is going (contracts, trips, operations)</li>
              <li>• Export cash summaries for your accountant</li>
            </ul>
          </div>

          <div className="space-y-6">
            <ScreenshotPlaceholder
              id="SS-20-CASH-SNAPSHOT"
              title="Cash Snapshot Dashboard"
              value="See your real cash in ETB & USD across all banks in one view."
              imageSrc="/images/SS-20-CASH-SNAPSHOT.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-21-CASH-ANALYTICS"
                title="Inflow vs Outflow Chart"
                value="Visualize cash movement: where it comes from, where it goes."
                imageSrc="/images/SS-21-CASH-ANALYTICS.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-22-CASH-SUMMARY"
                title="Cash Summary Report"
                value="Detailed cash report by bank, currency, and date range."
                imageSrc="/images/SS-22-CASH-SUMMARY.png"
                aspectRatio="4/3"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg font-medium"
            >
              Request Demo of This Module
            </Link>
          </div>
        </div>
      </section>

      {/* Warehouse & Cleaning Module */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                Warehouse & Cleaning Operations Module
              </h2>
            </div>
            <p className="text-xl text-[var(--rama-gold)] font-semibold mb-4">
              RARE + POWERFUL
            </p>
            <p className="text-lg text-gray-600">
              Most ERPs don't track cleaning. We do — because every kilogram counts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                The Problem
              </h3>
              <p className="text-gray-700">
                You received 10,000kg from ECX. After cleaning, only 9,650kg is export-ready. Where did 350kg go? Was it waste, stones, or theft? You don't know — and that costs money.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                What It Does
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Warehouse & commodity catalog</li>
                <li>• Stock in/out tracking with bin cards</li>
                <li>• Cleaning workflow: before weight, after weight, loss %</li>
                <li>• QC flags for quality issues</li>
                <li>• Stock ready for export dashboard</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h4 className="font-semibold text-[var(--rama-charcoal)] mb-3">
              Key Outcomes:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Track every kilogram before and after cleaning</li>
              <li>• Reduce loss with visibility and accountability</li>
              <li>• Know what's ready to export vs what's still being cleaned</li>
              <li>• Spot quality issues early with QC tracking</li>
            </ul>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-30-WH-STOCK-LEVELS"
                title="Warehouse Stock Levels"
                value="See stock by warehouse, commodity, and status (raw / cleaning / ready)."
                imageSrc="/images/SS-30-WH-STOCK-LEVELS.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-31-WH-CLEANING-REPORT"
                title="Cleaning & Loss Report"
                value="Track before/after weight and loss % for every cleaning batch."
                imageSrc="/images/SS-31-WH-CLEANING-REPORT.png"
                aspectRatio="4/3"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-32-WH-DASHBOARD"
                title="Warehouse KPI Dashboard"
                value="Total stock, cleaning progress, export-ready quantities — at a glance."
                imageSrc="/images/SS-32-WH-DASHBOARD.png"
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-33-WH-QC"
                title="QC Failures & Quality Analysis"
                value="Flag and track quality issues to maintain export standards."
                imageSrc="/images/SS-33-WH-QC.png"
                aspectRatio="4/3"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg font-medium"
            >
              Request Demo of This Module
            </Link>
          </div>
        </div>
      </section>

      {/* Fleet & Transport Module */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[var(--rama-gold)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                Fleet & Transport Module
              </h2>
            </div>
            <p className="text-lg text-gray-600">
              Know where your trucks are, which trips made money, and get paid faster.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                The Problem
              </h3>
              <p className="text-gray-700">
                You sent 8 trucks to Djibouti last month. Which trips made money? Which lost? Are invoices paid? Where are the trucks right now? You're managing this with phone calls and Excel.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                What It Does
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Vehicle & driver registry</li>
                <li>• Trip planning + execution tracking</li>
                <li>• Live GPS map + geofence alerts</li>
                <li>• Maintenance & accident log</li>
                <li>• Trip profitability: revenue vs expenses</li>
                <li>• Invoicing & overdue invoice tracking</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h4 className="font-semibold text-[var(--rama-charcoal)] mb-3">
              Key Outcomes:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>• See where all trucks are in real-time</li>
              <li>• Know which trips are profitable before you commit</li>
              <li>• Get paid faster with better invoicing</li>
              <li>• Reduce maintenance surprises with a proper log</li>
            </ul>
          </div>

          <div className="space-y-6">
            <ScreenshotPlaceholder
              id="SS-40-FLEET-LIVE-MAP"
              title="Fleet Live GPS Map"
              value="See where every truck is right now, with geofence alerts."
              imageSrc="/images/SS-40-FLEET-LIVE-MAP.png"
              aspectRatio="16/9"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-41-FLEET-DASHBOARD"
                title="Fleet Operations Dashboard"
                value="Active trips, trucks on road, upcoming maintenance — all in one view."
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

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg font-medium"
            >
              Request Demo of This Module
            </Link>
          </div>
        </div>
      </section>

      {/* Reports & Intelligence Module */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-[var(--rama-charcoal)]">
                Reports & Intelligence
              </h2>
            </div>
            <p className="text-lg text-gray-600">
              Turn raw data into actionable insights — with a special "Weekly Story Mode" for busy owners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h4 className="font-semibold text-[var(--rama-charcoal)] mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[var(--rama-teal)]" />
                What You Get
              </h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Monthly operations report (cash, contracts, trips)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Warehouse loss report (cleaning efficiency)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Fleet profitability report (which routes make money)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>"Weekly Story Mode"</strong> — a simple narrative for busy owners</span>
                </li>
              </ul>
            </div>

            <div className="bg-[var(--rama-gold)]/10 border-2 border-[var(--rama-gold)] rounded-xl p-8">
              <h4 className="font-semibold text-[var(--rama-charcoal)] mb-4">
                What is "Weekly Story Mode"?
              </h4>
              <p className="text-gray-700 mb-4">
                Instead of charts and tables, you get a simple story:
              </p>
              <div className="bg-white rounded-lg p-4 text-sm text-gray-700 italic border-l-4 border-[var(--rama-gold)]">
                "This week you received 3 new ECX contracts worth 4.2M ETB. You cleaned 8 tons with 2.1% loss. 6 trips were completed — 4 profitable, 2 lost money. Cash dropped by 800K ETB because you paid fuel and salaries. One truck needs maintenance."
              </div>
              <p className="text-gray-700 mt-4">
                Perfect for owners who want insights, not data overload.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-50-WEEKLY-STORY"
                title="Weekly Story Mode Report"
                value="A simple narrative of what happened this week — no charts, just clarity."
                aspectRatio="4/3"
              />
              <ScreenshotPlaceholder
                id="SS-51-REPORTS-HUB"
                title="Reports Hub"
                value="Access all reports: operations, cash, warehouse, fleet, and custom."
                aspectRatio="4/3"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-block bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg font-medium"
            >
              Request Demo of This Module
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-br from-[var(--rama-teal)]/5 to-[var(--rama-gold)]/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
                See Rama TradeOps in Action
              </h2>
              <p className="text-lg text-gray-600">
                Choose the modules that matter most to your business.
              </p>
            </div>

            <DemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
