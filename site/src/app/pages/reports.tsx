import { Link } from "react-router";
import { ScreenshotPlaceholder } from "@/app/components/screenshot-placeholder";
import { DemoForm } from "@/app/components/demo-form";
import { BarChart3, FileText, TrendingUp, Book } from "lucide-react";

export function ReportsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--rama-teal)]/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--rama-teal)] text-white rounded-xl mb-6">
              <BarChart3 className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--rama-charcoal)] mb-6">
              Reports & Intelligence
            </h1>
            <p className="text-xl text-gray-600">
              Turn raw data into actionable insights — with a special "Weekly Story Mode" for busy owners.
            </p>
          </div>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-8">
            Built-In Reports
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[var(--rama-teal)] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--rama-charcoal)]">
                  Monthly Operations Report
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                Comprehensive monthly summary: cash flow, contracts completed, trips executed, and profitability.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Total cash in/out</li>
                <li>• Contracts purchased vs settled</li>
                <li>• Trips completed and revenue</li>
                <li>• Month-over-month comparison</li>
              </ul>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[var(--rama-teal)] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-500 text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--rama-charcoal)]">
                  Warehouse Loss Report
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                Track cleaning efficiency: before weight, after weight, loss %, and trends over time.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Loss % by commodity type</li>
                <li>• Loss trends over time</li>
                <li>• Most/least efficient batches</li>
                <li>• Cost of losses in ETB</li>
              </ul>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[var(--rama-teal)] transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-500 text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--rama-charcoal)]">
                  Fleet Profitability Report
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                See which routes and trips make money: revenue vs expenses, profit margins, and trends.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Profit by route (Addis-Djibouti, etc.)</li>
                <li>• Most profitable trips</li>
                <li>• Average profit per kilometer</li>
                <li>• Unprofitable routes to avoid</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[var(--rama-gold)]/10 to-[var(--rama-gold)]/20 border-2 border-[var(--rama-gold)] rounded-xl p-8 relative overflow-hidden">
              <div className="absolute top-2 right-2 bg-[var(--rama-gold)] text-white text-xs font-semibold px-3 py-1 rounded-full">
                SPECIAL
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[var(--rama-gold)] text-white w-12 h-12 rounded-lg flex items-center justify-center">
                  <Book className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--rama-charcoal)]">
                  Weekly Story Mode
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                A simple narrative of what happened this week — no charts, just clarity. Perfect for busy owners.
              </p>
              <div className="bg-white rounded-lg p-4 text-sm text-gray-700 italic border-l-4 border-[var(--rama-gold)]">
                "This week you received 3 new ECX contracts worth 4.2M ETB. You cleaned 8 tons with 2.1% loss. 6 trips completed — 4 profitable, 2 lost money. Cash dropped by 800K ETB. One truck needs maintenance."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Story Mode Matters */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-6 text-center">
              Why "Weekly Story Mode" Matters
            </h2>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <p className="text-lg text-gray-700 mb-6">
                Most business owners don't have time to analyze charts and tables. They need to know:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--rama-gold)] font-bold text-xl">1.</span>
                  <span><strong>What happened this week?</strong> — New contracts, deliveries, trips completed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--rama-gold)] font-bold text-xl">2.</span>
                  <span><strong>Am I making or losing money?</strong> — Cash position and profitability trends</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--rama-gold)] font-bold text-xl">3.</span>
                  <span><strong>What needs my attention?</strong> — Urgent items: overdue pickups, low cash, maintenance</span>
                </li>
              </ul>
              <p className="text-lg text-gray-700 mt-6">
                Weekly Story Mode delivers all of this in plain language — no Excel skills required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[var(--rama-charcoal)] mb-8">
            See the Reports
          </h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScreenshotPlaceholder
                id="SS-50-WEEKLY-STORY"
                title="Weekly Story Mode Report"
                value="A simple narrative of what happened this week — clarity over complexity."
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
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[var(--rama-teal)]/5 to-[var(--rama-gold)]/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--rama-charcoal)] mb-4">
                See Our Reporting in Action
              </h2>
              <p className="text-lg text-gray-600">
                Get insights that help you make better decisions — fast.
              </p>
            </div>

            <DemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
