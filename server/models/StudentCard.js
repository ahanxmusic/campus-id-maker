const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const studentCardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    // Personal Details
    fullName: {
      type: String,
      required: [true, 'Student full name is required'],
      trim: true,
      maxlength: 100,
    },
    fatherName: {
      type: String,
      required: [true, "Father's name is required"],
      trim: true,
      maxlength: 100,
    },
    motherName: {
      type: String,
      required: [true, "Mother's name is required"],
      trim: true,
      maxlength: 100,
    },
    dateOfBirth: {
      type: String,
      required: [true, 'Date of birth is required'],
      trim: true,
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    },
    bloodGroup: {
      type: String,
      required: [true, 'Blood group is required'],
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    },
    photoUrl: {
      type: String,
      default: '',
    },

    // Academic Details
    collegeName: {
      type: String,
      required: [true, 'College name is required'],
      trim: true,
      maxlength: 150,
    },
    collegeAddress: {
      type: String,
      trim: true,
      default: '100 University Avenue, Academic Block, New Delhi - 110001',
      maxlength: 200,
    },
    collegeContact: {
      type: String,
      trim: true,
      default: '+91 11 2345 6789 | registrar@campus.edu',
      maxlength: 150,
    },
    collegeLogoUrl: {
      type: String,
      default: '',
    },
    universityName: {
      type: String,
      required: [true, 'University name is required'],
      trim: true,
      maxlength: 150,
    },
    enrollmentNumber: {
      type: String,
      required: [true, 'Student ID / Enrollment Number is required'],
      trim: true,
      maxlength: 60,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll Number is required'],
      trim: true,
      maxlength: 60,
    },
    course: {
      type: String,
      required: [true, 'Course / Degree is required'],
      trim: true,
      maxlength: 100,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
      maxlength: 100,
    },
    currentSemester: {
      type: String,
      required: [true, 'Current semester is required'],
      trim: true,
      maxlength: 30,
    },
    academicSession: {
      type: String,
      required: [true, 'Academic session is required'],
      trim: true,
      maxlength: 30,
    },
    admissionYear: {
      type: String,
      required: [true, 'Admission year is required'],
      trim: true,
      maxlength: 10,
    },
    passingYear: {
      type: String,
      required: [true, 'Passing year is required'],
      trim: true,
      maxlength: 10,
    },

    // Additional Details
    mobileNumber: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    residentialAddress: {
      type: String,
      required: [true, 'Residential address is required'],
      trim: true,
      maxlength: 250,
    },
    emergencyContact: {
      type: String,
      required: [true, 'Emergency contact number is required'],
      trim: true,
      maxlength: 25,
    },

    // Card Customization & Metadata
    templateId: {
      type: String,
      enum: ['classic-navy', 'modern-horizon', 'minimalist-slate', 'academic-royal'],
      default: 'classic-navy',
    },
    customColors: {
      primary: { type: String, default: '#0F2557' },
      accent: { type: String, default: '#2563EB' },
      surface: { type: String, default: '#FFFFFF' },
    },
    layoutOptions: {
      photoShape: {
        type: String,
        enum: ['rounded', 'square', 'circle'],
        default: 'rounded',
      },
      headerAlign: {
        type: String,
        enum: ['left', 'center'],
        default: 'left',
      },
      showWatermark: {
        type: Boolean,
        default: true,
      },
    },
    principalSignatureText: {
      type: String,
      default: 'Dr. R. K. Verma',
      trim: true,
    },
    authorizedStampText: {
      type: String,
      default: 'REGISTRAR OFFICE',
      trim: true,
    },
    importantInstructions: {
      type: String,
      default:
        '1. This card is for campus identification and must be carried while on campus.\n2. If found, please return to the Student Affairs / Registrar Office.\n3. Loss of card must be reported immediately.',
    },

    // QR Verification & Authorization Status
    // Only authorized admins can activate ('Valid'), expire ('Expired'), or revoke ('Revoked') official cards.
    // Self-created student cards start as 'Valid' only when admin-approved or flagged isOfficial=false (demo/draft).
    status: {
      type: String,
      enum: ['Valid', 'Expired', 'Revoked'],
      default: 'Valid',
    },
    isOfficial: {
      type: Boolean,
      default: false,
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      unique: true,
      default: () => `CID-${uuidv4().split('-')[0].toUpperCase()}-${uuidv4().split('-')[1].toUpperCase()}`,
    },
  },
  { timestamps: true }
);

studentCardSchema.index({ fullName: 'text', rollNumber: 'text', enrollmentNumber: 'text' });

module.exports = mongoose.model('StudentCard', studentCardSchema);
