import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "How It Works - CyberShield HER",
  description: "Learn how our AI detects fake social media accounts",
}

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-background)] to-[var(--color-surface)]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">How Our AI Works</h1>
          <p className="text-xl text-[var(--color-text-secondary)]">
            A transparent breakdown of our detection methodology
          </p>
        </div>

        <div className="space-y-12">
          {/* Step 1 */}
          <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="flex gap-8 md:gap-12 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3">Data Collection</h3>
                <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                  Our system securely analyzes publicly available profile information including username, bio,
                  follower/following ratios, posting patterns, account creation date, and profile metadata without
                  storing any personal data.
                </p>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li>✓ Public profile information only</li>
                  <li>✓ No private messages accessed</li>
                  <li>✓ Data not stored permanently</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="flex gap-8 md:gap-12 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3">Feature Extraction</h3>
                <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                  We extract meaningful features from the raw data, analyzing behavioral patterns, linguistic
                  indicators, visual anomalies, and metadata to create a comprehensive profile.
                </p>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li>✓ Behavioral analysis</li>
                  <li>✓ Natural Language Processing (NLP)</li>
                  <li>✓ Image similarity detection</li>
                  <li>✓ Metadata pattern matching</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="flex gap-8 md:gap-12 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3">ML Classification</h3>
                <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                  Our trained machine learning model processes the extracted features and compares them against patterns
                  of known fake accounts, spam, and authentic profiles.
                </p>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li>✓ Scikit-learn classification</li>
                  <li>✓ TF-IDF text analysis</li>
                  <li>✓ Pattern recognition</li>
                  <li>✓ Ensemble methods</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 md:p-12">
            <div className="flex gap-8 md:gap-12 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3">Risk Assessment & Reporting</h3>
                <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                  The model outputs a risk probability and identifies specific red flags. We present this in an
                  easy-to-understand format with actionable safety recommendations.
                </p>
                <ul className="space-y-2 text-[var(--color-text-secondary)]">
                  <li>✓ Risk percentage calculation</li>
                  <li>✓ Red flag identification</li>
                  <li>✓ Safety tip generation</li>
                  <li>✓ Real-time reporting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 bg-[var(--color-surface)]/50 border border-white/10 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Frontend</h4>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>Next.js</li>
                <li>React 19</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Backend & ML</h4>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>Python Flask</li>
                <li>Scikit-learn</li>
                <li>TF-IDF</li>
                <li>Machine Learning Models</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Data Processing</h4>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li>NLP Processing</li>
                <li>Feature Engineering</li>
                <li>Pattern Recognition</li>
                <li>Real-time Analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
