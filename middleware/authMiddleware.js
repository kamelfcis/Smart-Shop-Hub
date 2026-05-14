/**
 * Protects routes: reads "Authorization: Bearer <token>" and attaches req.user.
 */
require("dotenv").config({ override: true });
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Missing or invalid Authorization header",
      });
    }

    const token = header.slice("Bearer ".length).trim();
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({
        success: false,
        message: "Server misconfiguration: JWT_SECRET not set",
      });
    }

    const payload = jwt.verify(token, secret);
    req.user = { id: payload.userId, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

/**
 * Like authMiddleware but never rejects — it simply attaches req.user if a valid
 * token is present, so the route can optionally use the identity.
 */
function optionalAuth(req, res, next) {
  try {
    const header = req.headers.authorization
    if (header && header.startsWith('Bearer ')) {
      const token = header.slice('Bearer '.length).trim()
      const secret = process.env.JWT_SECRET
      if (secret) {
        const payload = jwt.verify(token, secret)
        req.user = { id: payload.userId, email: payload.email, full_name: payload.full_name }
      }
    }
  } catch {
    // invalid token — ignore, treat as guest
  }
  next()
}

module.exports = authMiddleware
module.exports.optionalAuth = optionalAuth
