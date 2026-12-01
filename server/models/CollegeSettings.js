const mongoose = require('mongoose');

const collegeSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'default',
    },
    collegeName: {
      type: String,
      default: 'Apex Institute of Technology & Sciences',
      trim: true,
    },
    universityName: {
      type: String,
      default: 'National Metropolitan University',
      trim: true,
    },
    collegeAddress: {
      type: String,
      default: 'Sector 18, Institutional Area, New Delhi - 110075',
      trim: true,
    },
    collegeContact: {
      type: String,
      default: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      trim: true,
    },
    defaultLogoUrl: {
      type: String,
      default: '',
    },
    principalSignatureText: {
      type: String,
      default: 'Dr. A. Sen',
      trim: true,
    },
    authorizedStampText: {
      type: String,
      default: 'OFFICIAL SEAL',
      trim: true,
    },
    importantInstructions: {
      type: String,
      default:
        '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable. Misuse is subject to disciplinary action.\n3. If lost, report immediately to Campus Security.',
    },
    defaultTemplateId: {
      type: String,
      enum: ['classic-navy', 'modern-horizon', 'minimalist-slate', 'academic-royal'],
      default: 'classic-navy',
    },
    enabledTemplates: {
      type: [String],
      default: ['classic-navy', 'modern-horizon', 'minimalist-slate', 'academic-royal'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CollegeSettings', collegeSettingsSchema);
