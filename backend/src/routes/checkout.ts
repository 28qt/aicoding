import express from "express";

const router = express.Router();

// Process payment
router.post("/payment", (req, res) => {
  const { orderId, paymentMethod, amount } = req.body;

  if (!orderId || !paymentMethod || !amount) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Simulate payment processing
  const transactionId = `TRX-${Date.now()}`;

  const payment = {
    transactionId,
    orderId,
    amount,
    paymentMethod,
    status: "success",
    timestamp: new Date().toISOString(),
  };

  console.log(`💳 Payment processed: ${transactionId}`);

  res.json(payment);
});

// Get invoice
router.get("/invoice/:orderId", (req, res) => {
  const invoice = {
    orderId: req.params.orderId,
    invoiceNumber: `INV-${Date.now()}`,
    date: new Date().toISOString(),
    status: "paid",
  };

  res.json(invoice);
});

export default router;
