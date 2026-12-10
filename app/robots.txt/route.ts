export const dynamic = "force-static";

export function GET() {
  const train = process.env.DOCS_AI_TRAIN ?? "yes";
  if (train !== "yes" && train !== "no") {
    throw new Error("DOCS_AI_TRAIN must be yes or no.");
  }
  const signal = `Content-Signal: search=yes, ai-input=yes, ai-train=${train}`;
  const groups = [
    ["*", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"],
    ["GPTBot", "ClaudeBot", "CCBot"],
  ];
  const body = groups.map((agents, i) => [
    ...agents.map(agent => "User-agent: " + agent),
    signal,
    i === 1 && train === "no" ? "Disallow: /" : "Allow: /",
  ].join("\n")).join("\n\n");
  return new Response(body + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
