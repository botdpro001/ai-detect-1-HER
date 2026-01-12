import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"

export const metadata = {
  title: "CyberShield HER - AI Fake Account Detector",
  description: "Protect yourself from fake social media accounts, scams, and identity fraud with AI-powered detection.",
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-background)] to-[var(--color-surface)]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Protect Your Digital Identity
            </h1>
            <p className="text-xl text-[var(--color-text-secondary)] mb-8 leading-relaxed">
              CyberShield HER uses advanced AI to detect fake social media accounts, impersonation, and scams. Stay safe
              online with intelligent analysis and real-time protection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/detector"
                className="bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] hover:opacity-90 transition text-white px-8 py-4 rounded-lg font-semibold text-center"
              >
                Start Detection
              </Link>
              <Link
                href="/how-it-works"
                className="border-2 border-white/30 hover:border-white/60 transition text-white px-8 py-4 rounded-lg font-semibold text-center"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative h-96 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-primary)]/30 to-[var(--color-accent-bright)]/30 rounded-3xl blur-3xl"></div>
            <div className="relative w-full h-full bg-[var(--color-surface)]/40 backdrop-blur border border-white/10 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-white text-sm">AI-Powered Detection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--color-surface)]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose CyberShield HER?</h2>
            <p className="text-xl text-[var(--color-text-secondary)]">
              Comprehensive protection powered by machine learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Instant Analysis</h3>
              <p className="text-[var(--color-text-secondary)]">
                Get real-time detection results in seconds using advanced machine learning algorithms.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Multi-Platform</h3>
              <p className="text-[var(--color-text-secondary)]">
                Analyze accounts across Facebook, Instagram, Twitter, LinkedIn, TikTok, and more.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Accurate Results</h3>
              <p className="text-[var(--color-text-secondary)]">
                High-precision detection with detailed risk assessment and actionable safety tips.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Free & Accessible</h3>
              <p className="text-[var(--color-text-secondary)]">
                Easy-to-use interface designed for everyone, especially women and vulnerable communities.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Women-Focused</h3>
              <p className="text-[var(--color-text-secondary)]">
                Specifically designed to protect women from impersonation, harassment, and fraud.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Transparent AI</h3>
              <p className="text-[var(--color-text-secondary)]">
                Understand how our AI works with clear explanations of detection methodology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Protect Yourself?</h2>
          <p className="text-xl text-[var(--color-text-secondary)] mb-8">
            Start analyzing social media accounts today and stay safe from fake accounts and scams.
          </p>
          <Link
            href="/detector"
            className="inline-block bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] hover:opacity-90 transition text-white px-10 py-4 rounded-lg font-semibold text-lg"
          >
            Launch Detector
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
