# Archetiq

A portfolio-quality career path quiz that reveals your professional archetype using AI.

**6 questions. Real insight. No fluff.**

---

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Groq API (`llama-3.3-70b-versatile`)

---

## Local Setup

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd quiz-career
   ```

2. **Get a free Groq API key**
   - Visit [console.groq.com](https://console.groq.com)
   - Create an API key (free tier has generous limits)

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and paste your key:
   ```
   GROQ_API_KEY=your_actual_key_here
   ```

4. **Install and run**
   ```bash
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

```bash
vercel --prod
```

Add `GROQ_API_KEY` as an environment variable in your Vercel project settings.

---

## How It Works

1. User lands on the intro screen
2. Answers 6 multiple-choice questions
3. A cinematic processing screen fires the Groq API call while showing a 2.5s minimum loading animation
4. Results screen reveals their career archetype with roles, skills, and a growth edge callout

**Archetypes:** The Strategist · The Builder · The Connector · The Analyst · The Creator
