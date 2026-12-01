import { QRCodeSVG } from 'qrcode.react';
import { CR80_DIMENSIONS } from '../utils/cardDefaults';

function DefaultCrestLogo({ primary, accent }) {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
      <path
        d="M24 3L42 10V23C42 33.5 34.4 42.2 24 45C13.6 42.2 6 33.5 6 23V10L24 3Z"
        fill="#FFFFFF"
        fillOpacity="0.18"
        stroke="#FFFFFF"
        strokeWidth="2.2"
      />
      <path
        d="M24 9L36 14V23C36 30.3 30.8 36.6 24 38.8C17.2 36.6 12 30.3 12 23V14L24 9Z"
        fill={accent}
        fillOpacity="0.85"
      />
      <path d="M16 20L24 16L32 20L24 24L16 20Z" fill="#FFFFFF" />
      <path d="M19 22.5V28.5C19 29.8 21.2 31 24 31C26.8 31 29 29.8 29 28.5V22.5" stroke="#FFFFFF" strokeWidth="1.8" />
    </svg>
  );
}

function AuthorizedStampSvg({ text, color }) {
  const words = (text || 'DIGITAL DRAFT').trim().toUpperCase().split(/\s+/);
  const line1 = (words[0] || 'CAMPUS').slice(0, 10);
  const line2 = (words.slice(1).join(' ') || 'CAMPUS ID').slice(0, 10);
  return (
    <svg viewBox="0 0 80 80" className="w-[44px] h-[44px] opacity-85" fill="none">
      <circle cx="40" cy="40" r="35" stroke={color} strokeWidth="2.2" strokeDasharray="3 2" />
      <circle cx="40" cy="40" r="27" stroke={color} strokeWidth="1.2" />
      <text
        x="40"
        y="37"
        textAnchor="middle"
        fill={color}
        fontSize="7"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        {line1}
      </text>
      <text
        x="40"
        y="47"
        textAnchor="middle"
        fill={color}
        fontSize="6.4"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        {line2}
      </text>
    </svg>
  );
}

function StudentAvatarPlaceholder({ primary }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400"
      style={{ backgroundColor: '#EFF6FF' }}
    >
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none">
        <circle cx="32" cy="23" r="11" fill={primary} fillOpacity="0.25" />
        <path
          d="M14 54C14 43.5 22 37 32 37C42 37 50 43.5 50 54"
          fill={primary}
          fillOpacity="0.25"
        />
      </svg>
    </div>
  );
}

export function IDCardFront({ card }) {
  const templateId = card?.templateId || 'classic-navy';
  const primary = card?.customColors?.primary || '#0F2557';
  const accent = card?.customColors?.accent || '#2563EB';
  const surface = card?.customColors?.surface || '#FFFFFF';
  const photoShape = card?.layoutOptions?.photoShape || 'rounded';
  const headerAlign = card?.layoutOptions?.headerAlign || 'left';
  const showWatermark = card?.layoutOptions?.showWatermark !== false;

  const isDraftOrDemo = Boolean(card?.isDemo) || !card?.isOfficial;
  const badgeText = card?.isDemo ? 'DEMO SAMPLE' : !card?.isOfficial ? 'DIGITAL DRAFT' : 'OFFICIAL ID';

  const photoRadiusClass =
    photoShape === 'circle' ? 'rounded-full' : photoShape === 'square' ? 'rounded-sm' : 'rounded-lg';

  const headerStyle =
    templateId === 'modern-horizon'
      ? { background: `linear-gradient(125deg, ${primary} 0%, ${accent} 100%)` }
      : templateId === 'minimalist-slate'
      ? { backgroundColor: '#FFFFFF', color: primary, borderBottom: `2px solid ${primary}` }
      : { backgroundColor: primary };

  const isLightHeader = templateId === 'minimalist-slate';

  return (
    <div
      className="relative overflow-hidden select-none flex flex-col justify-between"
      style={{
        width: `${CR80_DIMENSIONS.canvasWidth}px`,
        height: `${CR80_DIMENSIONS.canvasHeight}px`,
        backgroundColor: surface,
        border: templateId === 'academic-royal' ? `3px solid ${primary}` : '1px solid #cbd5e1',
        borderRadius: '12px',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Subtle security pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(${primary} 1px, transparent 1px)`,
          backgroundSize: '12px 12px',
        }}
      />

      {/* Minimalist left accent bar */}
      {templateId === 'minimalist-slate' && (
        <div
          className="absolute left-0 top-0 bottom-0 w-2.5 z-10"
          style={{ background: `linear-gradient(180deg, ${primary}, ${accent})` }}
        />
      )}

      {/* Optional Draft / Demo Watermark */}
      {showWatermark && isDraftOrDemo && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden">
          <span
            className="text-[20px] font-extrabold tracking-[0.22em] uppercase -rotate-12 opacity-[0.09] whitespace-nowrap"
            style={{ color: primary }}
          >
            {card?.isDemo ? 'SAMPLE DEMONSTRATION' : 'UNOFFICIAL DRAFT'}
          </span>
        </div>
      )}

      {/* Header */}
      <div
        className={`relative z-10 px-3.5 py-2 flex items-center gap-2.5 ${
          templateId === 'minimalist-slate' ? 'pl-5' : ''
        } ${headerAlign === 'center' ? 'justify-center text-center' : 'justify-between'}`}
        style={headerStyle}
      >
        <div className={`flex items-center gap-2.5 min-w-0 ${headerAlign === 'center' ? 'flex-col gap-0.5' : ''}`}>
          <div
            className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 overflow-hidden p-0.5"
            style={{
              backgroundColor: isLightHeader ? `${primary}15` : 'rgba(255,255,255,0.14)',
              border: `1px solid ${isLightHeader ? `${primary}30` : 'rgba(255,255,255,0.28)'}`,
            }}
          >
            {card?.collegeLogoUrl ? (
              <img
                src={card.collegeLogoUrl}
                alt="College Logo"
                crossOrigin="anonymous"
                className="w-full h-full object-contain"
              />
            ) : (
              <DefaultCrestLogo primary={primary} accent={accent} />
            )}
          </div>
          <div className="min-w-0">
            <div
              className="text-[11px] font-bold uppercase tracking-wide leading-tight truncate"
              style={{ color: isLightHeader ? primary : '#FFFFFF', maxWidth: '285px' }}
            >
              {card?.collegeName || 'College / Institution Name'}
            </div>
            <div
              className="text-[8px] leading-tight truncate mt-0.5"
              style={{
                color: isLightHeader ? '#475569' : 'rgba(255,255,255,0.85)',
                maxWidth: '285px',
              }}
            >
              {card?.collegeAddress || 'College Address'}
            </div>
          </div>
        </div>

        {headerAlign !== 'center' && (
          <span
            className="text-[7.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0"
            style={{
              backgroundColor: isLightHeader ? primary : 'rgba(255,255,255,0.18)',
              color: '#FFFFFF',
            }}
          >
            {badgeText}
          </span>
        )}
      </div>

      {/* Main Content */}
      <div
        className={`relative z-10 flex-1 px-3.5 py-2 flex items-center gap-3 ${
          templateId === 'minimalist-slate' ? 'pl-5' : ''
        }`}
      >
        {/* Student Photo */}
        <div className="flex flex-col items-center shrink-0">
          <div
            className={`w-[78px] h-[94px] overflow-hidden border-2 shadow-sm bg-white ${photoRadiusClass}`}
            style={{ borderColor: accent }}
          >
            {card?.photoUrl ? (
              <img
                src={card.photoUrl}
                alt={card.fullName || 'Student'}
                crossOrigin="anonymous"
                className="w-full h-full object-cover"
              />
            ) : (
              <StudentAvatarPlaceholder primary={primary} />
            )}
          </div>
          <span
            className="mt-1 text-[7px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: `${accent}18`, color: primary }}
          >
            STUDENT ID
          </span>
        </div>

        {/* Details Grid */}
        <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5">
          <div>
            <div
              className="text-[14px] font-extrabold tracking-tight leading-tight truncate"
              style={{ color: primary }}
            >
              {card?.fullName || 'Student Full Name'}
            </div>
            <div className="text-[9px] font-semibold truncate mt-0.5" style={{ color: accent }}>
              {card?.course || 'Course / Degree'} • {card?.department || 'Department'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5 mt-1.5 text-[8.5px]">
            <div className="min-w-0">
              <div className="text-[7px] uppercase tracking-wider text-slate-400 font-semibold">
                Student ID / Enrollment
              </div>
              <div className="font-mono-id font-bold text-slate-800 truncate">
                {card?.enrollmentNumber || 'ENROLL-0000'}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[7px] uppercase tracking-wider text-slate-400 font-semibold">
                Roll Number
              </div>
              <div className="font-mono-id font-bold text-slate-800 truncate">
                {card?.rollNumber || 'ROLL-000'}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[7px] uppercase tracking-wider text-slate-400 font-semibold">
                Academic Session
              </div>
              <div className="font-semibold text-slate-700 truncate">
                {card?.academicSession || '2025-2026'}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[7px] uppercase tracking-wider text-slate-400 font-semibold">
                Semester / Batch
              </div>
              <div className="font-semibold text-slate-700 truncate">
                {card?.currentSemester || 'Sem 1'} ({card?.admissionYear || '2024'}–{card?.passingYear || '2028'})
              </div>
            </div>
          </div>

          {/* Signature & Authorized Stamp Row */}
          <div className="flex items-end justify-between mt-1 pt-1 border-t border-slate-200/80">
            <div className="flex items-center gap-1.5">
              <AuthorizedStampSvg text={card?.authorizedStampText || 'DIGITAL DRAFT'} color={accent} />
            </div>
            <div className="text-right">
              <div
                className="font-signature text-[15px] leading-none pr-1"
                style={{ color: primary }}
              >
                {card?.principalSignatureText || 'Dr. A. Sen'}
              </div>
              <div className="text-[6.8px] font-semibold uppercase tracking-wider text-slate-500 border-t border-slate-300 pt-0.5 mt-0.5">
                Principal&apos;s Signature
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div
        className={`relative z-10 px-3.5 py-1 flex items-center justify-between text-[7.2px] font-medium ${
          templateId === 'minimalist-slate' ? 'pl-5' : ''
        }`}
        style={{ backgroundColor: `${primary}10`, color: primary }}
      >
        <span className="truncate max-w-[260px]">
          {card?.universityName || 'University Name'}
        </span>
        <span className="font-mono-id font-semibold shrink-0">
          {card?.isDemo ? 'DEMO CARD' : card?.isOfficial ? 'VERIFIED CAMPUS ID' : 'PREVIEW DRAFT'}
        </span>
      </div>
    </div>
  );
}

export function IDCardBack({ card }) {
  const templateId = card?.templateId || 'classic-navy';
  const primary = card?.customColors?.primary || '#0F2557';
  const accent = card?.customColors?.accent || '#2563EB';
  const surface = card?.customColors?.surface || '#FFFFFF';

  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const verificationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${normalizedBase}verify/${card?.verificationToken || 'CID-PREVIEW-DRAFT'}`
      : `${normalizedBase}verify/${card?.verificationToken || 'CID-PREVIEW-DRAFT'}`;

  const instructionLines = (
    card?.importantInstructions ||
    '1. Cardholder must display this ID inside campus premises.\n2. Non-transferable. If found, return to the Registrar Office.'
  )
    .split('\n')
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div
      className="relative overflow-hidden select-none flex flex-col justify-between"
      style={{
        width: `${CR80_DIMENSIONS.canvasWidth}px`,
        height: `${CR80_DIMENSIONS.canvasHeight}px`,
        backgroundColor: surface,
        border: templateId === 'academic-royal' ? `3px solid ${primary}` : '1px solid #cbd5e1',
        borderRadius: '12px',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Top Magnetic-style Header Strip */}
      <div
        className="px-3.5 py-1.5 flex items-center justify-between text-white"
        style={{ backgroundColor: primary }}
      >
        <span className="text-[8.5px] font-bold uppercase tracking-wider">
          Student Identity Verification &amp; Emergency Card
        </span>
        <span className="font-mono-id text-[8px] opacity-90">
          {card?.verificationToken || 'CID-PREVIEW-DRAFT'}
        </span>
      </div>

      {/* Main Back Content */}
      <div className="flex-1 px-3.5 py-2.5 flex gap-3 items-stretch">
        {/* Left Info Column */}
        <div className="flex-1 min-w-0 flex flex-col justify-between text-[8px]">
          <div className="grid grid-cols-2 gap-2 bg-slate-50 rounded-lg p-2 border border-slate-200/80">
            <div>
              <div className="text-[6.8px] uppercase tracking-wider text-slate-400 font-semibold">
                Date of Birth
              </div>
              <div className="font-semibold text-slate-800">
                {card?.dateOfBirth || 'YYYY-MM-DD'}
              </div>
            </div>
            <div>
              <div className="text-[6.8px] uppercase tracking-wider text-slate-400 font-semibold">
                Blood Group
              </div>
              <div className="font-bold text-rose-600">{card?.bloodGroup || 'O+'}</div>
            </div>
            <div className="col-span-2">
              <div className="text-[6.8px] uppercase tracking-wider text-slate-400 font-semibold">
                Emergency Contact
              </div>
              <div className="font-mono-id font-semibold text-slate-800 truncate">
                {card?.emergencyContact || '+91 00000 00000'}
              </div>
            </div>
            <div className="col-span-2">
              <div className="text-[6.8px] uppercase tracking-wider text-slate-400 font-semibold">
                Residential Address
              </div>
              <div className="text-slate-700 leading-snug line-clamp-2">
                {card?.residentialAddress || 'Student Residential Address'}
              </div>
            </div>
          </div>

          <div className="mt-1.5">
            <div
              className="text-[7px] font-bold uppercase tracking-wider mb-0.5"
              style={{ color: primary }}
            >
              Important Instructions
            </div>
            <ul className="space-y-0.5 text-[7.2px] text-slate-600 leading-tight">
              {instructionLines.map((line, i) => (
                <li key={i} className="truncate">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right QR Code Column */}
        <div className="w-[108px] shrink-0 flex flex-col items-center justify-center bg-slate-50 rounded-lg p-2 border border-slate-200/90">
          <div className="bg-white p-1.5 rounded-md border border-slate-200 shadow-xs">
            <QRCodeSVG
              value={verificationUrl}
              size={74}
              level="M"
              fgColor={primary}
              bgColor="#FFFFFF"
            />
          </div>
          <div
            className="mt-1.5 text-[7px] font-bold uppercase tracking-wider text-center"
            style={{ color: accent }}
          >
            Scan to Verify ID
          </div>
          <div className="text-[6.5px] text-slate-400 text-center leading-tight mt-0.5">
            {card?.isDemo ? 'Demo QR Record' : 'Campus QR Check'}
          </div>
        </div>
      </div>

      {/* College Contact Footer */}
      <div
        className="px-3.5 py-1.5 flex items-center justify-between text-[7.2px] border-t border-slate-200"
        style={{ backgroundColor: `${primary}0D`, color: primary }}
      >
        <span className="font-semibold truncate max-w-[300px]">
          College Contact: {card?.collegeContact || '+91 11 4089 2200 | registrar@campus.edu'}
        </span>
        <span className="font-bold shrink-0">CR80 • 85.6×53.98mm</span>
      </div>
    </div>
  );
}
