const bcrypt = require('bcryptjs');
const User = require('../models/User');
const StudentCard = require('../models/StudentCard');
const CollegeSettings = require('../models/CollegeSettings');

async function seedDatabase() {
  const existingUsers = await User.countDocuments();
  let adminUser = await User.findOne({ email: 'admin@campusid.edu' });
  let studentUser = await User.findOne({ email: 'aarav.sharma@student.edu' });

  if (existingUsers === 0 || !adminUser || !studentUser) {
    if (!adminUser) {
      const adminHash = await bcrypt.hash('Admin@123', 10);
      adminUser = await User.create({
        name: 'Dr. Meera Kulkarni (Admin)',
        email: 'admin@campusid.edu',
        passwordHash: adminHash,
        role: 'admin',
        department: 'Office of the Registrar',
      });
    }

    if (!studentUser) {
      const studentHash = await bcrypt.hash('Student@123', 10);
      studentUser = await User.create({
        name: 'Aarav Sharma',
        email: 'aarav.sharma@student.edu',
        passwordHash: studentHash,
        role: 'student',
        department: 'Computer Science & Engineering',
        enrollmentNumber: 'NMU2024CSE0142',
      });
    }
  }

  const settingsCount = await CollegeSettings.countDocuments();
  if (settingsCount === 0) {
    await CollegeSettings.create({
      key: 'default',
      collegeName: 'Apex Institute of Technology & Sciences',
      universityName: 'National Metropolitan University',
      collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
      collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      principalSignatureText: 'Dr. A. Sen',
      authorizedStampText: 'DEMO / SAMPLE SEAL',
      importantInstructions:
        '1. Sample card generated for demonstration only.\n2. Cardholder must display official ID on campus.\n3. If found, return to the Student Affairs Office.',
      defaultTemplateId: 'classic-navy',
      enabledTemplates: ['classic-navy', 'modern-horizon', 'minimalist-slate', 'academic-royal'],
    });
  }

  const cardCount = await StudentCard.countDocuments();
  if (cardCount === 0) {
    await StudentCard.insertMany([
      {
        userId: studentUser._id,
        fullName: 'Aarav Sharma',
        fatherName: 'Rajesh Sharma',
        motherName: 'Sunita Sharma',
        dateOfBirth: '2005-08-14',
        gender: 'Male',
        bloodGroup: 'O+',
        collegeName: 'Apex Institute of Technology & Sciences',
        collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
        collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
        universityName: 'National Metropolitan University',
        enrollmentNumber: 'NMU2024CSE0142',
        rollNumber: '24CSE1042',
        course: 'B.Tech (Honours)',
        department: 'Computer Science & Engineering',
        currentSemester: '4th Semester',
        academicSession: '2025-2026',
        admissionYear: '2024',
        passingYear: '2028',
        mobileNumber: '+91 98765 43210',
        email: 'aarav.sharma@student.edu',
        residentialAddress: 'B-42, Green Park Extension, New Delhi - 110016',
        emergencyContact: '+91 98111 22334',
        templateId: 'classic-navy',
        customColors: { primary: '#0F2557', accent: '#2563EB', surface: '#FFFFFF' },
        layoutOptions: { photoShape: 'rounded', headerAlign: 'left', showWatermark: true },
        principalSignatureText: 'Dr. A. Sen',
        authorizedStampText: 'DEMO SAMPLE',
        status: 'Valid',
        isOfficial: false,
        isDemo: true,
        verificationToken: 'CID-DEMO-AARAV01',
      },
      {
        userId: studentUser._id,
        fullName: 'Aarav Sharma',
        fatherName: 'Rajesh Sharma',
        motherName: 'Sunita Sharma',
        dateOfBirth: '2005-08-14',
        gender: 'Male',
        bloodGroup: 'O+',
        collegeName: 'Apex Institute of Technology & Sciences',
        collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
        collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
        universityName: 'National Metropolitan University',
        enrollmentNumber: 'NMU2024CSE0142',
        rollNumber: '24CSE1042',
        course: 'B.Tech (Honours)',
        department: 'Computer Science & Engineering',
        currentSemester: '4th Semester',
        academicSession: '2025-2026',
        admissionYear: '2024',
        passingYear: '2028',
        mobileNumber: '+91 98765 43210',
        email: 'aarav.sharma@student.edu',
        residentialAddress: 'B-42, Green Park Extension, New Delhi - 110016',
        emergencyContact: '+91 98111 22334',
        templateId: 'modern-horizon',
        customColors: { primary: '#1E3A8A', accent: '#0EA5E9', surface: '#FFFFFF' },
        layoutOptions: { photoShape: 'circle', headerAlign: 'left', showWatermark: true },
        principalSignatureText: 'Dr. A. Sen',
        authorizedStampText: 'DEMO SAMPLE',
        status: 'Valid',
        isOfficial: false,
        isDemo: true,
        verificationToken: 'CID-DEMO-AARAV02',
      },
      {
        userId: adminUser._id,
        fullName: 'Priya Nair',
        fatherName: 'Suresh Nair',
        motherName: 'Lakshmi Nair',
        dateOfBirth: '2004-11-22',
        gender: 'Female',
        bloodGroup: 'A+',
        collegeName: 'Apex Institute of Technology & Sciences',
        collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
        collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
        universityName: 'National Metropolitan University',
        enrollmentNumber: 'NMU2023ECE0089',
        rollNumber: '23ECE2089',
        course: 'B.Tech',
        department: 'Electronics & Communication',
        currentSemester: '6th Semester',
        academicSession: '2025-2026',
        admissionYear: '2023',
        passingYear: '2027',
        mobileNumber: '+91 99100 54321',
        email: 'priya.nair@student.edu',
        residentialAddress: '14, Lotus Enclave, Noida Sector 62, UP - 201309',
        emergencyContact: '+91 98180 77889',
        templateId: 'academic-royal',
        customColors: { primary: '#172554', accent: '#3B82F6', surface: '#FFFFFF' },
        layoutOptions: { photoShape: 'rounded', headerAlign: 'center', showWatermark: true },
        principalSignatureText: 'Dr. A. Sen',
        authorizedStampText: 'DEMO SAMPLE',
        status: 'Valid',
        isOfficial: false,
        isDemo: true,
        verificationToken: 'CID-DEMO-PRIYA03',
      },
      {
        userId: adminUser._id,
        fullName: 'Rohan Malhotra',
        fatherName: 'Vikram Malhotra',
        motherName: 'Anjali Malhotra',
        dateOfBirth: '2002-03-09',
        gender: 'Male',
        bloodGroup: 'B+',
        collegeName: 'Apex Institute of Technology & Sciences',
        collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
        collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
        universityName: 'National Metropolitan University',
        enrollmentNumber: 'NMU2021MBA0017',
        rollNumber: '21MBA4017',
        course: 'MBA',
        department: 'School of Management',
        currentSemester: '4th Semester',
        academicSession: '2022-2023',
        admissionYear: '2021',
        passingYear: '2023',
        mobileNumber: '+91 98220 11223',
        email: 'rohan.malhotra@alumni.edu',
        residentialAddress: '78, Model Town, Gurugram, Haryana - 122001',
        emergencyContact: '+91 98220 99887',
        templateId: 'minimalist-slate',
        customColors: { primary: '#0F172A', accent: '#0284C7', surface: '#FFFFFF' },
        layoutOptions: { photoShape: 'square', headerAlign: 'left', showWatermark: true },
        principalSignatureText: 'Dr. A. Sen',
        authorizedStampText: 'DEMO SAMPLE',
        status: 'Expired',
        isOfficial: false,
        isDemo: true,
        verificationToken: 'CID-DEMO-ROHAN04',
      },
    ]);
  }

  console.log('Database seed check complete.');
}

module.exports = seedDatabase;
