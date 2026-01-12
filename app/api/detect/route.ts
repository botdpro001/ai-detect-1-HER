import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

const monthMap: { [key: string]: number } = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
}

// Function to calculate account age in days
function calculateAccountAge(month: string, year: string): number {
  const monthNum = monthMap[month]
  const yearNum = Number.parseInt(year)

  if (monthNum === undefined || isNaN(yearNum)) {
    return 0
  }

  const createdDate = new Date(yearNum, monthNum, 1)
  return Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24))
}

// Function to perform basic statistical feature extraction
function extractFeatures(data: {
  platform: string
  username: string
  bio: string
  followers: number
  following: number
  posts: number
  accountAge: number
}) {
  const features = {
    followerFollowingRatio: data.following > 0 ? (data.followers / data.following).toFixed(2) : "0",
    engagementRate: data.followers > 0 ? ((data.posts / data.followers) * 100).toFixed(2) : "0",
    accountAgeInDays: data.accountAge,
    bioLength: data.bio.length,
    usernameLength: data.username.length,
    hasNumbersInUsername: /\d/.test(data.username),
    isNewAccount: data.accountAge < 90,
    isVeryNewAccount: data.accountAge < 30,
    hasHighFollowers: data.followers > 5000,
    hasLowEngagement: data.posts < 20 && data.followers > 1000,
    bioPreview: data.bio.substring(0, 200),
  }

  return features
}

async function performAIDetection(data: {
  platform: string
  profileUrl: string
  username: string
  bio: string
  followers: number
  following: number
  posts: number
  accountMonth: string
  accountYear: string
}) {
  try {
    const accountAge = calculateAccountAge(data.accountMonth, data.accountYear)
    const features = extractFeatures({
      platform: data.platform,
      username: data.username,
      bio: data.bio,
      followers: data.followers,
      following: data.following,
      posts: data.posts,
      accountAge,
    })

    const analysisPrompt = `You are an expert in detecting fake social media accounts and identifying potential threats to women's cybersecurity. Analyze the following profile data and provide a detailed threat assessment.

Profile Data:
- Platform: ${data.platform}
- Username: ${data.username}
- Bio: "${data.bio}"
- Followers: ${data.followers}
- Following: ${data.following}
- Posts: ${data.posts}
- Account Age: ${accountAge} days
- Follower/Following Ratio: ${features.followerFollowingRatio}
- Engagement Rate: ${features.engagementRate}%

Perform the following analyses:

1. SENTIMENT & INTENT ANALYSIS (NLP):
   - Analyze the bio text for predatory language, manipulative intent, urgency tactics
   - Detect common scam phrases, phishing attempts, credential harvesting
   - Assess emotional manipulation techniques
   
2. BEHAVIORAL PATTERN DETECTION:
   - Evaluate follower growth patterns (new vs established)
   - Assess engagement authenticity (followers vs posts ratio)
   - Identify bot-like behavior indicators
   
3. SOCIAL ENGINEERING RISK:
   - Detect common social engineering tactics
   - Assess credential stuffing vulnerability
   - Evaluate romance scam potential
   - Assess financial manipulation risk
   
4. ACCOUNT AUTHENTICATION:
   - Evaluate profile authenticity indicators
   - Check for impersonation patterns
   - Assess profile completeness

Provide your analysis in this exact JSON format:
{
  "sentimentAnalysis": {
    "overallTone": "positive|negative|neutral|suspicious",
    "riskIndicators": ["list", "of", "detected", "risks"],
    "manipulationScore": 0-100,
    "phishingLikelihood": 0-100
  },
  "behavioralAnalysis": {
    "growthPatternRisk": 0-100,
    "engagementAuthenticity": 0-100,
    "botProbability": 0-100,
    "suspiciousPatterns": ["pattern1", "pattern2"]
  },
  "socialEngineeringRisk": {
    "romanceScamRisk": 0-100,
    "credentialHarvestingRisk": 0-100,
    "financialManipulationRisk": 0-100,
    "impersonationRisk": 0-100
  },
  "overallThreatScore": 0-100,
  "threatLevel": "low|medium|high|critical",
  "keyRedFlags": ["flag1", "flag2", "flag3"],
  "safetyRecommendations": ["rec1", "rec2", "rec3"],
  "confidenceLevel": "high|medium|low"
}`

    const { text: aiResponse } = await generateText({
      model: "openai/gpt-4o",
      prompt: analysisPrompt,
    })

    // Parse AI response
    let analysisResult = {
      sentimentAnalysis: {
        overallTone: "neutral",
        riskIndicators: [],
        manipulationScore: 0,
        phishingLikelihood: 0,
      },
      behavioralAnalysis: {
        growthPatternRisk: 0,
        engagementAuthenticity: 100,
        botProbability: 0,
        suspiciousPatterns: [],
      },
      socialEngineeringRisk: {
        romanceScamRisk: 0,
        credentialHarvestingRisk: 0,
        financialManipulationRisk: 0,
        impersonationRisk: 0,
      },
      overallThreatScore: 0,
      threatLevel: "low" as const,
      keyRedFlags: [] as string[],
      safetyRecommendations: [] as string[],
      confidenceLevel: "high" as const,
    }

    try {
      // Extract JSON from response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        analysisResult = JSON.parse(jsonMatch[0])
      }
    } catch (parseError) {
      console.error("[ai-detect] Failed to parse AI response as JSON, using defaults")
    }

    const threatReport = generateThreatReport(analysisResult, data, features, accountAge)

    // Calculate final risk score as weighted average of multiple factors
    const riskScore = calculateWeightedRiskScore(analysisResult, features)

    return {
      riskScore: Math.round(riskScore),
      riskLevel: analysisResult.threatLevel || "medium",
      flags: analysisResult.keyRedFlags || [],
      safetyTips: analysisResult.safetyRecommendations || [],
      platform: data.platform,
      username: data.username,
      detailedAnalysis: analysisResult,
      threatReport,
      aiPowered: true,
    }
  } catch (error) {
    console.error("[ai-detect] AI detection error:", error)
    // Fallback to basic detection if AI fails
    return performBasicDetection(data)
  }
}

function generateThreatReport(analysis: any, data: any, features: any, accountAge: number) {
  const report = {
    generatedAt: new Date().toISOString(),
    profileSummary: {
      username: data.username,
      platform: data.platform,
      followers: data.followers,
      following: data.following,
      posts: data.posts,
      accountAgeInDays: accountAge,
    },
    scorecards: {
      sentimentScore: analysis.sentimentAnalysis?.manipulationScore || 0,
      phishingScore: analysis.sentimentAnalysis?.phishingLikelihood || 0,
      botScore: analysis.behavioralAnalysis?.botProbability || 0,
      romanceScamScore: analysis.socialEngineeringRisk?.romanceScamRisk || 0,
      credentialHarvestingScore: analysis.socialEngineeringRisk?.credentialHarvestingRisk || 0,
      financialManipulationScore: analysis.socialEngineeringRisk?.financialManipulationRisk || 0,
      impersonationScore: analysis.socialEngineeringRisk?.impersonationRisk || 0,
    },
    threatCategories: {
      immediateThreats:
        analysis.keyRedFlags
          ?.filter((flag: string) => flag.toLowerCase().match(/phishing|scam|fraud|hack/))
          .slice(0, 3) || [],
      suspiciousBehaviors: analysis.behavioralAnalysis?.suspiciousPatterns || [],
      manipulationIndicators: analysis.sentimentAnalysis?.riskIndicators || [],
    },
    recommendedActions: {
      immediate: analysis.safetyRecommendations?.slice(0, 2) || [],
      preventative: analysis.safetyRecommendations?.slice(2, 4) || [],
    },
    confidence: analysis.confidenceLevel || "medium",
  }

  return report
}

function calculateWeightedRiskScore(analysis: any, features: any): number {
  const weights = {
    phishing: 0.25,
    socialEngineering: 0.25,
    bot: 0.2,
    behavioral: 0.2,
    sentiment: 0.1,
  }

  const scores = {
    phishing: analysis.sentimentAnalysis?.phishingLikelihood || 0,
    socialEngineering:
      (analysis.socialEngineeringRisk?.romanceScamRisk +
        analysis.socialEngineeringRisk?.credentialHarvestingRisk +
        analysis.socialEngineeringRisk?.financialManipulationRisk) /
        3 || 0,
    bot: analysis.behavioralAnalysis?.botProbability || 0,
    behavioral: 100 - (analysis.behavioralAnalysis?.engagementAuthenticity || 100),
    sentiment: analysis.sentimentAnalysis?.manipulationScore || 0,
  }

  const weightedScore =
    scores.phishing * weights.phishing +
    scores.socialEngineering * weights.socialEngineering +
    scores.bot * weights.bot +
    scores.behavioral * weights.behavioral +
    scores.sentiment * weights.sentiment

  return Math.min(100, Math.max(0, weightedScore))
}

function performBasicDetection(data: {
  platform: string
  profileUrl: string
  username: string
  bio: string
  followers: number
  following: number
  posts: number
  accountMonth: string
  accountYear: string
}) {
  let riskScore = 0
  const flags: string[] = []

  if (data.followers > 0 && data.following > 0) {
    const ratio = data.followers / data.following
    if (ratio > 10 || ratio < 0.1) {
      riskScore += 15
      flags.push("Unusual follower-to-following ratio")
    }
  }

  const accountAge = calculateAccountAge(data.accountMonth, data.accountYear)
  if (accountAge < 30) {
    riskScore += 20
    flags.push("Recently created account")
  }

  const suspiciousKeywords = ["click here", "verify", "dm for", "follow back"]
  if (suspiciousKeywords.some((kw) => data.bio.toLowerCase().includes(kw))) {
    riskScore += 10
    flags.push("Suspicious language in bio")
  }

  return {
    riskScore: Math.min(100, Math.max(0, riskScore)),
    riskLevel: riskScore < 30 ? "low" : riskScore < 65 ? "medium" : "high",
    flags,
    safetyTips: ["Verify through mutual connections", "Review posting consistency"],
    platform: data.platform,
    username: data.username,
    detailedAnalysis: null,
    threatReport: null,
    aiPowered: false,
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.platform || !body.username) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const detectionData = {
      platform: body.platform,
      profileUrl: body.profileUrl || "",
      username: body.username || "",
      bio: body.bio || "",
      followers: Number.parseInt(body.followers) || 0,
      following: Number.parseInt(body.following) || 0,
      posts: Number.parseInt(body.posts) || 0,
      accountMonth: body.accountMonth || "",
      accountYear: body.accountYear || "",
    }

    const result = await performAIDetection(detectionData)

    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error("Detection error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
