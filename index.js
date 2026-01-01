const express = require("express");
const QRCode = require("qrcode");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("QR Code API is running");
});

/**
 * POST /generate
 * Returns REAL PNG image
 */
app.post("/generate", async (req, res) => {
  try {
    const { text, size = 300 } = req.body;

    if (!text) {
      return res.status(400).json({
        error: "Text or URL is required"
      });
    }

    // IMPORTANT HEADERS
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "no-store");

    // STREAM IMAGE DIRECTLY
    await QRCode.toFileStream(res, text, {
      width: size,
      margin: 1,
      errorCorrectionLevel: "H"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to generate QR code"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`QR Code API running on port ${PORT}`);
});
