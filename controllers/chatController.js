/**
 * AI Chatbot controller — Gemini-powered assistant for Smart Shop Hub.
 * Pulls live context (categories, user orders) from the DB to give accurate answers.
 */

const { GoogleGenerativeAI } = require('@google/generative-ai')
const db = require('../db')

// ─── System prompt ─────────────────────────────────────────────────────────────
function buildSystemPrompt(categories, orders, userName) {
  const catList = categories.length > 0
    ? categories.map((c) => `• ${c.name}`).join('\n')
    : '• Electronics\n• Fashion & Clothing\n• Home & Garden\n• Sports & Fitness\n• Beauty & Health'

  let ordersSection = ''
  if (orders && orders.length > 0) {
    const orderLines = orders
      .map(
        (o) =>
          `  - Order #${o.id}: "${o.product_title}" | Qty: ${o.quantity} | Total: ${o.total_price} EGP | Status: ${o.status} | Date: ${new Date(o.created_at).toLocaleDateString('en-EG')}`
      )
      .join('\n')
    ordersSection = `\nCUSTOMER ORDERS (for ${userName}):\n${orderLines}\n`
  } else if (orders !== null) {
    ordersSection = `\nCUSTOMER ORDERS: ${userName} has no orders yet.\n`
  }

  return `You are the Smart Shop Hub AI Assistant — a friendly, knowledgeable helper for an Egyptian online marketplace.

PLATFORM INFO:
• Name: Smart Shop Hub
• Type: General e-commerce marketplace serving all of Egypt
• Sellers can list any product; buyers can browse and buy

PAYMENT METHODS:
• Cash on Delivery (COD) is the ONLY available payment method
• Customers pay in cash when the order arrives at their door
• No online payment, credit cards, or wallets are accepted at this time

RETURN & REFUND POLICY:
• Returns accepted within 7 days of delivery
• Items must be unused, in original condition and packaging
• Defective or damaged items: free return, full refund
• Change-of-mind returns: customer bears shipping cost
• Refunds processed within 3–5 business days after the item is received back
• To start a return, message the seller directly through the platform

SHIPPING & DELIVERY:
• Delivery is arranged by each seller
• Estimated delivery: 2–5 business days depending on seller and location
• Customers receive status updates as orders progress

ORDER STATUS MEANINGS:
• Pending    → Order placed, waiting for seller to confirm
• Processing → Seller confirmed and is preparing the order
• Shipped    → Order dispatched and on its way to you
• Delivered  → Order arrived successfully
• Completed  → Transaction fully done
• Cancelled  → Order was cancelled (contact seller for details)

AVAILABLE PRODUCT CATEGORIES:
${catList}
${ordersSection}
INSTRUCTIONS:
• Be friendly, concise, and helpful
• Always answer in the same language the user writes in (Arabic or English)
• If asked about order status, refer to the CUSTOMER ORDERS section above
• If asked about products, guide them to browse at /products
• If you don't know something specific, say so honestly and suggest contacting support
• Do NOT invent order data or prices; only use what is provided above
• Keep responses short and clear (2–5 sentences) unless a detailed answer is needed`
}

// ─── POST /api/chat ─────────────────────────────────────────────────────────
async function chat(req, res) {
  try {
    const { message, history = [] } = req.body
    if (!message?.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' })
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return res.status(500).json({ success: false, message: 'Gemini API key not configured' })
    }

    // Fetch categories for context (fail silently if DB issue)
    let categories = []
    try {
      const [rows] = await db.execute('SELECT id, name FROM categories ORDER BY name')
      categories = rows
    } catch (dbErr) {
      console.warn('Could not fetch categories for chatbot:', dbErr.message)
    }

    // If user is authenticated, pull their recent orders
    let orders = null
    let userName = 'Guest'
    if (req.user) {
      try {
        const [[userRow]] = await db.execute('SELECT full_name FROM users WHERE id = ?', [req.user.id])
        userName = userRow?.full_name || req.user.email
        const [orderRows] = await db.execute(
          `SELECT o.id, p.title AS product_title, o.quantity, o.total_price, o.status, o.created_at
           FROM orders o
           JOIN products p ON o.product_id = p.id
           WHERE o.buyer_id = ?
           ORDER BY o.created_at DESC
           LIMIT 10`,
          [req.user.id]
        )
        orders = orderRows
      } catch (dbErr) {
        console.warn('Could not fetch user orders for chatbot:', dbErr.message)
      }
    }

    const systemPrompt = buildSystemPrompt(categories, orders, userName)

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemPrompt,
    })

    // Convert prior history to Gemini format (must strictly alternate user/model)
    const geminiHistory = []
    let lastRole = null
    for (const m of (history || [])) {
      const role = m.role === 'assistant' ? 'model' : 'user'
      if (role === lastRole) continue // skip duplicate roles (Gemini requires strict alternation)
      geminiHistory.push({ role, parts: [{ text: String(m.content || '') }] })
      lastRole = role
    }
    // Gemini history must start with 'user'
    if (geminiHistory.length > 0 && geminiHistory[0].role !== 'user') {
      geminiHistory.shift()
    }

    const chatSession = model.startChat({ history: geminiHistory })
    const result = await chatSession.sendMessage(message.trim())
    const reply = result.response.text()

    return res.json({ success: true, data: { reply } })
  } catch (err) {
    console.error('Chat controller error:', err)
    const isDev = process.env.NODE_ENV !== 'production'
    return res.status(500).json({
      success: false,
      message: isDev
        ? `AI error: ${err.message}`
        : 'AI assistant is temporarily unavailable. Please try again.',
    })
  }
}

module.exports = { chat }
