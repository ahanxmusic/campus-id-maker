import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  Save,
  Wand2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  QrCode,
  Info,
} from 'lucide-react';
import StudentForm from '../components/StudentForm';
import LiveIDCardPreview from '../components/LiveIDCardPreview';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  INITIAL_CARD_DATA,
  SAMPLE_FILL_DATA,
  validateStudentForm,
  ID_TEMPLATES,
} from '../utils/cardDefaults';

export default function GeneratorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState(INITIAL_CARD_DATA);
  const [errors, setErrors] = useState({});
  const [enabledTemplates, setEnabledTemplates] = useState(ID_TEMPLATES.map((t) => t.id));
  const [loadingRecord, setLoadingRecord] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Load default college settings & existing card if editing
  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const settingsRes = await apiRequest('/settings');
        const s = settingsRes.settings;
        if (active && s) {
          if (Array.isArray(s.enabledTemplates) && s.enabledTemplates.length > 0) {
            setEnabledTemplates(s.enabledTemplates);
          }
          if (!id) {
            setFormData((prev) => ({
              ...prev,
              collegeName: s.collegeName || prev.collegeName,
              universityName: s.universityName || prev.universityName,
              collegeAddress: s.collegeAddress || prev.collegeAddress,
              collegeContact: s.collegeContact || prev.collegeContact,
              collegeLogoUrl: s.defaultLogoUrl || prev.collegeLogoUrl,
              principalSignatureText: s.principalSignatureText || prev.principalSignatureText,
              authorizedStampText: s.authorizedStampText || prev.authorizedStampText,
              importantInstructions: s.importantInstructions || prev.importantInstructions,
              templateId: s.defaultTemplateId || prev.templateId,
            }));
          }
        }
      } catch {
        // Fallback to local defaults gracefully
      }

      if (id) {
        try {
          setLoadingRecord(true);
          const res = await apiRequest(`/cards/${id}`);
          if (active && res.card) {
            setFormData(res.card);
          }
        } catch (err) {
          if (active) {
            setStatusMessage({
              type: 'error',
              text: err.message || 'Could not load the requested ID card record.',
            });
          }
        } finally {
          if (active) setLoadingRecord(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [id]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleFillSample = () => {
    setErrors({});
    setStatusMessage({
      type: 'info',
      text: 'Filled with sample demonstration student data (marked as Demo Sample).',
    });
    setFormData((prev) => ({
      ...prev,
      ...SAMPLE_FILL_DATA,
      authorizedStampText: 'DEMO SAMPLE',
    }));
  };

  const handleReset = () => {
    setErrors({});
    setStatusMessage(null);
    setFormData(INITIAL_CARD_DATA);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: `Please fix ${Object.keys(validationErrors).length} required field(s) across the Personal, Academic, and Contact tabs.`,
      });
      return;
    }

    if (!user) {
      setStatusMessage({
        type: 'error',
        text: 'Please sign in first to save your ID card to the database. You can still export PNG/PDF below right now.',
      });
      return;
    }

    try {
      setSaving(true);
      setStatusMessage(null);

      if (id) {
        const res = await apiRequest(`/cards/${id}`, {
          method: 'PUT',
          body: JSON.stringify(formData),
        });
        setFormData(res.card);
        setStatusMessage({
          type: 'success',
          text: 'Student ID card updated and persisted to MongoDB.',
        });
      } else {
        const res = await apiRequest('/cards', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
        setFormData(res.card);
        setStatusMessage({
          type: 'success',
          text: 'ID card created and saved! Unique QR verification token generated.',
        });
        navigate(`/generator/${res.card._id}`, { replace: true });
      }
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      }
      setStatusMessage({
        type: 'error',
        text: err.message || 'Failed to save ID card.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loadingRecord) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-[#0F2557]" />
        <p className="text-sm font-medium">Loading ID Card Studio...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Page Header */}
      <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Live ID Studio
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2557] mt-1">
            {id ? 'Edit College ID Card' : 'Generate Your College ID Card'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Fill out the student details on the left and watch your CR80 ID card update live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleFillSample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
          >
            <Wand2 className="w-3.5 h-3.5" />
            Fill Sample Data
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm transition-all cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {id ? 'Save Changes' : 'Save to Dashboard'}
          </button>
        </div>
      </div>

      {/* Status Banner */}
      {statusMessage && (
        <div
          className={`no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs sm:text-sm border ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : statusMessage.type === 'info'
              ? 'bg-blue-50 border-blue-200 text-blue-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : statusMessage.type === 'info' ? (
              <Info className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span className="font-medium">{statusMessage.text}</span>
          </div>

          <div className="flex items-center gap-3">
            {!user && statusMessage.type === 'error' && (
              <Link to="/login" className="font-bold underline">
                Sign In Now
              </Link>
            )}
            {formData._id && formData.verificationToken && (
              <Link
                to={`/verify/${formData.verificationToken}`}
                className="inline-flex items-center gap-1 font-bold underline"
              >
                <QrCode className="w-3.5 h-3.5" /> Open QR Verification
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Form Column */}
        <form onSubmit={handleSave} className="no-print lg:col-span-7 space-y-4">
          <StudentForm
            formData={formData}
            onChange={handleFieldChange}
            errors={errors}
            enabledTemplates={enabledTemplates}
          />
        </form>

        {/* Live Card Preview & Export Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-22">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
            <div className="no-print flex items-center justify-between mb-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F2557]">
                  Live CR80 ID Preview
                </h3>
                <p className="text-xs text-slate-500">
                  Instant front &amp; back preview with QR verification
                </p>
              </div>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  formData.isDemo
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : formData.isOfficial
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}
              >
                {formData.isDemo ? 'Demo Sample' : formData.isOfficial ? 'Official' : 'Digital Draft'}
              </span>
            </div>

            <LiveIDCardPreview card={formData} showExportControls />

            {formData._id && (
              <div className="no-print mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  Verification ID:{' '}
                  <strong className="font-mono-id text-slate-800">
                    {formData.verificationToken}
                  </strong>
                </span>
                <Link
                  to={`/verify/${formData.verificationToken}`}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  Check QR Page →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
