const ROUTER = "https://stripe-webhook-router.autoapplyai.workers.dev";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false }));
  }
  const sessionId = req.body?.sessionId;
  if (typeof sessionId !== "string" || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false }));
  }
  try {
    const response = await fetch(ROUTER + "/aurea/verify", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId }), signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("unavailable");
    const result = await response.json();
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: result.ok === true }));
  } catch {
    res.statusCode = 503;
    return res.end(JSON.stringify({ ok: false }));
  }
}
