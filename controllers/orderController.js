/**
 * Buyer creates an order for a product. Seller comes from the product row.
 */
const db = require("../db");

async function getMyOrders(req, res) {
  try {
    const buyer_id = req.user.id;

    const [rows] = await db.execute(
      `SELECT
         o.id,
         o.buyer_id,
         o.seller_id,
         o.product_id,
         o.quantity,
         o.total_price,
         o.status,
         o.created_at,
         p.title        AS product_title,
         p.description  AS product_description,
         p.status       AS product_status,
         p.price        AS product_unit_price,
         s.full_name    AS seller_name,
         s.email        AS seller_email,
         img.image_url  AS product_image
       FROM orders o
       LEFT JOIN products p   ON p.id = o.product_id
       LEFT JOIN users    s   ON s.id = o.seller_id
       LEFT JOIN images   img ON img.product_id = p.id AND img.sort_order = 0
       WHERE o.buyer_id = ?
       ORDER BY o.created_at DESC`,
      [buyer_id]
    );

    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("getMyOrders error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getMySalesOrders(req, res) {
  try {
    const seller_id = req.user.id;

    const [rows] = await db.execute(
      `SELECT
         o.id,
         o.buyer_id,
         o.seller_id,
         o.product_id,
         o.quantity,
         o.total_price,
         o.status,
         o.created_at,
         p.title        AS product_title,
         p.description  AS product_description,
         p.status       AS product_status,
         p.price        AS product_unit_price,
         b.full_name    AS buyer_name,
         b.email        AS buyer_email,
         img.image_url  AS product_image
       FROM orders o
       LEFT JOIN products p   ON p.id = o.product_id
       LEFT JOIN users    b   ON b.id = o.buyer_id
       LEFT JOIN images   img ON img.product_id = p.id AND img.sort_order = 0
       WHERE o.seller_id = ?
       ORDER BY o.created_at DESC`,
      [seller_id]
    );

    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("getMySalesOrders error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

async function create(req, res) {
  try {
    const buyer_id = req.user.id;
    const { product_id, quantity, shipping_address, payment_method } = req.body;

    if (!product_id) {
      return res.status(400).json({
        success: false,
        message: "product_id is required",
      });
    }

    if (!shipping_address || !shipping_address.trim()) {
      return res.status(400).json({
        success: false,
        message: "Shipping address is required",
      });
    }

    const pid = Number(product_id);
    const qty = quantity == null ? 1 : Number(quantity);
    const paymentMethod = payment_method || "cash_on_delivery";

    if (!pid || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid product_id or quantity",
      });
    }

    const [prods] = await db.execute(
      `SELECT id, seller_id, price, status FROM products WHERE id = ?`,
      [pid]
    );

    if (prods.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const product = prods[0];

    if (product.seller_id === buyer_id) {
      return res.status(400).json({
        success: false,
        message: "You cannot order your own product",
      });
    }

    if (product.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Product is not available for order",
      });
    }

    const unit = Number(product.price);
    const total_price = Math.round(unit * qty * 100) / 100;

    const [result] = await db.execute(
      `INSERT INTO orders (buyer_id, seller_id, product_id, quantity, total_price, status, shipping_address, payment_method)
       VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)`,
      [buyer_id, product.seller_id, pid, qty, total_price, shipping_address.trim(), paymentMethod]
    );

    const [orderRows] = await db.execute(`SELECT * FROM orders WHERE id = ?`, [
      result.insertId,
    ]);

    return res.status(201).json({
      success: true,
      data: orderRows[0],
    });
  } catch (err) {
    console.error("order create error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

async function updateStatus(req, res) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const seller_id = req.user.id;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "status is required",
      });
    }

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    // Verify the order belongs to this seller
    const [orders] = await db.execute(
      'SELECT id, seller_id FROM orders WHERE id = ?',
      [orderId]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (orders[0].seller_id !== seller_id) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own sales orders",
      });
    }

    await db.execute(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );

    const [updatedOrder] = await db.execute(
      `SELECT
         o.id,
         o.buyer_id,
         o.seller_id,
         o.product_id,
         o.quantity,
         o.total_price,
         o.status,
         o.created_at,
         p.title        AS product_title,
         p.description  AS product_description,
         p.status       AS product_status,
         p.price        AS product_unit_price,
         b.full_name    AS buyer_name,
         b.email        AS buyer_email,
         img.image_url  AS product_image
       FROM orders o
       LEFT JOIN products p   ON p.id = o.product_id
       LEFT JOIN users    b   ON b.id = o.buyer_id
       LEFT JOIN images   img ON img.product_id = p.id AND img.sort_order = 0
       WHERE o.id = ?`,
      [orderId]
    );

    return res.json({
      success: true,
      data: updatedOrder[0],
    });
  } catch (err) {
    console.error("updateStatus error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

async function getAnalytics(req, res) {
  try {
    const seller_id = req.user.id;

    // Weekly sales trend — last 4 weeks (week 0 = current, week 3 = oldest)
    const [weeklyRows] = await db.execute(
      `SELECT
         FLOOR(DATEDIFF(NOW(), created_at) / 7) AS week_ago,
         COUNT(*)                                AS sales,
         COALESCE(SUM(total_price), 0)           AS revenue
       FROM orders
       WHERE seller_id = ?
         AND created_at >= DATE_SUB(NOW(), INTERVAL 28 DAY)
       GROUP BY week_ago
       ORDER BY week_ago DESC`,
      [seller_id]
    );

    // Build a complete 4-week array (fill gaps with 0)
    const weekMap = {};
    weeklyRows.forEach((r) => { weekMap[r.week_ago] = r; });
    const salesByWeek = [3, 2, 1, 0].map((weekAgo, idx) => ({
      label: `Week ${idx + 1}`,
      sales: weekMap[weekAgo]?.sales || 0,
      revenue: Number(weekMap[weekAgo]?.revenue || 0),
    }));

    // Revenue by category
    const [catRows] = await db.execute(
      `SELECT
         COALESCE(c.name, 'Uncategorized') AS name,
         COUNT(*)                           AS sales,
         COALESCE(SUM(o.total_price), 0)   AS revenue
       FROM orders o
       JOIN products p    ON p.id = o.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE o.seller_id = ?
       GROUP BY c.id, c.name
       ORDER BY revenue DESC`,
      [seller_id]
    );

    // Total favorites on seller's products (used as "total views" proxy)
    const [[{ total_favorites }]] = await db.execute(
      `SELECT COUNT(*) AS total_favorites
       FROM favorites f
       JOIN products p ON p.id = f.product_id
       WHERE p.seller_id = ?`,
      [seller_id]
    );

    // Average order value
    const [[{ avg_order_value }]] = await db.execute(
      `SELECT COALESCE(AVG(total_price), 0) AS avg_order_value
       FROM orders WHERE seller_id = ?`,
      [seller_id]
    );

    // Top products by sales count
    const [topRows] = await db.execute(
      `SELECT
         p.title                          AS name,
         COUNT(*)                         AS sales,
         COALESCE(SUM(o.total_price), 0) AS revenue
       FROM orders o
       JOIN products p ON p.id = o.product_id
       WHERE o.seller_id = ?
       GROUP BY p.id, p.title
       ORDER BY sales DESC
       LIMIT 5`,
      [seller_id]
    );

    // Seller ratings summary
    const [[ratingRow]] = await db.execute(
      `SELECT
         COALESCE(AVG(stars), 0) AS avg_stars,
         COUNT(*)                AS total_ratings
       FROM ratings
       WHERE rated_user_id = ?`,
      [seller_id]
    );

    return res.json({
      success: true,
      data: {
        salesByWeek,
        revenueByCategory: catRows.map((r) => ({ ...r, revenue: Number(r.revenue) })),
        totalViews: Number(total_favorites),
        avgOrderValue: Number(avg_order_value),
        topProducts: topRows.map((r) => ({ ...r, revenue: Number(r.revenue) })),
        avgRating: Number(ratingRow.avg_stars).toFixed(1),
        totalRatings: ratingRow.total_ratings,
      },
    });
  } catch (err) {
    console.error("getAnalytics error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

module.exports = { create, getMyOrders, getMySalesOrders, updateStatus, getAnalytics };
