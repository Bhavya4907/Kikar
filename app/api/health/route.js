export async function GET() {
  const supabaseOk = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your_supabase_url")
  )
  const geminiOk = Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes("your_")) ||
    Boolean(process.env.GOOGLE_API_KEY && !process.env.GOOGLE_API_KEY.includes("your_"))
  const groqOk = Boolean(process.env.GROQ_API_KEY && !process.env.GROQ_API_KEY.includes("your_"))

  const healthy = supabaseOk && (geminiOk || groqOk)

  return Response.json(
    {
      status: healthy ? "ok" : "degraded",
      service: "kikar-ai",
      checks: {
        auth: supabaseOk ? "configured" : "missing",
        ai: geminiOk || groqOk ? "configured" : "missing",
      },
      timestamp: new Date().toISOString(),
    },
    { status: healthy ? 200 : 503 }
  )
}
