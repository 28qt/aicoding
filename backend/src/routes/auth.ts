import express from "express";

const router = express.Router();

// Validate table QR code
router.post("/validate-table", (req, res) => {
  const { tableId } = req.body;

  if (!tableId) {
    return res.status(400).json({ error: "Table ID is required" });
  }

  // Simple validation - in production, check against database
  const validTablePattern = /^T\d+$|^TABLE-\d+$/i;

  if (validTablePattern.test(tableId)) {
    return res.json({
      valid: true,
      tableId: tableId.toUpperCase(),
      message: "Table validated successfully",
    });
  }

  res.status(400).json({ valid: false, error: "Invalid table ID" });
});

export default router;
