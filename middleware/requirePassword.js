const crypto = require("crypto");

const hash = (value) => crypto.createHash("sha256").update(value).digest();

// Every request must send "Authorization: Bearer <APP_PASSWORD>".
// If APP_PASSWORD isn't configured, everyone is refused.
const requirePassword = (req, res, next) => {
  const password = process.env.APP_PASSWORD;

  if (!password) {
    console.error("APP_PASSWORD is not configured: refusing all requests");
    return res.status(500).send({ msg: "Internal Server Error" });
  }

  const received = hash(req.get("Authorization") || "");
  const expected = hash(`Bearer ${password}`);

  if (!crypto.timingSafeEqual(received, expected)) {
    return res.status(401).send({ msg: "Unauthorised" });
  }

  next();
};

module.exports = requirePassword;
