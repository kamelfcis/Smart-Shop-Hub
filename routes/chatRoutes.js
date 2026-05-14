const express = require('express')
const { chat } = require('../controllers/chatController')
const { optionalAuth } = require('../middleware/authMiddleware')

const router = express.Router()

// POST /api/chat — open to everyone; auth is optional (enriches response with order data)
router.post('/', optionalAuth, chat)

module.exports = router
