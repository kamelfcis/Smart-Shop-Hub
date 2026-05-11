const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const orderController = require("../controllers/orderController");

const router = express.Router();

router.get("/", authMiddleware, orderController.getMyOrders);
router.get("/sales", authMiddleware, orderController.getMySalesOrders);
router.get("/analytics", authMiddleware, orderController.getAnalytics);
router.post("/", authMiddleware, orderController.create);
router.put("/:orderId/status", authMiddleware, orderController.updateStatus);

module.exports = router;
