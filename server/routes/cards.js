const express = require('express');
const { v4: uuidv4 } = require('uuid');
const StudentCard = require('../models/StudentCard');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

const REQUIRED_FIELDS = [
  ['fullName', 'Student full name'],
  ['fatherName', "Father's name"],
  ['motherName', "Mother's name"],
  ['dateOfBirth', 'Date of birth'],
  ['gender', 'Gender'],
  ['bloodGroup', 'Blood group'],
  ['collegeName', 'College name'],
  ['universityName', 'University name'],
  ['enrollmentNumber', 'Student ID / Enrollment Number'],
  ['rollNumber', 'Roll Number'],
  ['course', 'Course / Degree'],
  ['department', 'Department'],
  ['currentSemester', 'Current semester'],
  ['academicSession', 'Academic session'],
  ['admissionYear', 'Admission year'],
  ['passingYear', 'Passing year'],
  ['mobileNumber', 'Mobile number'],
  ['email', 'Email address'],
  ['residentialAddress', 'Residential address'],
  ['emergencyContact', 'Emergency contact number'],
];

function validateCardPayload(body) {
  const errors = {};
  for (const [key, label] of REQUIRED_FIELDS) {
    if (!body[key] || String(body[key]).trim() === '') {
      errors[key] = `${label} is required.`;
    }
  }
  if (body.email && !/^\S+@\S+\.\S+$/.test(String(body.email).trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (body.mobileNumber && !/^[+\d\s()-]{7,20}$/.test(String(body.mobileNumber).trim())) {
    errors.mobileNumber = 'Please enter a valid mobile number.';
  }
  if (body.emergencyContact && !/^[+\d\s()-]{7,20}$/.test(String(body.emergencyContact).trim())) {
    errors.emergencyContact = 'Please enter a valid emergency contact number.';
  }
  if (body.admissionYear && body.passingYear) {
    const adm = parseInt(body.admissionYear, 10);
    const pass = parseInt(body.passingYear, 10);
    if (Number.isNaN(adm) || adm < 1990 || adm > 2050) {
      errors.admissionYear = 'Enter a valid admission year.';
    }
    if (Number.isNaN(pass) || pass < 1990 || pass > 2060 || pass < adm) {
      errors.passingYear = 'Passing year must be greater than or equal to admission year.';
    }
  }
  return errors;
}

function sanitizeCardInput(body, isAdmin) {
  const payload = {
    fullName: String(body.fullName || '').trim(),
    fatherName: String(body.fatherName || '').trim(),
    motherName: String(body.motherName || '').trim(),
    dateOfBirth: String(body.dateOfBirth || '').trim(),
    gender: body.gender,
    bloodGroup: body.bloodGroup,
    photoUrl: String(body.photoUrl || '').trim(),
    collegeName: String(body.collegeName || '').trim(),
    collegeAddress: String(body.collegeAddress || '').trim(),
    collegeContact: String(body.collegeContact || '').trim(),
    collegeLogoUrl: String(body.collegeLogoUrl || '').trim(),
    universityName: String(body.universityName || '').trim(),
    enrollmentNumber: String(body.enrollmentNumber || '').trim(),
    rollNumber: String(body.rollNumber || '').trim(),
    course: String(body.course || '').trim(),
    department: String(body.department || '').trim(),
    currentSemester: String(body.currentSemester || '').trim(),
    academicSession: String(body.academicSession || '').trim(),
    admissionYear: String(body.admissionYear || '').trim(),
    passingYear: String(body.passingYear || '').trim(),
    mobileNumber: String(body.mobileNumber || '').trim(),
    email: String(body.email || '').trim().toLowerCase(),
    residentialAddress: String(body.residentialAddress || '').trim(),
    emergencyContact: String(body.emergencyContact || '').trim(),
    templateId: body.templateId || 'classic-navy',
    customColors: {
      primary: body.customColors?.primary || '#0F2557',
      accent: body.customColors?.accent || '#2563EB',
      surface: body.customColors?.surface || '#FFFFFF',
    },
    layoutOptions: {
      photoShape: body.layoutOptions?.photoShape || 'rounded',
      headerAlign: body.layoutOptions?.headerAlign || 'left',
      showWatermark:
        body.layoutOptions?.showWatermark !== undefined
          ? Boolean(body.layoutOptions.showWatermark)
          : true,
    },
    principalSignatureText: String(body.principalSignatureText || 'Dr. A. Sen').trim(),
    authorizedStampText: String(body.authorizedStampText || 'OFFICIAL SEAL').trim(),
    importantInstructions: String(
      body.importantInstructions ||
        '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable. Misuse is subject to disciplinary action.\n3. If lost, report immediately to Campus Security.'
    ).trim(),
  };

  // Only admins can control official/demo flags and verification status directly
  if (isAdmin) {
    if (body.status && ['Valid', 'Expired', 'Revoked'].includes(body.status)) {
      payload.status = body.status;
    }
    if (body.isOfficial !== undefined) {
      payload.isOfficial = Boolean(body.isOfficial);
    }
    if (body.isDemo !== undefined) {
      payload.isDemo = Boolean(body.isDemo);
    }
  }

  return payload;
}

// GET /api/cards - list own cards (student) or all cards with search/filter (admin)
router.get('/', requireAuth, async (req, res) => {
  try {
    const { search = '', status = '', department = '', scope = '' } = req.query;
    const isAdmin = req.user.role === 'admin';
    const query = {};

    if (!isAdmin || scope === 'mine') {
      query.userId = req.user._id;
    }

    if (status && ['Valid', 'Expired', 'Revoked'].includes(status)) {
      query.status = status;
    }

    if (department && department.trim()) {
      query.department = { $regex: department.trim(), $options: 'i' };
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      query.$or = [{ fullName: regex }, { rollNumber: regex }, { enrollmentNumber: regex }];
    }

    const cards = await StudentCard.find(query).sort({ updatedAt: -1 });
    return res.json({ cards });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load student cards.', error: err.message });
  }
});

// GET /api/cards/stats - summary stats for dashboards
router.get('/stats', requireAuth, async (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const match = isAdmin && req.query.scope !== 'mine' ? {} : { userId: req.user._id };

    const [total, valid, expired, revoked, demoCount] = await Promise.all([
      StudentCard.countDocuments(match),
      StudentCard.countDocuments({ ...match, status: 'Valid' }),
      StudentCard.countDocuments({ ...match, status: 'Expired' }),
      StudentCard.countDocuments({ ...match, status: 'Revoked' }),
      StudentCard.countDocuments({ ...match, isDemo: true }),
    ]);

    return res.json({ total, valid, expired, revoked, demoCount });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load stats.' });
  }
});

// GET /api/cards/:id
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const card = await StudentCard.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'ID card record not found.' });
    }
    if (req.user.role !== 'admin' && String(card.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Access denied to this ID card record.' });
    }
    return res.json({ card });
  } catch (err) {
    return res.status(400).json({ message: 'Invalid ID card reference.' });
  }
});

// POST /api/cards - create a new ID card record
router.post('/', requireAuth, async (req, res) => {
  try {
    const errors = validateCardPayload(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed. Please review the form.', errors });
    }

    const isAdmin = req.user.role === 'admin';
    const data = sanitizeCardInput(req.body, isAdmin);

    const card = await StudentCard.create({
      ...data,
      userId: req.user._id,
      // Self-generated cards by students are digital drafts until authorized by an admin
      isOfficial: isAdmin ? Boolean(req.body.isOfficial ?? true) : false,
      isDemo: isAdmin ? Boolean(req.body.isDemo ?? false) : false,
      status: isAdmin && req.body.status ? req.body.status : 'Valid',
      verificationToken: `CID-${uuidv4().split('-')[0].toUpperCase()}-${uuidv4().split('-')[1].toUpperCase()}`,
    });

    return res.status(201).json({ card });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create ID card.', error: err.message });
  }
});

// PUT /api/cards/:id - update an existing card
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const card = await StudentCard.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'ID card record not found.' });
    }
    const isAdmin = req.user.role === 'admin';
    if (!isAdmin && String(card.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'You can only edit your own ID card records.' });
    }

    const errors = validateCardPayload(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed. Please review the form.', errors });
    }

    const updates = sanitizeCardInput(req.body, isAdmin);
    Object.assign(card, updates);
    await card.save();

    return res.json({ card });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update ID card.', error: err.message });
  }
});

// PATCH /api/cards/:id/status - Admin-only activation / expiration / revocation
router.patch('/:id/status', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { status, isOfficial } = req.body;
    if (!['Valid', 'Expired', 'Revoked'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Valid, Expired, or Revoked.' });
    }
    const card = await StudentCard.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'ID card record not found.' });
    }
    card.status = status;
    if (isOfficial !== undefined) {
      card.isOfficial = Boolean(isOfficial);
    }
    await card.save();
    return res.json({ card });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update ID status.' });
  }
});

// DELETE /api/cards/:id
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const card = await StudentCard.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: 'ID card record not found.' });
    }
    if (req.user.role !== 'admin' && String(card.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'You do not have permission to delete this record.' });
    }
    await card.deleteOne();
    return res.json({ message: 'ID card record deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete ID card record.' });
  }
});

module.exports = router;
