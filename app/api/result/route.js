import Groq from 'groq-sdk'

const FALLBACK = {
  archetype: 'The Strategist',
  tagline: 'You see the game others are still learning.',
  description:
    "You're wired for the long view. While others react to what's in front of them, you're three moves ahead — seeing patterns, spotting leverage, and building toward outcomes that matter. You thrive when given a problem big enough to deserve your full attention. People look to you not just for answers, but for the clarity that turns chaos into a plan.",
  roles: ['Product Director', 'Strategy Consultant', 'Chief of Staff'],
  roleContexts: [
    'Sets direction and ships products',
    'Solves structural business problems',
    'Drives execution at the top',
  ],
  skills: ['Systems Thinking', 'Decision Making', 'Vision', 'Leadership'],
  challenge:
    "Your biggest growth edge is trusting others enough to execute without your oversight — delegation is your next unlock.",
}

const VALID_ARCHETYPES = [
  'The Strategist',
  'The Builder',
  'The Connector',
  'The Analyst',
  'The Creator',
]

// Try models in order — fall back to the next on rate limits
const MODEL_CHAIN = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
]

function buildPrompt(answers) {
  return `You are a sharp career strategist conducting a private debrief. Based on these quiz answers: ${JSON.stringify(answers)}

Return ONLY a raw JSON object. No markdown, no code fences, no backticks, no prose:

{
  "archetype": <exactly one of: "The Strategist", "The Builder", "The Connector", "The Analyst", "The Creator">,
  "tagline": <one punchy statement, 6-8 words, sounds like a direct observation — no fluff, no questions>,
  "description": <exactly 3 sentences in second person "you", specific and insightful, editorial tone — reads like a private assessment not a horoscope>,
  "roles": <array of exactly 3 job title strings, specific and real>,
  "roleContexts": <array of exactly 3 strings, one per role, each max 7 words describing what that person does day-to-day>,
  "skills": <array of exactly 4 skill tag strings, each max 2 words, concrete not vague>,
  "challenge": <one honest sentence about the single growth edge that holds this archetype back — specific, actionable, no sugarcoating>
}

Choose the archetype that fits the pattern of answers most precisely. Be specific — this result should feel like it was written only for this person.`
}

function isRateLimit(err) {
  return err?.status === 429 || String(err?.message).includes('rate limit')
}

function parseResult(raw) {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  const parsed = JSON.parse(cleaned)

  if (!VALID_ARCHETYPES.includes(parsed.archetype)) {
    parsed.archetype = 'The Strategist'
  }

  return {
    archetype: String(parsed.archetype),
    tagline: String(parsed.tagline),
    description: String(parsed.description),
    roles: Array.isArray(parsed.roles)
      ? parsed.roles.slice(0, 3).map(String)
      : FALLBACK.roles,
    roleContexts: Array.isArray(parsed.roleContexts)
      ? parsed.roleContexts.slice(0, 3).map(String)
      : FALLBACK.roleContexts,
    skills: Array.isArray(parsed.skills)
      ? parsed.skills.slice(0, 4).map(String)
      : FALLBACK.skills,
    challenge: String(parsed.challenge),
  }
}

export async function POST(request) {
  if (!process.env.GROQ_API_KEY) {
    console.warn('[/api/result] GROQ_API_KEY is not set — returning fallback')
    return Response.json(FALLBACK)
  }

  const { answers } = await request.json()
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
  const prompt = buildPrompt(answers)
  let lastError

  for (const model of MODEL_CHAIN) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 1024,
      })

      const raw = completion.choices[0]?.message?.content ?? ''
      const result = parseResult(raw)
      return Response.json(result)
    } catch (err) {
      lastError = err
      if (isRateLimit(err)) {
        console.warn(`[/api/result] ${model} rate limited, trying next model`)
        continue
      }
      break
    }
  }

  console.error('[/api/result] all models failed:', lastError?.message ?? lastError)
  return Response.json(FALLBACK)
}
