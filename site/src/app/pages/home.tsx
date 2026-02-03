import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { SeoHead } from "@/app/components/seo-head";
import {
  DollarSign,
  FileText,
  Package,
  TrendingDown,
  Truck,
  TrendingUp,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";

export function HomePage() {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  const screenshots = [
    {
      id: "SS-00-EXEC-DASHBOARD-HERO",
      title: "Executive Dashboard",
      value: "Know everything at a glance — from cash to contracts to trucks.",
      imageSrc: "/images/SS-00-EXEC-DASHBOARD-HERO.png",
    },
    {
      id: "SS-10-ECX-CONTRACT-LIST",
      title: "ECX Contract List",
      value: "Never miss an ECX deadline.",
      imageSrc: "/images/SS-10-ECX-CONTRACT-LIST.png",
    },
    {
      id: "SS-20-CASH-SNAPSHOT",
      title: "Cash Snapshot",
      value: "See real cash in ETB & USD instantly.",
      imageSrc: "/images/SS-20-CASH-SNAPSHOT.png",
    },
    {
      id: "SS-30-WH-STOCK-LEVELS",
      title: "Warehouse Stock Levels",
      value: "Know what's ready to export.",
      imageSrc: "/images/SS-30-WH-STOCK-LEVELS.png",
    },
    {
      id: "SS-31-WH-CLEANING-REPORT",
      title: "Cleaning & Loss Report",
      value: "Track every kilogram lost in cleaning.",
      imageSrc: "/images/SS-31-WH-CLEANING-REPORT.png",
    },
    {
      id: "SS-40-FLEET-LIVE-MAP",
      title: "Fleet Live Map",
      value: "See where your trucks are right now.",
      imageSrc: "/images/SS-40-FLEET-LIVE-MAP.png",
    },
    {
      id: "SS-50-WEEKLY-STORY",
      title: "Weekly Story Mode",
      value: "Get a simple story of what happened this week.",
    },
  ];

  return (
    <div>
      <SeoHead
        title="Home - Command Center for Ethiopian Import/Export Operations"
        description="Run your Import/Export operation from one Command Center. Track ECX contracts, cash, warehouse cleaning, fleet trips, and settlement in one system."
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-[var(--rama-teal)]/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--rama-charcoal)] mb-6 leading-tight">
                Run your Import/Export operation from one Command Center
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                ECX contracts, cash, warehouse cleaning, fleet trips, and settlement — all tracked in one system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-[var(--rama-gold)] text-white px-8 py-4 rounded-lg hover:bg-[var(--rama-gold-dark)] transition-colors shadow-lg hover:shadow-xl text-center font-medium"
                >
                  Request Demo
                </Link>
                <Link
                  to="/product"
                  className="border-2 border-[var(--rama-teal)] text-[var(--rama-teal)] px-8 py-4 rounded-lg hover:bg-[var(--rama-teal)] hover:text-white transition-colors text-center font-medium"
                >
                  View Modules
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[var(--rama-teal)]/20 to-[var(--rama-gold)]/20 blur-2xl rounded-3xl" />
              <div className="relative transform perspective-1000 rotate-y-12">
                <ScreenshotPlaceholder
                  id="SS-00-EXEC-DASHBOARD-HERO"
                  title="Executive Dashboard (Command Center)"
                  value="Know everything at a glance — from cash to contracts to trucks."
                  aspectRatio="16/9"
                  className="shadow-2xl"
                  imageSrc="/images/SS-00-EXEC-DASHBOARD-HERO.png"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Control - KPI Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
              What You Control
            </h2>
            <p className="text-lg text-gray-600">
              Six critical numbers, always updated
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-green-500 text-white p-3 rounded-lg">
                  <DollarSign className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-green-700">ETB + USD</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Cash Position
              </h3>
              <p className="text-sm text-gray-600">
                Real-time balance across all banks and currencies
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-500 text-white p-3 rounded-lg">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-blue-700">12</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Active ECX Contracts
              </h3>
              <p className="text-sm text-gray-600">
                Track deliveries, deadlines, and settlements
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-purple-500 text-white p-3 rounded-lg">
                  <Package className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-purple-700">45 tons</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Stock Ready for Export
              </h3>
              <p className="text-sm text-gray-600">
                Cleaned, QC-passed, ready to ship
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-orange-500 text-white p-3 rounded-lg">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-orange-700">2.3%</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Cleaning Loss %
              </h3>
              <p className="text-sm text-gray-600">
                Monitor quality and minimize waste
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-teal-500 text-white p-3 rounded-lg">
                  <Truck className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-teal-700">8</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Trucks on Road
              </h3>
              <p className="text-sm text-gray-600">
                Live GPS tracking and trip progress
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-yellow-500 text-white p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-yellow-700">+18%</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--rama-charcoal)] mb-2">
                Monthly Profit
              </h3>
              <p className="text-sm text-gray-600">
                See profit per contract and per trip
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full lg:w-1/2">
              <ScreenshotPlaceholder
                id="SS-01-KPI-STRIP"
                title="KPI Dashboard Strip"
                value="All your critical numbers in one view"
                aspectRatio="16/9"
                imageSrc="/images/SS-01-KPI-STRIP.png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Module Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
              Four Powerful Modules
            </h2>
            <p className="text-lg text-gray-600">
              Each one solves a specific pain point
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-[var(--rama-charcoal)] mb-3">
                ECX & Contract Tracking
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">Problem:</span> Miss a pickup deadline? Lose your contract.
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-green-600">Outcome:</span> Never miss a deadline. Track every stage from purchase to settlement.
                </p>
              </div>
              <Link
                to="/modules/ecx"
                className="inline-flex items-center text-[var(--rama-teal)] font-medium hover:text-[var(--rama-teal-dark)] transition-colors"
              >
                See module <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="bg-[var(--rama-gold)] text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-[var(--rama-charcoal)] mb-3">
                Cash Management
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">Problem:</span> You have cash in 3 banks, 2 currencies. What's the real number?
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-green-600">Outcome:</span> See your total cash in ETB and USD instantly.
                </p>
              </div>
              <Link
                to="/modules/cash"
                className="inline-flex items-center text-[var(--rama-teal)] font-medium hover:text-[var(--rama-teal-dark)] transition-colors"
              >
                See module <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="bg-[var(--rama-teal)] text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-[var(--rama-charcoal)] mb-3">
                Warehouse & Cleaning Operations
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">Problem:</span> Lost 500kg in cleaning. Where did it go?
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-green-600">Outcome:</span> Track every kilogram before, after, and loss %.
                </p>
              </div>
              <Link
                to="/modules/warehouse"
                className="inline-flex items-center text-[var(--rama-teal)] font-medium hover:text-[var(--rama-teal-dark)] transition-colors"
              >
                See module <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="bg-[var(--rama-gold)] text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-[var(--rama-charcoal)] mb-3">
                Fleet & Trip Profitability
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">Problem:</span> Which trips made money? Which lost?
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-green-600">Outcome:</span> See profit per trip. Get paid faster with better invoicing.
                </p>
              </div>
              <Link
                to="/modules/fleet"
                className="inline-flex items-center text-[var(--rama-teal)] font-medium hover:text-[var(--rama-teal-dark)] transition-colors"
              >
                See module <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Rama TradeOps is Different */}
      <section className="py-16 bg-[var(--rama-charcoal)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Rama TradeOps ERP is Different
            </h2>
            <p className="text-lg text-gray-300">
              Built specifically for Ethiopian import/export businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="bg-[var(--rama-teal)] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Built for ECX-driven operations
              </h3>
              <p className="text-gray-300">
                The only ERP that understands ECX contract lifecycles, pickup deadlines, and settlement flows.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="bg-[var(--rama-gold)] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Tracks cleaning + losses (rare)
              </h3>
              <p className="text-gray-300">
                Most ERPs don't track cleaning operations. We do — because every kilogram counts.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="bg-[var(--rama-teal)] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Shows profit per trip + cash reality
              </h3>
              <p className="text-gray-300">
                Know which trips made money and see your actual cash position across banks and currencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshot Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
              See It In Action
            </h2>
            <p className="text-lg text-gray-600">
              Real screens from the Rama TradeOps system
            </p>
          </div>

          {/* Active Screenshot */}
          <div className="mb-8">
            <ScreenshotPlaceholder
              id={screenshots[activeScreenshot].id}
              title={screenshots[activeScreenshot].title}
              value={screenshots[activeScreenshot].value}
              imageSrc={screenshots[activeScreenshot].imageSrc}
              aspectRatio="16/9"
            />
          </div>

          {/* Screenshot Selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.id}
                onClick={() => setActiveScreenshot(index)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  activeScreenshot === index
                    ? "border-[var(--rama-teal)] bg-[var(--rama-teal)]/5"
                    : "border-gray-200 hover:border-[var(--rama-teal)]/50"
                }`}
              >
                <p className="text-xs font-mono text-[var(--rama-teal)] mb-1">
                  {screenshot.id.split("-")[1]}
                </p>
                <p className="text-sm font-semibold text-[var(--rama-charcoal)]">
                  {screenshot.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Demo Form */}
      <section className="py-16 bg-gradient-to-br from-[var(--rama-teal)]/5 to-[var(--rama-gold)]/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
                Ready to Control Your Operations?
              </h2>
              <p className="text-lg text-gray-600">
                Get a personalized demo and see how Rama TradeOps works for your business.
              </p>
            </div>

            <DemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
