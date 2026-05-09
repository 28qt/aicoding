import express from "express";

const router = express.Router();

// In-memory storage for orders (in production, use database)
const orders = new Map<string, any>();

// Create new order
router.post("/", (req, res) => {
  const {
    tableId,
    items,
    subtotal,
    tax,
    total,
    paymentMethod,
    customerName,
    customerPhone,
  } = req.body;

  if (!tableId || !items || !total) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const orderId = `ORD-${Date.now()}`;
  const order = {
    _id: orderId,
    tableId,
    items,
    subtotal,
    tax,
    total,
    paymentMethod,
    customerName,
    customerPhone,
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: new Date().toISOString(),
  };

  orders.set(orderId, order);
  console.log(`✅ Order created: ${orderId}`);

  res.status(201).json(order);
});

// Get order by ID
router.get("/:orderId", (req, res) => {
  const order = orders.get(req.params.orderId);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  res.json(order);
});

// Update order
router.put("/:orderId", (req, res) => {
  const order = orders.get(req.params.orderId);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  const updatedOrder = { ...order, ...req.body };
  orders.set(req.params.orderId, updatedOrder);

  res.json(updatedOrder);
});

// Get table orders
router.get("/table/:tableId", (req, res) => {
  const tableOrders = Array.from(orders.values()).filter(
    (order) => order.tableId === req.params.tableId,
  );

  res.json(tableOrders);
});

// Complete order
router.post("/:orderId/complete", (req, res) => {
  const order = orders.get(req.params.orderId);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  order.status = "completed";
  order.completedAt = new Date().toISOString();
  orders.set(req.params.orderId, order);

  res.json(order);
});

export default router;
