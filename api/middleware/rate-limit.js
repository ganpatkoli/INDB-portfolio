/** Small in-memory limit for the public forms: `max` accepted requests per address in `windowMs`. */
export function rateLimit({ max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const recent = (hits.get(req.ip) ?? []).filter((at) => now - at < windowMs);
    if (recent.length >= max) {
      return res.status(429).json({ ok: false, error: "Too many submissions. Please try again later." });
    }
    // Only accepted submissions count, so fixing a typo never locks anyone out.
    res.on("finish", () => {
      if (res.statusCode === 201) hits.set(req.ip, [...(hits.get(req.ip) ?? []), now]);
    });
    return next();
  };
}
