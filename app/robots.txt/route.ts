export const dynamic = "force-static";

export function GET() {
  const signal = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";
  const groups = [
    ["*", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"],
    ["GPTBot", "ClaudeBot", "CCBot"],
  ];
  const body = groups.map(agents => [
    ...agents.map(agent => "User-agent: " + agent),
    signal,
    "Allow: /",
  ].join("\n")).join("\n\n");
  return new Response(body + "\nSitemap: https://docs.infiniview.dev/sitemap.xml\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
