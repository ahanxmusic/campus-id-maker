import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  IdCard,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
  Download,
  QrCode,
  User,
  Loader2,
  X,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';
import LiveIDCardPreview from '../components/LiveIDCardPreview';

function StatusBadge({ status }) {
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

export default function StudentDashboardPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);
  const [stats, setStats] = useState({ total: 0, valid: 0, expired: 0, revoked: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [previewCard, setPreviewCard] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    department: user?.department || '',
    enrollmentNumber: user?.enrollmentNumber || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [cardsRes, statsRes] = await Promise.all([
        apiRequest('/cards?scope=mine'),
        apiRequest('/cards/stats?scope=mine'),
      ]);
      setCards(cardsRes.cards || []);
      setStats(statsRes);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        department: user.department || '',
        enrollmentNumber: user.enrollmentNumber || '',
      });
      fetchDashboardData();
    }
  }, [user, fetchDashboardData]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await apiRequest(`/cards/${deleteTarget._id}`, { method: 'DELETE' });
      setDeleteTarget(null);
      await fetchDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to delete draft.');
    } finally {
      setDeleting(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const res = await apiRequest('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileForm),
      });
      updateUser(res.user);
      setEditingProfile(false);
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0F2557] flex items-center justify-center mx-auto">
          <User className="w-7 h-7" />
        </div>
        <h2 className="font-display text-2xl font-extrabold text-[#0F2557]">
          Sign In to Access Your Student Dashboard
        </h2>
        <p className="text-sm text-slate-600">
          View your generated ID cards, edit student details, download PDFs, and manage drafts.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A]"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Student Workspace
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2557] mt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage your college ID drafts, download CR80 cards, and check QR verification.
          </p>
        </div>

        <Link
          to="/generator"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          Generate New ID Card
        </Link>
      </div>

      {error && (
        <div className="no-print flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Stats + Profile Grid */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Metrics */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0F2557] flex items-center justify-center mb-3">
              <IdCard className="w-5 h-5" />
            </div>
            <div className="text-2xl font-display font-extrabold text-[#0F2557]">{stats.total}</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Total ID Cards Generated</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-2xl font-display font-extrabold text-emerald-700">
              {stats.valid}
            </div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Active / Valid Cards</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-2xl font-display font-extrabold text-amber-700">
              {stats.expired + stats.revoked}
            </div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Expired / Revoked</div>
          </div>
        </div>

        {/* Student Profile Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0F2557] text-white flex items-center justify-center font-bold text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0F2557]">Student Profile</h3>
                <p className="text-[11px] text-slate-500">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditingProfile((prev) => !prev)}
              className="text-xs font-semibold text-blue-600 hover:text-[#0F2557] cursor-pointer"
            >
              {editingProfile ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {editingProfile ? (
            <form onSubmit={handleSaveProfile} className="space-y-2.5">
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Full Name"
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={profileForm.department}
                  onChange={(e) => setProfileForm((p) => ({ ...p, department: e.target.value }))}
                  placeholder="Department"
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  value={profileForm.enrollmentNumber}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, enrollmentNumber: e.target.value }))
                  }
                  placeholder="Enrollment No."
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200"
                />
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white cursor-pointer"
              >
                {savingProfile ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="bg-slate-50 rounded-xl p-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">Department</div>
                <div className="font-semibold text-slate-800 truncate mt-0.5">
                  {user.department || 'Not specified'}
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-2.5">
                <div className="text-[10px] uppercase text-slate-400 font-semibold">
                  Enrollment ID
                </div>
                <div className="font-mono-id font-semibold text-slate-800 truncate mt-0.5">
                  {user.enrollmentNumber || 'Not specified'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recently Generated Cards */}
      <div className="no-print space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0F2557]">
            Recently Generated ID Cards
          </h2>
          <span className="text-xs text-slate-500">{cards.length} record(s)</span>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center gap-2 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-[#0F2557]" />
            <span className="text-xs">Loading your saved ID cards...</span>
          </div>
        ) : cards.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
            <IdCard className="w-10 h-10 text-blue-400 mx-auto" />
            <h3 className="font-display text-base font-bold text-[#0F2557]">
              No ID Cards Generated Yet
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Create your first smart college identity card in the live studio and export it in
              CR80 PDF or high-resolution PNG.
            </p>
            <Link
              to="/generator"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A]"
            >
              <Plus className="w-4 h-4" /> Create Your First Card
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((card) => (
              <div
                key={card._id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Top Strip */}
                <div
                  className="px-4 py-3 text-white flex items-center justify-between"
                  style={{ backgroundColor: card.customColors?.primary || '#0F2557' }}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{card.collegeName}</div>
                    <div className="text-[10px] opacity-80 font-mono-id">
                      {card.enrollmentNumber}
                    </div>
                  </div>
                  <StatusBadge status={card.status} />
                </div>

                {/* Body */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-14 rounded-xl bg-blue-50 border border-blue-100 overflow-hidden flex items-center justify-center shrink-0">
                      {card.photoUrl ? (
                        <img
                          src={card.photoUrl}
                          alt={card.fullName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm text-[#0F2557] truncate">
                        {card.fullName}
                      </h3>
                      <p className="text-xs text-slate-600 truncate">
                        {card.course} • {card.department}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Roll: <span className="font-mono-id text-slate-600">{card.rollNumber}</span>{' '}
                        • {card.academicSession}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                    <span className="text-slate-500">
                      Type:{' '}
                      <strong className="text-slate-700">
                        {card.isDemo ? 'Demo Sample' : card.isOfficial ? 'Official' : 'Digital Draft'}
                      </strong>
                    </span>
                    <Link
                      to={`/verify/${card.verificationToken}`}
                      className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Verify
                    </Link>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/generator/${card._id}`)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white border border-transparent hover:border-slate-200 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-blue-600" /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewCard(card)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0F2557] bg-blue-50 hover:bg-blue-100 border border-blue-200 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Preview / Export
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(card)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview & Download Modal */}
      {previewCard && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-8">
            <div className="no-print flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F2557]">
                  {previewCard.fullName} — CR80 ID Card
                </h3>
                <p className="text-xs text-slate-500">
                  Enrollment: {previewCard.enrollmentNumber} • Status: {previewCard.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCard(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <LiveIDCardPreview card={previewCard} showExportControls />
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#0F2557]">
              Delete Generated ID Card?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete the ID card draft for{' '}
              <strong>{deleteTarget.fullName}</strong> ({deleteTarget.enrollmentNumber})? This
              action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Delete Draft'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
