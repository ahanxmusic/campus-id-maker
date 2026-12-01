import { useState } from 'react';
import {
  User,
  GraduationCap,
  Phone,
  Palette,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ImagePlus,
} from 'lucide-react';
import {
  BLOOD_GROUPS,
  COLOR_PALETTES,
  GENDERS,
  ID_TEMPLATES,
} from '../utils/cardDefaults';
import { uploadImage } from '../utils/api';
import { useAuth } from '../context/AuthContext';

function FieldLabel({ label, required, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-semibold text-slate-700 mb-1">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
  );
}

function InputField({
  id,
  label,
  required = true,
  value,
  onChange,
  error,
  type = 'text',
  placeholder = '',
  maxLength,
}) {
  return (
    <div>
      <FieldLabel label={label} required={required} htmlFor={id} />
      <input
        id={id}
        type={type}
        value={value || ''}
        onChange={(e) => onChange(id, e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full px-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
          error
            ? 'border-rose-400 focus:ring-rose-200'
            : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
        }`}
      />
      {error && <p className="mt-1 text-[11px] text-rose-600 font-medium">{error}</p>}
    </div>
  );
}

export default function StudentForm({
  formData,
  onChange,
  errors = {},
  enabledTemplates = ID_TEMPLATES.map((t) => t.id),
}) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');

  const handleImageSelect = async (event, kind) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setUploadNotice('Please select a JPG, PNG, or WEBP image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadNotice('Image must be 2 MB or smaller.');
      return;
    }

    setUploadNotice('');
    const setBusy = kind === 'photo' ? setUploadingPhoto : setUploadingLogo;
    const fieldName = kind === 'photo' ? 'photoUrl' : 'collegeLogoUrl';
    const endpoint = kind === 'photo' ? '/upload/photo' : '/upload/logo';

    try {
      setBusy(true);
      if (user) {
        const res = await uploadImage(endpoint, file);
        onChange(fieldName, res.url);
      } else {
        // Local data URL preview when guest hasn't signed in yet
        const reader = new FileReader();
        reader.onload = () => {
          onChange(fieldName, String(reader.result || ''));
        };
        reader.readAsDataURL(file);
      }
    } catch (err) {
      setUploadNotice(err.message || 'Image upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'academic', label: 'Academic', icon: GraduationCap },
    { id: 'additional', label: 'Contact', icon: Phone },
    { id: 'design', label: 'Design & Logo', icon: Palette },
  ];

  const availableTemplates = ID_TEMPLATES.filter((t) => enabledTemplates.includes(t.id));

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      {/* Section Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 bg-slate-50/70 p-1.5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F2557] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-white hover:text-[#0F2557]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {uploadNotice && (
        <div className="mx-5 mt-4 flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{uploadNotice}</span>
        </div>
      )}

      <div className="p-5 sm:p-6 space-y-5">
        {/* PERSONAL DETAILS */}
        {activeTab === 'personal' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-20 rounded-xl bg-white border border-blue-200 overflow-hidden flex items-center justify-center shrink-0">
                  {formData.photoUrl ? (
                    <img
                      src={formData.photoUrl}
                      alt="Student Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImagePlus className="w-6 h-6 text-blue-400" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F2557]">Student Photograph</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Upload a clear passport-style photo (JPG, PNG, WEBP • max 2 MB).
                  </p>
                  {formData.photoUrl && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Photo attached
                    </span>
                  )}
                </div>
              </div>
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-blue-200 text-[#0F2557] hover:bg-blue-50 shadow-xs cursor-pointer shrink-0 transition-colors">
                {uploadingPhoto ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4 text-blue-600" />
                )}
                {uploadingPhoto ? 'Uploading...' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleImageSelect(e, 'photo')}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <InputField
                  id="fullName"
                  label="Student Full Name"
                  value={formData.fullName}
                  onChange={onChange}
                  error={errors.fullName}
                  placeholder="e.g., Aarav Sharma"
                />
              </div>

              <InputField
                id="fatherName"
                label="Father's Name"
                value={formData.fatherName}
                onChange={onChange}
                error={errors.fatherName}
                placeholder="e.g., Rajesh Sharma"
              />

              <InputField
                id="motherName"
                label="Mother's Name"
                value={formData.motherName}
                onChange={onChange}
                error={errors.motherName}
                placeholder="e.g., Sunita Sharma"
              />

              <InputField
                id="dateOfBirth"
                label="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={onChange}
                error={errors.dateOfBirth}
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel label="Gender" required htmlFor="gender" />
                  <select
                    id="gender"
                    value={formData.gender || 'Male'}
                    onChange={(e) => onChange('gender', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                  >
                    {GENDERS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <FieldLabel label="Blood Group" required htmlFor="bloodGroup" />
                  <select
                    id="bloodGroup"
                    value={formData.bloodGroup || 'O+'}
                    onChange={(e) => onChange('bloodGroup', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                  >
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ACADEMIC DETAILS */}
        {activeTab === 'academic' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <InputField
                id="collegeName"
                label="College Name"
                value={formData.collegeName}
                onChange={onChange}
                error={errors.collegeName}
                placeholder="e.g., Apex Institute of Technology & Sciences"
              />
            </div>

            <div className="sm:col-span-2">
              <InputField
                id="universityName"
                label="University Name"
                value={formData.universityName}
                onChange={onChange}
                error={errors.universityName}
                placeholder="e.g., National Metropolitan University"
              />
            </div>

            <InputField
              id="enrollmentNumber"
              label="Student ID / Enrollment Number"
              value={formData.enrollmentNumber}
              onChange={onChange}
              error={errors.enrollmentNumber}
              placeholder="e.g., NMU2024CSE0142"
            />

            <InputField
              id="rollNumber"
              label="Roll Number"
              value={formData.rollNumber}
              onChange={onChange}
              error={errors.rollNumber}
              placeholder="e.g., 24CSE1042"
            />

            <InputField
              id="course"
              label="Course / Degree"
              value={formData.course}
              onChange={onChange}
              error={errors.course}
              placeholder="e.g., B.Tech (Honours)"
            />

            <InputField
              id="department"
              label="Department"
              value={formData.department}
              onChange={onChange}
              error={errors.department}
              placeholder="e.g., Computer Science & Engineering"
            />

            <InputField
              id="currentSemester"
              label="Current Semester"
              value={formData.currentSemester}
              onChange={onChange}
              error={errors.currentSemester}
              placeholder="e.g., 4th Semester"
            />

            <InputField
              id="academicSession"
              label="Academic Session"
              value={formData.academicSession}
              onChange={onChange}
              error={errors.academicSession}
              placeholder="e.g., 2025-2026"
            />

            <InputField
              id="admissionYear"
              label="Admission Year"
              value={formData.admissionYear}
              onChange={onChange}
              error={errors.admissionYear}
              placeholder="e.g., 2024"
            />

            <InputField
              id="passingYear"
              label="Passing Year"
              value={formData.passingYear}
              onChange={onChange}
              error={errors.passingYear}
              placeholder="e.g., 2028"
            />
          </div>
        )}

        {/* ADDITIONAL CONTACT DETAILS */}
        {activeTab === 'additional' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              id="mobileNumber"
              label="Mobile Number"
              value={formData.mobileNumber}
              onChange={onChange}
              error={errors.mobileNumber}
              placeholder="e.g., +91 98765 43210"
            />

            <InputField
              id="email"
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={onChange}
              error={errors.email}
              placeholder="e.g., aarav.sharma@student.edu"
            />

            <div className="sm:col-span-2">
              <FieldLabel label="Residential Address" required htmlFor="residentialAddress" />
              <textarea
                id="residentialAddress"
                rows={3}
                value={formData.residentialAddress || ''}
                onChange={(e) => onChange('residentialAddress', e.target.value)}
                placeholder="Enter full permanent or local residential address"
                className={`w-full px-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.residentialAddress
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                }`}
              />
              {errors.residentialAddress && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">
                  {errors.residentialAddress}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <InputField
                id="emergencyContact"
                label="Emergency Contact Number"
                value={formData.emergencyContact}
                onChange={onChange}
                error={errors.emergencyContact}
                placeholder="e.g., +91 98111 22334 (Parent / Guardian)"
              />
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="collegeAddress"
                label="College Campus Address (on Card Front)"
                required={false}
                value={formData.collegeAddress}
                onChange={onChange}
                placeholder="Sector 18, Institutional Area, New Delhi"
              />
              <InputField
                id="collegeContact"
                label="College Contact Info (on Card Back)"
                required={false}
                value={formData.collegeContact}
                onChange={onChange}
                placeholder="+91 11 4089 2200 | idcell@college.edu"
              />
            </div>
          </div>
        )}

        {/* DESIGN, LOGO & CUSTOMIZATION */}
        {activeTab === 'design' && (
          <div className="space-y-5">
            {/* College Logo Upload */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1 shrink-0">
                  {formData.collegeLogoUrl ? (
                    <img
                      src={formData.collegeLogoUrl}
                      alt="College Logo"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <GraduationCap className="w-6 h-6 text-[#0F2557]" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">College Emblem / Logo</h4>
                  <p className="text-[11px] text-slate-500">
                    Optional custom logo (PNG/JPG/WEBP). Default vector crest used if blank.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {formData.collegeLogoUrl && (
                  <button
                    type="button"
                    onClick={() => onChange('collegeLogoUrl', '')}
                    className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                  >
                    Remove
                  </button>
                )}
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-[#0F2557] hover:bg-blue-50 cursor-pointer">
                  {uploadingLogo ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5 text-blue-600" />
                  )}
                  Upload Logo
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageSelect(e, 'logo')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Templates */}
            <div>
              <FieldLabel label="ID Card Template" required={false} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1">
                {availableTemplates.map((tpl) => {
                  const selected = formData.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        onChange('templateId', tpl.id);
                        onChange('customColors', tpl.defaultColors);
                      }}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-100'
                          : 'border-slate-200 hover:border-blue-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0F2557]">{tpl.name}</span>
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                          style={{ backgroundColor: tpl.defaultColors.primary }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {tpl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Palettes + Pickers */}
            <div>
              <FieldLabel label="Color Theme & Custom Pickers" required={false} />
              <div className="flex flex-wrap gap-2 mt-1 mb-3">
                {COLOR_PALETTES.map((pal) => (
                  <button
                    key={pal.name}
                    type="button"
                    onClick={() =>
                      onChange('customColors', {
                        primary: pal.primary,
                        accent: pal.accent,
                        surface: pal.surface,
                      })
                    }
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: pal.primary }}
                    />
                    <span
                      className="w-3 h-3 rounded-full -ml-1"
                      style={{ backgroundColor: pal.accent }}
                    />
                    {pal.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Primary Navy
                  </label>
                  <input
                    type="color"
                    value={formData.customColors?.primary || '#0F2557'}
                    onChange={(e) =>
                      onChange('customColors', {
                        ...formData.customColors,
                        primary: e.target.value,
                      })
                    }
                    className="w-full h-8 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Accent Blue
                  </label>
                  <input
                    type="color"
                    value={formData.customColors?.accent || '#2563EB'}
                    onChange={(e) =>
                      onChange('customColors', {
                        ...formData.customColors,
                        accent: e.target.value,
                      })
                    }
                    className="w-full h-8 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Card Surface
                  </label>
                  <input
                    type="color"
                    value={formData.customColors?.surface || '#FFFFFF'}
                    onChange={(e) =>
                      onChange('customColors', {
                        ...formData.customColors,
                        surface: e.target.value,
                      })
                    }
                    className="w-full h-8 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Layout Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <FieldLabel label="Photo Frame Shape" required={false} />
                <div className="grid grid-cols-3 gap-1.5">
                  {['rounded', 'square', 'circle'].map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() =>
                        onChange('layoutOptions', {
                          ...formData.layoutOptions,
                          photoShape: shape,
                        })
                      }
                      className={`py-2 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                        formData.layoutOptions?.photoShape === shape
                          ? 'bg-[#0F2557] text-white border-[#0F2557]'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <FieldLabel label="Header Alignment" required={false} />
                <div className="grid grid-cols-2 gap-1.5">
                  {['left', 'center'].map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() =>
                        onChange('layoutOptions', {
                          ...formData.layoutOptions,
                          headerAlign: align,
                        })
                      }
                      className={`py-2 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                        formData.layoutOptions?.headerAlign === align
                          ? 'bg-[#0F2557] text-white border-[#0F2557]'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Signatures & Instructions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="principalSignatureText"
                label="Principal's Signature Label"
                required={false}
                value={formData.principalSignatureText}
                onChange={onChange}
              />
              <InputField
                id="authorizedStampText"
                label="Stamp Label"
                required={false}
                value={formData.authorizedStampText}
                onChange={onChange}
              />
            </div>

            <div>
              <FieldLabel label="Important Instructions (Card Back)" required={false} />
              <textarea
                rows={3}
                value={formData.importantInstructions || ''}
                onChange={(e) => onChange('importantInstructions', e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
