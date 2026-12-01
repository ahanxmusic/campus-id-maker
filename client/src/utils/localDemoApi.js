// Static-host fallback used ONLY when no Express/MongoDB backend is reachable (e.g., GitHub Pages)
const STORAGE_KEY = 'campus_id_maker_static_db_v1';

const SEED_STATE = {
  users: [
    {
      id: 'u-admin-1',
      name: 'Dr. Meera Kulkarni (Admin)',
      email: 'admin@campusid.edu',
      password: 'Admin@123',
      role: 'admin',
      department: 'Office of the Registrar',
      enrollmentNumber: '',
    },
    {
      id: 'u-student-1',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@student.edu',
      password: 'Student@123',
      role: 'student',
      department: 'Computer Science & Engineering',
      enrollmentNumber: 'NMU2024CSE0142',
    },
  ],
  settings: {
    collegeName: 'Apex Institute of Technology & Sciences',
    universityName: 'National Metropolitan University',
    collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
    collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
    defaultLogoUrl: '',
    principalSignatureText: 'Dr. A. Sen',
    authorizedStampText: 'DEMO / SAMPLE SEAL',
    importantInstructions:
      '1. Sample card generated for demonstration only.\n2. Cardholder must display official ID on campus.\n3. If found, return to the Student Affairs Office.',
    defaultTemplateId: 'classic-navy',
    enabledTemplates: ['classic-navy', 'modern-horizon', 'minimalist-slate', 'academic-royal'],
  },
  cards: [
    {
      _id: 'demo-card-1',
      userId: 'u-student-1',
      fullName: 'Aarav Sharma',
      fatherName: 'Rajesh Sharma',
      motherName: 'Sunita Sharma',
      dateOfBirth: '2005-08-14',
      gender: 'Male',
      bloodGroup: 'O+',
      photoUrl: '',
      collegeName: 'Apex Institute of Technology & Sciences',
      collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
      collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      collegeLogoUrl: '',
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
      importantInstructions:
        '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable. Misuse is subject to disciplinary action.\n3. If lost, report immediately to Campus Security.',
      status: 'Valid',
      isOfficial: false,
      isDemo: true,
      verificationToken: 'CID-DEMO-AARAV01',
      updatedAt: new Date().toISOString(),
    },
    {
      _id: 'demo-card-2',
      userId: 'u-student-1',
      fullName: 'Aarav Sharma',
      fatherName: 'Rajesh Sharma',
      motherName: 'Sunita Sharma',
      dateOfBirth: '2005-08-14',
      gender: 'Male',
      bloodGroup: 'O+',
      photoUrl: '',
      collegeName: 'Apex Institute of Technology & Sciences',
      collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
      collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      collegeLogoUrl: '',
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
      importantInstructions:
        '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable.',
      status: 'Valid',
      isOfficial: false,
      isDemo: true,
      verificationToken: 'CID-DEMO-AARAV02',
      updatedAt: new Date().toISOString(),
    },
    {
      _id: 'demo-card-3',
      userId: 'u-admin-1',
      fullName: 'Priya Nair',
      fatherName: 'Suresh Nair',
      motherName: 'Lakshmi Nair',
      dateOfBirth: '2004-11-22',
      gender: 'Female',
      bloodGroup: 'A+',
      photoUrl: '',
      collegeName: 'Apex Institute of Technology & Sciences',
      collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
      collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      collegeLogoUrl: '',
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
      importantInstructions: '1. Cardholder must display this ID inside campus premises.',
      status: 'Valid',
      isOfficial: false,
      isDemo: true,
      verificationToken: 'CID-DEMO-PRIYA03',
      updatedAt: new Date().toISOString(),
    },
    {
      _id: 'demo-card-4',
      userId: 'u-admin-1',
      fullName: 'Rohan Malhotra',
      fatherName: 'Vikram Malhotra',
      motherName: 'Anjali Malhotra',
      dateOfBirth: '2002-03-09',
      gender: 'Male',
      bloodGroup: 'B+',
      photoUrl: '',
      collegeName: 'Apex Institute of Technology & Sciences',
      collegeAddress: 'Sector 18, Institutional Area, New Delhi - 110075',
      collegeContact: '+91 11 4089 2200 | idcell@apexinstitute.edu',
      collegeLogoUrl: '',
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
      importantInstructions: '1. Cardholder must display this ID inside campus premises.',
      status: 'Expired',
      isOfficial: false,
      isDemo: true,
      verificationToken: 'CID-DEMO-ROHAN04',
      updatedAt: new Date().toISOString(),
    },
  ],
};

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_STATE));
      return structuredClone(SEED_STATE);
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(SEED_STATE);
  }
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function stripUser(u) {
  const { password: _pw, ...rest } = u;
  return rest;
}

function makeToken() {
  const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CID-${part()}-${part()}`;
}

export async function handleLocalDemoApi(path, options = {}, token) {
  const db = loadDb();
  const method = (options.method || 'GET').toUpperCase();
  const [pathname, queryString] = path.split('?');
  const params = new URLSearchParams(queryString || '');
  const body =
    options.body && typeof options.body === 'string' ? JSON.parse(options.body) : options.body;

  const currentUser = token ? db.users.find((u) => `static-${u.id}` === token) : null;

  // Auth
  if (pathname === '/auth/login' && method === 'POST') {
    const user = db.users.find(
      (u) => u.email.toLowerCase() === String(body.email || '').toLowerCase() && u.password === body.password
    );
    if (!user) throw new Error('Invalid email or password.');
    if (body.expectedRole && user.role !== body.expectedRole) {
      throw new Error('This account does not have administrator access.');
    }
    return { token: `static-${user.id}`, user: stripUser(user) };
  }

  if (pathname === '/auth/register' && method === 'POST') {
    if (db.users.some((u) => u.email.toLowerCase() === String(body.email || '').toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: `u-${Date.now()}`,
      name: body.name,
      email: body.email.toLowerCase(),
      password: body.password,
      role: 'student',
      department: body.department || '',
      enrollmentNumber: body.enrollmentNumber || '',
    };
    db.users.push(newUser);
    saveDb(db);
    return { token: `static-${newUser.id}`, user: stripUser(newUser) };
  }

  if (pathname === '/auth/me' && method === 'GET') {
    if (!currentUser) throw new Error('Session expired.');
    return { user: stripUser(currentUser) };
  }

  if (pathname === '/auth/profile' && method === 'PUT') {
    if (!currentUser) throw new Error('Authentication required.');
    currentUser.name = body.name || currentUser.name;
    currentUser.department = body.department || '';
    currentUser.enrollmentNumber = body.enrollmentNumber || '';
    saveDb(db);
    return { user: stripUser(currentUser) };
  }

  // Settings
  if (pathname === '/settings' && method === 'GET') {
    return { settings: db.settings };
  }
  if (pathname === '/settings' && method === 'PUT') {
    if (currentUser?.role !== 'admin') throw new Error('Administrator privileges required.');
    db.settings = { ...db.settings, ...body };
    saveDb(db);
    return { settings: db.settings };
  }

  // Public QR Verify
  if (pathname.startsWith('/verify/') && method === 'GET') {
    const verifyToken = decodeURIComponent(pathname.replace('/verify/', ''));
    const card = db.cards.find((c) => c.verificationToken === verifyToken);
    if (!card) throw new Error('No campus ID record matches this QR verification code.');
    return {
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
        disclaimer: card.isDemo
          ? 'This is a demonstration sample card and is NOT an officially authorized institutional ID.'
          : card.isOfficial
          ? 'Issued and managed by an authorized Campus ID administrator.'
          : 'Self-generated digital student draft — pending official institutional authorization.',
      },
    };
  }

  // Uploads (convert File in FormData to base64 DataURL for static demo)
  if (pathname.startsWith('/upload/') && method === 'POST') {
    const file = options.body instanceof FormData ? options.body.get('image') : null;
    if (!file) throw new Error('No image file provided.');
    const url = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read image.'));
      reader.readAsDataURL(file);
    });
    return { url };
  }

  // Cards
  if (pathname === '/cards/stats' && method === 'GET') {
    if (!currentUser) throw new Error('Authentication required.');
    const scoped =
      currentUser.role === 'admin' && params.get('scope') !== 'mine'
        ? db.cards
        : db.cards.filter((c) => c.userId === currentUser.id);
    return {
      total: scoped.length,
      valid: scoped.filter((c) => c.status === 'Valid').length,
      expired: scoped.filter((c) => c.status === 'Expired').length,
      revoked: scoped.filter((c) => c.status === 'Revoked').length,
    };
  }

  if (pathname === '/cards' && method === 'GET') {
    if (!currentUser) throw new Error('Authentication required.');
    let list =
      currentUser.role === 'admin' && params.get('scope') !== 'mine'
        ? [...db.cards]
        : db.cards.filter((c) => c.userId === currentUser.id);
    const status = params.get('status');
    const search = (params.get('search') || '').toLowerCase();
    if (status) list = list.filter((c) => c.status === status);
    if (search) {
      list = list.filter(
        (c) =>
          c.fullName.toLowerCase().includes(search) ||
          c.rollNumber.toLowerCase().includes(search) ||
          c.enrollmentNumber.toLowerCase().includes(search)
      );
    }
    return { cards: list };
  }

  if (pathname === '/cards' && method === 'POST') {
    if (!currentUser) throw new Error('Authentication required.');
    const card = {
      ...body,
      _id: `card-${Date.now()}`,
      userId: currentUser.id,
      status: currentUser.role === 'admin' && body.status ? body.status : 'Valid',
      isOfficial: currentUser.role === 'admin',
      isDemo: false,
      verificationToken: makeToken(),
      updatedAt: new Date().toISOString(),
    };
    db.cards.unshift(card);
    saveDb(db);
    return { card };
  }

  if (pathname.startsWith('/cards/') && pathname.endsWith('/status') && method === 'PATCH') {
    if (currentUser?.role !== 'admin') throw new Error('Administrator privileges required.');
    const id = pathname.split('/')[2];
    const card = db.cards.find((c) => c._id === id);
    if (!card) throw new Error('Card not found.');
    card.status = body.status;
    if (body.isOfficial !== undefined) card.isOfficial = Boolean(body.isOfficial);
    card.updatedAt = new Date().toISOString();
    saveDb(db);
    return { card };
  }

  if (pathname.startsWith('/cards/') && method === 'GET') {
    if (!currentUser) throw new Error('Authentication required.');
    const id = pathname.split('/')[2];
    const card = db.cards.find((c) => c._id === id);
    if (!card) throw new Error('ID card record not found.');
    return { card };
  }

  if (pathname.startsWith('/cards/') && method === 'PUT') {
    if (!currentUser) throw new Error('Authentication required.');
    const id = pathname.split('/')[2];
    const idx = db.cards.findIndex((c) => c._id === id);
    if (idx === -1) throw new Error('ID card record not found.');
    db.cards[idx] = { ...db.cards[idx], ...body, updatedAt: new Date().toISOString() };
    saveDb(db);
    return { card: db.cards[idx] };
  }

  if (pathname.startsWith('/cards/') && method === 'DELETE') {
    if (!currentUser) throw new Error('Authentication required.');
    const id = pathname.split('/')[2];
    db.cards = db.cards.filter((c) => c._id !== id);
    saveDb(db);
    return { message: 'ID card record deleted successfully.' };
  }

  throw new Error('Endpoint unavailable in static mode.');
}
