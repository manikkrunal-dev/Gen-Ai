const rateLimit = require("express-rate-limit")

const make = (windowMs, limit, message, keyGenerator) =>
    rateLimit({
        windowMs,
        limit,
        standardHeaders: true,
        legacyHeaders: false,
        message: { message },
        ...(keyGenerator && { keyGenerator }),
    })

// Everything: 300 requests per 15 min per IP
const globalLimiter = make(15 * 60 * 1000, 300, "Too many requests. Please try again later.")

// Login/register: 10 attempts per 15 min per IP (stops password guessing)
const authLimiter = make(15 * 60 * 1000, 10, "Too many login attempts. Please try again in 15 minutes.")

// AI routes (report + resume PDF): 10 per hour per logged-in user
const aiLimiter = make(
    60 * 60 * 1000, 10,
    "You've reached the hourly limit for AI requests. Please try again later.",
    (req) => String(req.user.id)
)

module.exports = { globalLimiter, authLimiter, aiLimiter }