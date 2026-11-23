const PRICES = {
  month: "price_1Uf4p48iPFK6atZjNLp5Th3G",
  year: "price_1Uf4pA8iPFK6atZjFDUULL7g",
};

const SITE = "https://www.thetrendsetteragency.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    return res.end("Use the Monthly or Yearly button on the AUREA page.");
  }
  const key = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!key.startsWith("sk_")) {
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    return res.end("The site Stripe secret is missing. In Vercel, set STRIPE_SECRET_KEY to the secret that starts with sk_live_. The mk_ value is only the key ID.");
  }
  const url = new URL(req.url || "/", "https://www.thetrendsetteragency.com");
  let plan = url.searchParams.get("plan");
  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (plan !== "year" && plan !== "month") plan = body.plan === "year" ? "year" : "month";
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      mode: "subscription",
      "line_items[0][price]": PRICES[plan],
      "line_items[0][quantity]": "1",
      "metadata[product]": "aurea",
      success_url: SITE + "/aurea?paid=1",
      cancel_url: SITE + "/aurea",
      allow_promotion_codes: "true",
    }),
  });
  const session = await response.json();
  if (!response.ok || !session.url) {
    res.statusCode = 502;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    return res.end("Stripe did not open checkout. Confirm the live secret key on Vercel, then try again.");
  }
  res.statusCode = 303;
  res.setHeader("Location", session.url);
  return res.end();
}
