"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useState } from "react"

interface Platform {
  id: string
  name: string
  icon: string
  color: string
  description: string
}

const platforms: Platform[] = [
  {
    id: "facebook",
    name: "Facebook",
    icon: "f",
    color: "from-blue-500 to-blue-600",
    description: "Detect fake Facebook profiles",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "📷",
    color: "from-pink-500 to-purple-600",
    description: "Analyze Instagram accounts",
  },
  {
    id: "twitter",
    name: "Twitter / X",
    icon: "𝕏",
    color: "from-gray-700 to-gray-800",
    description: "Check Twitter authenticity",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "in",
    color: "from-blue-600 to-blue-700",
    description: "Verify LinkedIn profiles",
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "♪",
    color: "from-black to-gray-800",
    description: "Scan TikTok accounts",
  },
  {
    id: "snapchat",
    name: "Snapchat",
    icon: "👻",
    color: "from-yellow-300 to-yellow-400",
    description: "Analyze Snapchat profiles",
  },
]

export default function Detector() {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-background)] to-[var(--color-surface)]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">Fake Account Detector</h1>
          <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Select a social media platform and analyze any profile to determine if it's real or fake.
          </p>
        </div>

        {!selectedPlatform ? (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className="group bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8 hover:border-white/30 transition text-left"
                >
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-2xl font-bold text-white mb-4 group-hover:scale-110 transition`}
                  >
                    {platform.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">{platform.name}</h3>
                  <p className="text-[var(--color-text-secondary)]">{platform.description}</p>
                </button>
              ))}
            </div>

            <div className="bg-[var(--color-surface)]/50 border border-white/10 rounded-2xl p-8 text-center">
              <p className="text-[var(--color-text-secondary)] mb-4">More platforms coming soon</p>
              <p className="text-sm text-[var(--color-text-secondary)]/70">
                We're constantly expanding our detection capabilities to cover more social media platforms.
              </p>
            </div>
          </div>
        ) : (
          <PlatformAnalyzer
            platform={platforms.find((p) => p.id === selectedPlatform)!}
            onBack={() => setSelectedPlatform(null)}
          />
        )}
      </section>

      <Footer />
    </div>
  )
}

interface PlatformAnalyzerProps {
  platform: Platform
  onBack: () => void
}

function PlatformAnalyzer({ platform, onBack }: PlatformAnalyzerProps) {
  const [formData, setFormData] = useState({
    profileUrl: "",
    username: "",
    bio: "",
    followers: "",
    following: "",
    posts: "",
    accountMonth: "",
    accountYear: "",
  })

  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAnalyzing(true)
    setError(null)

    try {
      const response = await fetch("/api/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          platform: platform.id,
          ...formData,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze account")
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setAnalyzing(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const ThreatScoreCard = ({ label, score, icon }: { label: string; score: number; icon: string }) => {
    const getColor = (score: number) => {
      if (score < 30) return "text-green-400"
      if (score < 65) return "text-yellow-400"
      return "text-red-400"
    }

    return (
      <div className="bg-[var(--color-surface)]/30 border border-white/5 rounded-lg p-4 text-center">
        <div className="text-3xl mb-2">{icon}</div>
        <p className="text-[var(--color-text-secondary)] text-xs mb-2">{label}</p>
        <p className={`text-2xl font-bold ${getColor(score)}`}>{score}%</p>
      </div>
    )
  }

  const ProgressBar = ({ value, color = "bg-red-500" }: { value: number; color?: string }) => (
    <div className="w-full h-2 bg-[var(--color-surface)]/50 rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${value}%` }} />
    </div>
  )

  if (result) {
    return (
      <div>
        <button
          onClick={() => {
            setResult(null)
            setFormData({
              profileUrl: "",
              username: "",
              bio: "",
              followers: "",
              following: "",
              posts: "",
              accountMonth: "",
              accountYear: "",
            })
            setError(null)
          }}
          className="text-[var(--color-text-secondary)] hover:text-white transition flex items-center gap-2 mb-8"
        >
          <span>←</span> Analyze Another Account
        </button>

        <div className="space-y-8">
          {/* Main Risk Assessment */}
          <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">AI-Powered Analysis Complete</h2>
              {result.aiPowered && (
                <p className="text-[var(--color-accent-bright)] text-sm">
                  🤖 Powered by GPT-4o Advanced Threat Detection
                </p>
              )}

              {/* Risk Meter */}
              <div className="mb-8 mt-8">
                <div className="inline-flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff20" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={
                          result.riskLevel === "high"
                            ? "#ef4444"
                            : result.riskLevel === "medium"
                              ? "#f59e0b"
                              : "#10b981"
                        }
                        strokeWidth="8"
                        strokeDasharray={`${(result.riskScore / 100) * 283} 283`}
                        strokeDashoffset="0"
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-white">{result.riskScore}%</span>
                      <span className="text-sm text-[var(--color-text-secondary)]">Fake Risk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Level Badge */}
              <div>
                <span
                  className={`inline-block px-6 py-2 rounded-full font-semibold text-white ${
                    result.riskLevel === "high"
                      ? "bg-red-500/20 border border-red-500/50 text-red-300"
                      : result.riskLevel === "medium"
                        ? "bg-yellow-500/20 border border-yellow-500/50 text-yellow-300"
                        : "bg-green-500/20 border border-green-500/50 text-green-300"
                  }`}
                >
                  {result.riskLevel === "high"
                    ? "High Risk"
                    : result.riskLevel === "medium"
                      ? "Medium Risk"
                      : "Low Risk"}
                </span>
              </div>
            </div>

            {/* Detailed Threat Analysis Display */}
            {result.detailedAnalysis && (
              <div className="mt-12 space-y-8">
                {/* Threat Scorecards Grid */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">Threat Assessment Scorecards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <ThreatScoreCard
                      label="Phishing Risk"
                      score={result.detailedAnalysis.sentimentAnalysis?.phishingLikelihood || 0}
                      icon="🎣"
                    />
                    <ThreatScoreCard
                      label="Bot Probability"
                      score={result.detailedAnalysis.behavioralAnalysis?.botProbability || 0}
                      icon="🤖"
                    />
                    <ThreatScoreCard
                      label="Romance Scam Risk"
                      score={result.detailedAnalysis.socialEngineeringRisk?.romanceScamRisk || 0}
                      icon="💔"
                    />
                    <ThreatScoreCard
                      label="Credential Harvesting"
                      score={result.detailedAnalysis.socialEngineeringRisk?.credentialHarvestingRisk || 0}
                      icon="🔐"
                    />
                  </div>
                </div>

                {/* Sentiment & NLP Analysis */}
                <div className="bg-[var(--color-surface)]/30 border border-white/5 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">🧠 NLP & Sentiment Analysis</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[var(--color-text-secondary)] text-sm mb-1">Overall Tone</p>
                      <p className="text-white font-semibold capitalize">
                        {result.detailedAnalysis.sentimentAnalysis?.overallTone}
                      </p>
                    </div>
                    <div>
                      <p className="text-[var(--color-text-secondary)] text-sm mb-1">Manipulation Score</p>
                      <ProgressBar value={result.detailedAnalysis.sentimentAnalysis?.manipulationScore || 0} />
                    </div>
                    {result.detailedAnalysis.sentimentAnalysis?.riskIndicators?.length > 0 && (
                      <div>
                        <p className="text-[var(--color-text-secondary)] text-sm mb-2">Detected Language Patterns</p>
                        <div className="flex flex-wrap gap-2">
                          {result.detailedAnalysis.sentimentAnalysis.riskIndicators
                            .slice(0, 5)
                            .map((indicator: string, idx: number) => (
                              <span key={idx} className="bg-red-500/20 text-red-300 text-xs px-3 py-1 rounded-full">
                                {indicator}
                              </span>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Behavioral Pattern Analysis */}
                <div className="bg-[var(--color-surface)]/30 border border-white/5 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">📊 Behavioral Pattern Analysis</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[var(--color-text-secondary)] text-sm">Growth Pattern Risk</span>
                        <span className="text-white font-semibold">
                          {result.detailedAnalysis.behavioralAnalysis?.growthPatternRisk || 0}%
                        </span>
                      </div>
                      <ProgressBar value={result.detailedAnalysis.behavioralAnalysis?.growthPatternRisk || 0} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[var(--color-text-secondary)] text-sm">Engagement Authenticity</span>
                        <span className="text-white font-semibold">
                          {result.detailedAnalysis.behavioralAnalysis?.engagementAuthenticity || 0}%
                        </span>
                      </div>
                      <ProgressBar
                        value={result.detailedAnalysis.behavioralAnalysis?.engagementAuthenticity || 0}
                        color="bg-green-500"
                      />
                    </div>
                    {result.detailedAnalysis.behavioralAnalysis?.suspiciousPatterns?.length > 0 && (
                      <div>
                        <p className="text-[var(--color-text-secondary)] text-sm mb-2">Suspicious Patterns Detected</p>
                        <ul className="space-y-1">
                          {result.detailedAnalysis.behavioralAnalysis.suspiciousPatterns
                            .slice(0, 4)
                            .map((pattern: string, idx: number) => (
                              <li key={idx} className="text-[var(--color-text-secondary)] text-sm flex gap-2">
                                <span className="text-yellow-400">⚡</span>
                                {pattern}
                              </li>
                            ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Social Engineering Risk */}
                <div className="bg-[var(--color-surface)]/30 border border-white/5 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">⚠️ Social Engineering Threats</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-[var(--color-text-secondary)] text-sm mb-2">Financial Manipulation</p>
                      <ProgressBar
                        value={result.detailedAnalysis.socialEngineeringRisk?.financialManipulationRisk || 0}
                      />
                    </div>
                    <div>
                      <p className="text-[var(--color-text-secondary)] text-sm mb-2">Impersonation Risk</p>
                      <ProgressBar value={result.detailedAnalysis.socialEngineeringRisk?.impersonationRisk || 0} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Red Flags & Safety Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span>🚩</span> Key Red Flags
              </h3>
              {result.flags && result.flags.length > 0 ? (
                <ul className="space-y-3">
                  {result.flags.map((flag: string, index: number) => (
                    <li key={index} className="flex gap-3 text-[var(--color-text-secondary)]">
                      <span className="text-red-400 flex-shrink-0">⚠</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[var(--color-text-secondary)]">No major red flags detected</p>
              )}
            </div>

            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span>✓</span> Safety Recommendations
              </h3>
              <ul className="space-y-3">
                {result.safetyTips &&
                  result.safetyTips.map((tip: string, index: number) => (
                    <li key={index} className="flex gap-3 text-[var(--color-text-secondary)]">
                      <span className="text-green-400 flex-shrink-0">→</span>
                      <span>{tip}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Threat Report Summary */}
          {result.threatReport && (
            <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6">📋 Detailed Threat Report</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[var(--color-surface)]/30 p-4 rounded-lg">
                  <div>
                    <p className="text-[var(--color-text-secondary)] text-xs mb-1">Followers</p>
                    <p className="text-white font-semibold">{result.threatReport.profileSummary.followers}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-secondary)] text-xs mb-1">Following</p>
                    <p className="text-white font-semibold">{result.threatReport.profileSummary.following}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-secondary)] text-xs mb-1">Posts</p>
                    <p className="text-white font-semibold">{result.threatReport.profileSummary.posts}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text-secondary)] text-xs mb-1">Account Age</p>
                    <p className="text-white font-semibold">
                      {result.threatReport.profileSummary.accountAgeInDays} days
                    </p>
                  </div>
                </div>

                {result.threatReport.threatCategories?.immediateThreats?.length > 0 && (
                  <div>
                    <h4 className="text-white font-semibold mb-3 text-red-400">Immediate Threats</h4>
                    <ul className="space-y-2">
                      {result.threatReport.threatCategories.immediateThreats.map((threat: string, idx: number) => (
                        <li key={idx} className="text-[var(--color-text-secondary)] text-sm flex gap-2">
                          <span className="text-red-500">●</span>
                          {threat}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="text-[var(--color-text-secondary)] hover:text-white transition flex items-center gap-2 mb-8"
      >
        <span>←</span> Back to Platforms
      </button>

      <div className="bg-[var(--color-background)]/50 border border-white/10 rounded-2xl p-12">
        <div className="mb-8">
          <div
            className={`w-20 h-20 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4`}
          >
            {platform.icon}
          </div>
          <h2 className="text-3xl font-bold text-white text-center">{platform.name} Analysis</h2>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg p-4 mb-6">
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2">Profile URL or Username</label>
            <input
              type="text"
              name="profileUrl"
              placeholder="e.g., https://facebook.com/username or @username"
              value={formData.profileUrl}
              onChange={handleInputChange}
              required
              className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Username</label>
              <input
                type="text"
                name="username"
                placeholder="username"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Followers</label>
              <input
                type="number"
                name="followers"
                placeholder="0"
                value={formData.followers}
                onChange={handleInputChange}
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Following</label>
              <input
                type="number"
                name="following"
                placeholder="0"
                value={formData.following}
                onChange={handleInputChange}
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Posts / Tweets</label>
              <input
                type="number"
                name="posts"
                placeholder="0"
                value={formData.posts}
                onChange={handleInputChange}
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Bio / About</label>
            <textarea
              name="bio"
              placeholder="Enter the account's bio or about text"
              value={formData.bio}
              onChange={handleInputChange}
              rows={4}
              className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Creation Month</label>
              <select
                name="accountMonth"
                value={formData.accountMonth}
                onChange={handleInputChange}
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition"
              >
                <option value="">Select Month</option>
                <option value="Jan">January</option>
                <option value="Feb">February</option>
                <option value="Mar">March</option>
                <option value="Apr">April</option>
                <option value="May">May</option>
                <option value="Jun">June</option>
                <option value="Jul">July</option>
                <option value="Aug">August</option>
                <option value="Sep">September</option>
                <option value="Oct">October</option>
                <option value="Nov">November</option>
                <option value="Dec">December</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Creation Year</label>
              <input
                type="number"
                name="accountYear"
                placeholder="e.g., 2022"
                value={formData.accountYear}
                onChange={handleInputChange}
                min="2000"
                max={new Date().getFullYear()}
                className="w-full bg-[var(--color-surface)]/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-white/50 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={analyzing}
            className="w-full bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] hover:opacity-90 disabled:opacity-50 transition text-white font-semibold py-4 rounded-lg text-lg"
          >
            {analyzing ? "Analyzing with AI..." : "Analyze Account"}
          </button>
        </form>
      </div>
    </div>
  )
}
