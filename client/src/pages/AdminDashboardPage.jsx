import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Upload,
  Palette,
  Users,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Loader2,
  X,
  Save,
  QrCode,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiRequest, uploadImage } from '../utils/api';
import {
  INITIAL_CARD_DATA,
  ID_TEMPLATES,
  validateStudentForm,
} from '../utils/cardDefaults';
import StudentForm from '../components/StudentForm';
import LiveIDCardPreview from '../components/LiveIDCardPreview';

function AdminStatusBadge({ status }) {
  const styles =
    status === 'Valid'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : status === 'Expired'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${styles}`}>
      {status}
    </span>
  );
}

export default function AdminDashboardPage() {
  const { user, login } = useAuth();

  // Inline Admin Login state if not logged in as admin
  const [adminCreds, setAdminCreds] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeSection, setActiveSection] = useState('students'); // 'students' | 'branding' | 'templates'
  const [cards, setCards] = useState([]);
  const [stats, setStats] = useState({ total: 0, valid: 0, expired: 0, revoked: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  // Modals
  const [viewingCard, setViewingCard] = useState(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [modalForm, setModalForm] = useState(INITIAL_CARD_DATA);
  const [modalErrors, setModalErrors] = useState({});
  const [savingModal, setSavingModal] = useState(false);

  // Settings & Templates
  const [settings, setSettings] = useState({
    collegeName: '',
    universityName: '',
    collegeAddress: '',
    collegeContact: '',
    defaultLogoUrl: '',
    principalSignatureText: '',
    authorizedStampText: '',
    importantInstructions: '',
    defaultTemplateId: 'classic-navy',
    enabledTemplates: ID_TEMPLATES.map((t) => t.id),
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const isAdmin = user?.role === 'admin';

  const fetchAdminData = useCallback(async () => {
    if (!isAdmin) return;
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (statusFilter) params.set('status', statusFilter);

      const [cardsRes, statsRes, settingsRes] = await Promise.all([
        apiRequest(`/cards?${params.toString()}`),
        apiRequest('/cards/stats'),
        apiRequest('/settings'),
      ]);

      setCards(cardsRes.cards || []);
      setStats(statsRes);
      if (settingsRes.settings) {
        setSettings(settingsRes.settings);
      }
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed to load admin records.' });
    } finally {
      setLoading(false);
    }
  }, [isAdmin, search, statusFilter]);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      setLoggingIn(true);
      await login({
        email: adminCreds.email,
        password: adminCreds.password,
        expectedRole: 'admin',
      });
    } catch (err) {
      setLoginError(err.message || 'Admin authentication failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleStatusChange = async (cardId, nextStatus) => {
    try {
      await apiRequest(`/cards/${cardId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus, isOfficial: true }),
      });
      setNotice({
        type: 'success',
        text: `Card verification status updated to "${nextStatus}".`,
      });
      await fetchAdminData();
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed to change card status.' });
    }
  };

  const handleDeleteCard = async (card) => {
    if (!window.confirm(`Delete student record for ${card.fullName} (${card.enrollmentNumber})?`)) {
      return;
    }
    try {
      await apiRequest(`/cards/${card._id}`, { method: 'DELETE' });
      setNotice({ type: 'success', text: `Deleted record for ${card.fullName}.` });
      await fetchAdminData();
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed to delete student record.' });
    }
  };

  const openAddStudentModal = () => {
    setEditingId(null);
    setModalErrors({});
    setModalForm({
      ...INITIAL_CARD_DATA,
      collegeName: settings.collegeName || INITIAL_CARD_DATA.collegeName,
      universityName: settings.universityName || INITIAL_CARD_DATA.universityName,
      collegeAddress: settings.collegeAddress || INITIAL_CARD_DATA.collegeAddress,
      collegeContact: settings.collegeContact || INITIAL_CARD_DATA.collegeContact,
      collegeLogoUrl: settings.defaultLogoUrl || '',
      principalSignatureText:
        settings.principalSignatureText || INITIAL_CARD_DATA.principalSignatureText,
      authorizedStampText: settings.authorizedStampText || 'OFFICIAL SEAL',
      importantInstructions:
        settings.importantInstructions || INITIAL_CARD_DATA.importantInstructions,
      templateId: settings.defaultTemplateId || 'classic-navy',
      isOfficial: true,
      isDemo: false,
    });
    setFormModalOpen(true);
  };

  const openEditStudentModal = (card) => {
    setEditingId(card._id);
    setModalErrors({});
    setModalForm(card);
    setFormModalOpen(true);
  };

  const handleSaveStudentModal = async () => {
    const errs = validateStudentForm(modalForm);
    if (Object.keys(errs).length > 0) {
      setModalErrors(errs);
      setNotice({
        type: 'error',
        text: `Please complete all required fields (${Object.keys(errs).length} missing/invalid).`,
      });
      return;
    }
    try {
      setSavingModal(true);
      if (editingId) {
        await apiRequest(`/cards/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(modalForm),
        });
        setNotice({ type: 'success', text: 'Student record updated successfully.' });
      } else {
        await apiRequest('/cards', {
          method: 'POST',
          body: JSON.stringify({ ...modalForm, isOfficial: true, isDemo: false }),
        });
        setNotice({ type: 'success', text: 'New student record added & ID card generated.' });
      }
      setFormModalOpen(false);
      await fetchAdminData();
    } catch (err) {
      if (err.errors) setModalErrors(err.errors);
      setNotice({ type: 'error', text: err.message || 'Failed to save student record.' });
    } finally {
      setSavingModal(false);
    }
  };

  const handleOfficialLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingLogo(true);
      const res = await uploadImage('/upload/official-logo', file);
      const updated = { ...settings, defaultLogoUrl: res.url };
      setSettings(updated);
      await apiRequest('/settings', {
        method: 'PUT',
        body: JSON.stringify({ defaultLogoUrl: res.url }),
      });
      setNotice({ type: 'success', text: 'Official college logo uploaded and saved.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Logo upload failed.' });
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSavingSettings(true);
      const res = await apiRequest('/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      setSettings(res.settings);
      setNotice({ type: 'success', text: 'College branding and template settings saved.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed to save settings.' });
    } finally {
      setSavingSettings(false);
    }
  };

  const toggleTemplateEnabled = (templateId) => {
    setSettings((prev) => {
      const current = prev.enabledTemplates || [];
      const exists = current.includes(templateId);
      if (exists && current.length === 1) {
        return prev; // Keep at least 1 template enabled
      }
      const next = exists ? current.filter((id) => id !== templateId) : [...current, templateId];
      const nextDefault = next.includes(prev.defaultTemplateId) ? prev.defaultTemplateId : next[0];
      return { ...prev, enabledTemplates: next, defaultTemplateId: nextDefault };
    });
  };

  // Admin Login Gate
  if (!isAdmin) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-[#0F2557] px-6 py-6 text-white">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-sky-300" />
              <h1 className="font-display text-xl font-extrabold">Admin Control Panel Login</h1>
            </div>
            <p className="text-xs text-blue-200 mt-1">
              {user
                ? 'Your current session is a student account. Sign in with administrator credentials.'
                : 'Authorized administrators only. Manage students, logos, templates, and ID validity.'}
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="p-6 space-y-4">
            {loginError && (
              <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2.5">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={adminCreds.email}
                onChange={(e) => setAdminCreds((p) => ({ ...p, email: e.target.value }))}
                placeholder="admin@campusid.edu"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={adminCreds.password}
                onChange={(e) => setAdminCreds((p) => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer"
            >
              {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
              Sign In to Admin Panel
            </button>

            <button
              type="button"
              onClick={() =>
                setAdminCreds({ email: 'admin@campusid.edu', password: 'Admin@123' })
              }
              className="w-full py-2 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 cursor-pointer"
            >
              Use Demo Admin Credentials (admin@campusid.edu)
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
            <ShieldCheck className="w-4 h-4" /> Authorized Administrator Panel
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2557] mt-1">
            Campus ID Management Console
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Add/edit students, activate or revoke QR verification status, upload logos, and manage
            templates.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddStudentModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Student Record
        </button>
      </div>

      {/* Stats */}
      <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Students</span>
            <Users className="w-4 h-4 text-[#0F2557]" />
          </div>
          <div className="text-2xl font-display font-extrabold text-[#0F2557] mt-2">
            {stats.total}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Valid IDs</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-display font-extrabold text-emerald-700 mt-2">
            {stats.valid}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Expired IDs</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-display font-extrabold text-amber-700 mt-2">
            {stats.expired}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Revoked IDs</span>
            <Ban className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-display font-extrabold text-rose-700 mt-2">
            {stats.revoked}
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="no-print flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveSection('students')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSection === 'students'
              ? 'bg-[#0F2557] text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" /> Students &amp; ID Cards
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('branding')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSection === 'branding'
              ? 'bg-[#0F2557] text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Upload className="w-4 h-4" /> College Logo &amp; Branding
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('templates')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSection === 'templates'
              ? 'bg-[#0F2557] text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Palette className="w-4 h-4" /> Manage ID Templates
        </button>
      </div>

      {notice && (
        <div
          className={`no-print flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs font-medium border ${
            notice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* SECTION 1: STUDENTS & ID CARDS */}
      {activeSection === 'students' && (
        <div className="no-print bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Search & Filters */}
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by student name, roll number, or enrollment no..."
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              {['', 'Valid', 'Expired', 'Revoked'].map((st) => (
                <button
                  key={st || 'All'}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    statusFilter === st
                      ? 'bg-blue-50 text-[#0F2557] border-blue-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {st || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#0F2557]" />
              <span className="text-xs">Loading student directory...</span>
            </div>
          ) : cards.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-500">
              No student records matched your search criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4 font-bold">Student</th>
                    <th className="py-3 px-4 font-bold">Enrollment / Roll</th>
                    <th className="py-3 px-4 font-bold">Course &amp; Dept</th>
                    <th className="py-3 px-4 font-bold">QR Status (Admin Control)</th>
                    <th className="py-3 px-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {cards.map((card) => (
                    <tr key={card._id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#0F2557]">{card.fullName}</div>
                        <div className="text-[11px] text-slate-500">{card.email}</div>
                        {card.isDemo && (
                          <span className="inline-block mt-0.5 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            Demo Sample
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono-id font-semibold text-slate-800">
                          {card.enrollmentNumber}
                        </div>
                        <div className="text-[11px] text-slate-500">Roll: {card.rollNumber}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-700">{card.course}</div>
                        <div className="text-[11px] text-slate-500">{card.department}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <AdminStatusBadge status={card.status} />
                          <select
                            aria-label={`Change status for ${card.fullName}`}
                            value={card.status}
                            onChange={(e) => handleStatusChange(card._id, e.target.value)}
                            className="px-2 py-1 text-[11px] rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 cursor-pointer"
                          >
                            <option value="Valid">Set Valid</option>
                            <option value="Expired">Set Expired</option>
                            <option value="Revoked">Revoke ID</option>
                          </select>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/verify/${card.verificationToken}`}
                            title="Open Public QR Verification"
                            className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <QrCode className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setViewingCard(card)}
                            title="View Generated ID Card"
                            className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-[#0F2557] cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(card)}
                            title="Edit Student Details"
                            className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCard(card)}
                            title="Delete Student Record"
                            className="p-2 rounded-lg text-slate-600 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: COLLEGE LOGO & BRANDING */}
      {activeSection === 'branding' && (
        <form
          onSubmit={handleSaveSettings}
          className="no-print bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white border border-blue-200 flex items-center justify-center overflow-hidden p-1.5">
                {settings.defaultLogoUrl ? (
                  <img
                    src={settings.defaultLogoUrl}
                    alt="Official College Logo"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ShieldCheck className="w-7 h-7 text-[#0F2557]" />
                )}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0F2557]">
                  Default Institutional College Logo
                </h3>
                <p className="text-xs text-slate-600">
                  Pre-populates on new ID cards created in the generator and admin console.
                </p>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer shrink-0">
              {uploadingLogo ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              {uploadingLogo ? 'Uploading...' : 'Upload College Logo'}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleOfficialLogoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Default College Name
              </label>
              <input
                type="text"
                value={settings.collegeName || ''}
                onChange={(e) => setSettings((p) => ({ ...p, collegeName: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Default University Name
              </label>
              <input
                type="text"
                value={settings.universityName || ''}
                onChange={(e) => setSettings((p) => ({ ...p, universityName: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                College Campus Address
              </label>
              <input
                type="text"
                value={settings.collegeAddress || ''}
                onChange={(e) => setSettings((p) => ({ ...p, collegeAddress: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                College Contact Info
              </label>
              <input
                type="text"
                value={settings.collegeContact || ''}
                onChange={(e) => setSettings((p) => ({ ...p, collegeContact: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Principal&apos;s Signature Text
              </label>
              <input
                type="text"
                value={settings.principalSignatureText || ''}
                onChange={(e) =>
                  setSettings((p) => ({ ...p, principalSignatureText: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Authorized Stamp Label
              </label>
              <input
                type="text"
                value={settings.authorizedStampText || ''}
                onChange={(e) => setSettings((p) => ({ ...p, authorizedStampText: e.target.value }))}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Default Important Instructions (Back Side)
              </label>
              <textarea
                rows={3}
                value={settings.importantInstructions || ''}
                onChange={(e) =>
                  setSettings((p) => ({ ...p, importantInstructions: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer"
          >
            {savingSettings ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Branding Settings
          </button>
        </form>
      )}

      {/* SECTION 3: MANAGE TEMPLATES */}
      {activeSection === 'templates' && (
        <form
          onSubmit={handleSaveSettings}
          className="no-print bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5"
        >
          <div>
            <h3 className="font-display text-base font-bold text-[#0F2557]">
              Manage Available ID Card Templates
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Enable or disable templates shown to students in the live generator and select the
              campus default.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ID_TEMPLATES.map((tpl) => {
              const enabled = (settings.enabledTemplates || []).includes(tpl.id);
              const isDefault = settings.defaultTemplateId === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    enabled ? 'border-blue-200 bg-blue-50/30' : 'border-slate-200 bg-slate-50 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3.5 h-3.5 rounded-full"
                          style={{ backgroundColor: tpl.defaultColors.primary }}
                        />
                        <h4 className="font-display text-sm font-bold text-[#0F2557]">{tpl.name}</h4>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{tpl.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTemplateEnabled(tpl.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        enabled
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      {enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Palette: {tpl.defaultColors.primary} / {tpl.defaultColors.accent}
                    </span>
                    {enabled && (
                      <button
                        type="button"
                        onClick={() => setSettings((p) => ({ ...p, defaultTemplateId: tpl.id }))}
                        className={`text-[11px] font-bold cursor-pointer ${
                          isDefault ? 'text-[#0F2557]' : 'text-blue-600 hover:underline'
                        }`}
                      >
                        {isDefault ? '✓ Default Template' : 'Set as Default'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer"
          >
            {savingSettings ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Template Configuration
          </button>
        </form>
      )}

      {/* VIEW GENERATED CARD MODAL */}
      {viewingCard && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-8">
            <div className="no-print flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F2557]">
                  {viewingCard.fullName} — Generated ID Card
                </h3>
                <p className="text-xs text-slate-500">
                  {viewingCard.enrollmentNumber} • Status: {viewingCard.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingCard(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <LiveIDCardPreview card={viewingCard} showExportControls />
          </div>
        </div>
      )}

      {/* ADD / EDIT STUDENT MODAL */}
      {formModalOpen && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-50 rounded-3xl max-w-3xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-[#0F2557]">
                {editingId ? 'Edit Student ID Record' : 'Add New Student & Generate ID'}
              </h3>
              <button
                type="button"
                onClick={() => setFormModalOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <StudentForm
              formData={modalForm}
              onChange={(field, value) => {
                setModalForm((p) => ({ ...p, [field]: value }));
                if (modalErrors[field]) {
                  setModalErrors((prev) => {
                    const copy = { ...prev };
                    delete copy[field];
                    return copy;
                  });
                }
              }}
              errors={modalErrors}
              enabledTemplates={settings.enabledTemplates || ID_TEMPLATES.map((t) => t.id)}
            />

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingModal}
                onClick={handleSaveStudentModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer disabled:opacity-60"
              >
                {savingModal ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {editingId ? 'Update Student Record' : 'Create Student & Issue ID'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
