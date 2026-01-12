import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About CyberShield HER",
  description: "Learn about our mission to protect women from online threats",
}

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-background)] to-[var(--color-surface)]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Mission Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold text-white mb-4">About CyberShield HER</h1>
          <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Empowering women and vulnerable communities with AI-powered protection against online threats
          </p>
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-4">
              CyberShield HER was created to address a critical gap in online safety for women and marginalized
              communities. We believe that everyone deserves to navigate the digital world with confidence and security.
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-4">
              Women face disproportionate risks of impersonation, harassment, and fraud on social media platforms. Our
              AI-powered solution provides immediate, actionable intelligence to protect users from fake accounts and
              malicious actors.
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
              By democratizing access to advanced cybersecurity technology, we're empowering individuals to take control
              of their digital safety.
            </p>
          </div>

          <div className="relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-primary)]/30 to-[var(--color-accent-bright)]/30 rounded-3xl blur-3xl"></div>
            <div className="relative w-full h-full bg-[var(--color-surface)]/40 backdrop-blur border border-white/10 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-white text-lg font-semibold">Women-Centric Design</p>
              </div>
            </div>
          </div>
        </div>

        {/* Problem */}
        <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-white mb-8">The Problem We Solve</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-red-400 mb-3">Current Challenges</h4>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex gap-2">
                  <span className="text-red-400">✗</span>
                  <span>Women face 35% higher rates of account impersonation</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-400">✗</span>
                  <span>Social platforms struggle to identify fake accounts</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-400">✗</span>
                  <span>Online harassment often goes undetected</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-400">✗</span>
                  <span>Identity fraud targets vulnerable communities</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-green-400 mb-3">Our Solution</h4>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>AI-powered detection of fake accounts</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Real-time risk assessment and alerts</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Actionable safety recommendations</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Free and accessible to everyone</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="bg-[var(--color-surface)]/50 border border-white/10 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
            We envision a digital world where women and vulnerable communities can participate safely and confidently.
            By combining advanced AI, transparent methodology, and a deep commitment to user privacy, we're building the
            future of personal digital security.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--color-background)]/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-2">Global Impact</h4>
              <p className="text-[var(--color-text-secondary)] text-sm">
                Reaching millions of users worldwide with multilingual detection
              </p>
            </div>
            <div className="bg-[var(--color-background)]/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-2">Privacy First</h4>
              <p className="text-[var(--color-text-secondary)] text-sm">
                Protecting user data with transparent security practices
              </p>
            </div>
            <div className="bg-[var(--color-background)]/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-2">Continuous Innovation</h4>
              <p className="text-[var(--color-text-secondary)] text-sm">
                Evolving our AI to stay ahead of emerging threats
              </p>
            </div>
          </div>
        </div>

        {/* Future Plans */}
        <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-8">Future Enhancements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-[var(--color-brand-primary)] mb-4">Coming Soon</h4>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Cyberbullying detection</span>
                </li>
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Phishing profile detection</span>
                </li>
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Profile verification badges</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[var(--color-brand-primary)] mb-4">Long-term Goals</h4>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Mobile app for iOS and Android</span>
                </li>
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Multilingual support (50+ languages)</span>
                </li>
                <li className="flex gap-2">
                  <span>→</span>
                  <span>Integration with major platforms</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
