const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { uploadPhoto, uploadLogo } = require('../middleware/upload');

const router = express.Router();

function handleUpload(uploader, fieldName, subdir) {
  return (req, res) => {
    uploader.single(fieldName)(req, res, (err) => {
      if (err) {
        return res.status(400).json({ message: err.message || 'Image upload failed.' });
      }
      if (!req.file) {
        return res.status(400).json({ message: 'No image file provided.' });
      }
      const relativeUrl = `/uploads/${subdir}/${req.file.filename}`;
      return res.status(201).json({ url: relativeUrl, filename: req.file.filename });
    });
  };
}

// POST /api/upload/photo (authenticated students & admins)
router.post('/photo', requireAuth, handleUpload(uploadPhoto, 'image', 'photos'));

// POST /api/upload/logo (authenticated users can upload custom card logo, admin uses for global logo)
router.post('/logo', requireAuth, handleUpload(uploadLogo, 'image', 'logos'));

// POST /api/upload/official-logo (admin-only global logo)
router.post('/official-logo', requireAuth, requireAdmin, handleUpload(uploadLogo, 'image', 'logos'));

module.exports = router;
