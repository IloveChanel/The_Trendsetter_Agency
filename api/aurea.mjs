const ROUTER = "https://stripe-webhook-router.autoapplyai.workers.dev";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end("Use the AUREA checkout button.");
  }
  const url = new URL(req.url || "/", "https://www.thetrendsetteragency.com");
  const plan = url.searchParams.get("plan") === "year" || req.body?.plan === "year" ? "year" : "month";
  try {
    const response = await fetch(ROUTER + "/aurea/checkout", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ plan }), signal: AbortSignal.timeout(20000),
    });
    const result = await response.json();
    if (!response.ok || !result.ok || typeof result.url !== "string" || !result.url.startsWith("https://checkout.stripe.com/")) throw new Error("checkout_unavailable");
    res.statusCode = 303;
    res.setHeader("Location", result.url);
    return res.end();
  } catch {
    res.statusCode = 503;
    return res.end("AUREA checkout is temporarily unavailable. Please try again.");
  }
}
