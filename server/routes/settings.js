const express = require('express');
const CollegeSettings = require('../models/CollegeSettings');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

async function getOrCreateSettings() {
  let settings = await CollegeSettings.findOne({ key: 'default' });
  if (!settings) {
    settings = await CollegeSettings.create({ key: 'default' });
  }
  return settings;
}

// GET /api/settings (public so generator & homepage can read defaults & enabled templates)
router.get('/', async (_req, res) => {
  try {
    const settings = await getOrCreateSettings();
    return res.json({ settings });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load college settings.' });
  }
});

// PUT /api/settings (admin only)
router.put('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const allowedFields = [
      'collegeName',
      'universityName',
      'collegeAddress',
      'collegeContact',
      'defaultLogoUrl',
      'principalSignatureText',
      'authorizedStampText',
      'importantInstructions',
      'defaultTemplateId',
      'enabledTemplates',
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        settings[field] = req.body[field];
      }
    }

    if (Array.isArray(settings.enabledTemplates) && settings.enabledTemplates.length === 0) {
      return res.status(400).json({ message: 'At least one ID card template must remain enabled.' });
    }

    await settings.save();
    return res.json({ settings });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update college settings.' });
  }
});

module.exports = router;
