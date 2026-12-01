const express = require('express');
const StudentCard = require('../models/StudentCard');

const router = express.Router();

// GET /api/verify/:token
// Public QR verification endpoint — strictly returns ONLY non-private fields.
router.get('/:token', async (req, res) => {
  try {
    const token = String(req.params.token || '').trim();
    if (!token) {
      return res.status(400).json({ message: 'Verification token is required.' });
    }

    const card = await StudentCard.findOne({ verificationToken: token }).select(
      'fullName enrollmentNumber collegeName course status isOfficial isDemo academicSession updatedAt verificationToken'
    );

    if (!card) {
      return res.status(404).json({
        found: false,
        message: 'No campus ID record matches this QR verification code.',
      });
    }

    // Never expose private personal info (DOB, blood group, address, phone, email, parents)
    return res.json({
      found: true,
      verification: {
        verificationToken: card.verificationToken,
        studentName: card.fullName,
        enrollmentNumber: card.enrollmentNumber,
        collegeName: card.collegeName,
        course: card.course,
        academicSession: card.academicSession,
        status: card.status,
        isOfficial: card.isOfficial,
        isDemo: card.isDemo,
        lastVerifiedUpdate: card.updatedAt,
        disclaimer: card.isDemo
          ? 'This is a demonstration sample card and is NOT an officially authorized institutional ID.'
          : card.isOfficial
          ? 'Issued and managed by an authorized Campus ID administrator.'
          : 'Self-generated digital student draft — pending official institutional authorization.',
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Verification lookup failed.' });
  }
});

module.exports = router;
