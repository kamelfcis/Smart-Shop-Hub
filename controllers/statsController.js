const db = require("../db");

async function getStats(req, res) {
  try {
    const [[{ total_products }]] = await db.execute(
      `SELECT COUNT(*) AS total_products FROM products WHERE status = 'active'`
    );

    const [[{ total_artists }]] = await db.execute(
      `SELECT COUNT(*) AS total_artists FROM users WHERE role = 'artist'`
    );

    const [[{ total_customers }]] = await db.execute(
      `SELECT COUNT(*) AS total_customers FROM users WHERE role = 'customer'`
    );

    const [[{ avg_rating, total_ratings }]] = await db.execute(
      `SELECT COALESCE(ROUND(AVG(stars), 1), 0) AS avg_rating,
              COUNT(*) AS total_ratings
       FROM ratings`
    );

    return res.json({
      success: true,
      data: {
        total_products: Number(total_products),
        total_artists: Number(total_artists),
        total_customers: Number(total_customers),
        avg_rating: Number(avg_rating),
        total_ratings: Number(total_ratings),
      },
    });
  } catch (err) {
    console.error("getStats error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

module.exports = { getStats };
