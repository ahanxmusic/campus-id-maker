export const CR80_DIMENSIONS = {
  widthMm: 85.6,
  heightMm: 53.98,
  // 428 x 270 preserves the exact CR80 aspect ratio (1.585) cleanly at 5px per mm
  canvasWidth: 428,
  canvasHeight: 270,
};

export const ID_TEMPLATES = [
  {
    id: 'classic-navy',
    name: 'Classic Navy Crest',
    description: 'Traditional university crest header with crisp white body & navy band.',
    defaultColors: { primary: '#0F2557', accent: '#2563EB', surface: '#FFFFFF' },
  },
  {
    id: 'modern-horizon',
    name: 'Modern Horizon',
    description: 'Sleek diagonal light-blue gradient header for tech & engineering campuses.',
    defaultColors: { primary: '#1E3A8A', accent: '#0EA5E9', surface: '#FFFFFF' },
  },
  {
    id: 'minimalist-slate',
    name: 'Minimalist Slate',
    description: 'Clean Swiss-grid layout with high-contrast vertical stripe & monospace IDs.',
    defaultColors: { primary: '#0F172A', accent: '#0284C7', surface: '#F8FAFC' },
  },
  {
    id: 'academic-royal',
    name: 'Academic Royal',
    description: 'Framed gold-and-navy ceremonial border with centered institutional seal.',
    defaultColors: { primary: '#172554', accent: '#3B82F6', surface: '#FFFFFF' },
  },
];

export const COLOR_PALETTES = [
  { name: 'Campus Navy', primary: '#0F2557', accent: '#2563EB', surface: '#FFFFFF' },
  { name: 'Sky Cobalt', primary: '#1E3A8A', accent: '#0EA5E9', surface: '#FFFFFF' },
  { name: 'Midnight Indigo', primary: '#172554', accent: '#3B82F6', surface: '#FFFFFF' },
  { name: 'Slate Steel', primary: '#0F172A', accent: '#0284C7', surface: '#F8FAFC' },
];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export const INITIAL_CARD_DATA = {
  // Personal Details
  fullName: '',
  fatherName: '',
  motherName: '',
  dateOfBirth: '',
  gender: 'Male',
  bloodGroup: 'O+',
  photoUrl: '',

  // Academic Details
  collegeName: 'Apex Institute of Technology & Sciences',
  collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
  collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
  collegeLogoUrl: '',
  universityName: 'National Metropolitan University',
  enrollmentNumber: '',
  rollNumber: '',
  course: '',
  department: '',
  currentSemester: '',
  academicSession: '2025-2026',
  admissionYear: '2024',
  passingYear: '2028',

  // Additional Details
  mobileNumber: '',
  email: '',
  residentialAddress: '',
  emergencyContact: '',

  // Customization
  templateId: 'classic-navy',
  customColors: {
    primary: '#0F2557',
    accent: '#2563EB',
    surface: '#FFFFFF',
  },
  layoutOptions: {
    photoShape: 'rounded',
    headerAlign: 'left',
    showWatermark: true,
  },
  principalSignatureText: 'Dr. A. Sen',
  authorizedStampText: 'DIGITAL DRAFT',
  importantInstructions:
    '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable. Misuse is subject to disciplinary action.\n3. If lost, report immediately to Campus Security.',
  status: 'Valid',
  isOfficial: false,
  isDemo: false,
  verificationToken: 'CID-PREVIEW-DRAFT',
};

export const SAMPLE_FILL_DATA = {
  fullName: 'Ananya Verma',
  fatherName: 'Sanjay Verma',
  motherName: 'Kavita Verma',
  dateOfBirth: '2005-05-19',
  gender: 'Female',
  bloodGroup: 'B+',
  collegeName: 'Apex Institute of Technology & Sciences',
  collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
  collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
  universityName: 'National Metropolitan University',
  enrollmentNumber: 'NMU2024IT0218',
  rollNumber: '24IT3018',
  course: 'B.Tech (Information Technology)',
  department: 'Information Technology',
  currentSemester: '4th Semester',
  academicSession: '2025-2026',
  admissionYear: '2024',
  passingYear: '2028',
  mobileNumber: '+91 98102 66441',
  email: 'ananya.verma@student.edu',
  residentialAddress: 'C-19, Vasant Kunj Enclave, New Delhi - 110070',
  emergencyContact: '+91 98102 11009',
  isDemo: true,
  isOfficial: false,
};

export function validateStudentForm(data) {
  const errors = {};
  const required = [
    ['fullName', 'Student full name is required'],
    ['fatherName', "Father's name is required"],
    ['motherName', "Mother's name is required"],
    ['dateOfBirth', 'Date of birth is required'],
    ['gender', 'Gender is required'],
    ['bloodGroup', 'Blood group is required'],
    ['collegeName', 'College name is required'],
    ['universityName', 'University name is required'],
    ['enrollmentNumber', 'Student ID / Enrollment Number is required'],
    ['rollNumber', 'Roll Number is required'],
    ['course', 'Course / Degree is required'],
    ['department', 'Department is required'],
    ['currentSemester', 'Current semester is required'],
    ['academicSession', 'Academic session is required'],
    ['admissionYear', 'Admission year is required'],
    ['passingYear', 'Passing year is required'],
    ['mobileNumber', 'Mobile number is required'],
    ['email', 'Email address is required'],
    ['residentialAddress', 'Residential address is required'],
    ['emergencyContact', 'Emergency contact number is required'],
  ];

  for (const [key, msg] of required) {
    if (!data[key] || String(data[key]).trim() === '') {
      errors[key] = msg;
    }
  }

  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (data.mobileNumber && !/^[+\d\s()-]{7,20}$/.test(data.mobileNumber.trim())) {
    errors.mobileNumber = 'Enter a valid 7–20 digit phone number';
  }
  if (data.emergencyContact && !/^[+\d\s()-]{7,20}$/.test(data.emergencyContact.trim())) {
    errors.emergencyContact = 'Enter a valid emergency phone number';
  }

  const adm = parseInt(data.admissionYear, 10);
  const pass = parseInt(data.passingYear, 10);
  if (data.admissionYear && (Number.isNaN(adm) || adm < 1990 || adm > 2050)) {
    errors.admissionYear = 'Enter a valid year (1990–2050)';
  }
  if (data.passingYear && (Number.isNaN(pass) || pass < 1990 || pass > 2060 || (!Number.isNaN(adm) && pass < adm))) {
    errors.passingYear = 'Passing year must be >= admission year';
  }

  return errors;
}
