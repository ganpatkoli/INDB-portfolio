export function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "Image must be 10 MB or smaller" });
  }
  if (err?.code === "23505") {
    return res
      .status(409)
      .json({ error: "An item with that slug or email already exists" });
  }
  return res.status(500).json({ error: "Internal server error" });
}
