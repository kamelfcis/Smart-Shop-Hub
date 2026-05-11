const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { addWatermark } = require("../utils/watermarkService");

const router = express.Router();

const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.random().toString(36).substring(7) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpeg, jpg, png, gif, webp)"));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

router.post("/upload", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }

  try {
    const uploadedFilePath = req.file.path;
    const watermarkText = process.env.WATERMARK_TEXT || "© YADAWY";
    const watermarkPosition = process.env.WATERMARK_POSITION || "bottom-right";
    const watermarkOpacity = parseFloat(process.env.WATERMARK_OPACITY || 0.7);

    // Apply watermark
    await addWatermark(uploadedFilePath, watermarkText, {
      position: watermarkPosition,
      opacity: watermarkOpacity,
      fontSize: 40,
      color: "#FFFFFF",
    });

    const baseUrl = process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 3000}`;
    const imageUrl = `${baseUrl}/uploads/${req.file.filename}`;

    res.json({
      success: true,
      data: {
        imageUrl,
        filename: req.file.filename,
        watermarkApplied: true,
      },
    });
  } catch (err) {
    console.error("Upload/Watermark error:", err);

    // Clean up uploaded file if watermarking fails
    try {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    } catch (cleanupErr) {
      console.error("Cleanup error:", cleanupErr);
    }

    res.status(500).json({
      success: false,
      message: `Upload failed: ${err.message}`,
    });
  }
});

module.exports = router;
