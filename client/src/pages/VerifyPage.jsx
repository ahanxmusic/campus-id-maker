import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  QrCode,
  ShieldCheck,
  ShieldAlert,
  Ban,
  Search,
  Lock,
  Loader2,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function VerifyPage() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [lookupInput, setLookupInput] = useState(token || '');
  const [loading, setLoading] = useState(Boolean(token));
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setLookupInput(token || '');
    if (!token) {
      setResult(null);
      setError('');
      setLoading(false);
      return;
    }

    let active = true;
    async function verifyToken() {
      try {
        setLoading(true);
        setError('');
        const res = await apiRequest(`/verify/${encodeURIComponent(token)}`);
        if (active) {
          setResult(res.verification);
        }
      } catch (err) {
        if (active) {
          setResult(null);
          setError(err.message || 'Verification record not found.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    verifyToken();
    return () => {
      active = false;
    };
  }, [token]);

  const handleLookup = (e) => {
    e.preventDefault();
    const cleaned = lookupInput.trim();
    if (!cleaned) return;
    navigate(`/verify/${encodeURIComponent(cleaned)}`);
  };

  const statusConfig = {
    Valid: {
      icon: ShieldCheck,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      badge: 'bg-emerald-600 text-white',
      title: 'Valid Campus ID Record',
    },
    Expired: {
      icon: ShieldAlert,
      bg: 'bg-amber-50 border-amber-200 text-amber-800',
      badge: 'bg-amber-500 text-white',
      title: 'Expired Campus ID Card',
    },
    Revoked: {
      icon: Ban,
      bg: 'bg-rose-50 border-rose-200 text-rose-800',
      badge: 'bg-rose-600 text-white',
      title: 'Revoked Campus ID Card',
    },
  };

  const activeCfg = result ? statusConfig[result.status] || statusConfig.Valid : null;
  const StatusIcon = activeCfg?.icon || ShieldCheck;

  return (
    <div className="min-h-[calc(100vh-140px)] bg-gradient-to-b from-blue-50/50 to-slate-50 px-4 py-12">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0F2557] text-white flex items-center justify-center mx-auto shadow-sm">
            <QrCode className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2557]">
            QR ID Verification Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Verify student identity card authenticity instantly without exposing private student
            data.
          </p>
        </div>

        {/* Token Search Bar */}
        <form
          onSubmit={handleLookup}
          className="bg-white rounded-2xl border border-slate-200 p-2 flex items-center gap-2 shadow-xs"
        >
          <Search className="w-4 h-4 text-slate-400 ml-2.5 shrink-0" />
          <input
            type="text"
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value)}
            placeholder="Enter Verification Token (e.g., CID-DEMO-AARAV01)"
            className="flex-1 text-xs sm:text-sm px-2 py-2 focus:outline-none font-mono-id"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] cursor-pointer"
          >
            Verify
          </button>
        </form>

        {/* Quick Demo Token Pills */}
        {!token && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center space-y-2.5">
            <div className="text-xs font-semibold text-slate-500">
              Try a seeded demonstration QR verification token:
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['CID-DEMO-AARAV01', 'CID-DEMO-PRIYA03', 'CID-DEMO-ROHAN04'].map((demoTok) => (
                <button
                  key={demoTok}
                  type="button"
                  onClick={() => navigate(`/verify/${demoTok}`)}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono-id font-semibold bg-blue-50 text-[#0F2557] hover:bg-blue-100 border border-blue-200 cursor-pointer"
                >
                  {demoTok}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 flex flex-col items-center gap-3 text-slate-500">
            <Loader2 className="w-7 h-7 animate-spin text-[#0F2557]" />
            <span className="text-xs font-medium">Checking Campus ID verification registry...</span>
          </div>
        )}

        {error && !loading && (
          <div className="bg-white rounded-3xl border border-rose-200 p-8 text-center space-y-3 shadow-sm">
            <Ban className="w-10 h-10 text-rose-500 mx-auto" />
            <h2 className="font-display text-lg font-bold text-rose-800">Verification Failed</h2>
            <p className="text-xs sm:text-sm text-slate-600">{error}</p>
          </div>
        )}

        {result && !loading && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            {/* Status Banner */}
            <div className={`px-6 py-5 border-b flex items-center justify-between ${activeCfg.bg}`}>
              <div className="flex items-center gap-3">
                <StatusIcon className="w-7 h-7 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold">{activeCfg.title}</div>
                  <div className="text-[11px] font-mono-id opacity-80">
                    Token: {result.verificationToken}
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${activeCfg.badge}`}>
                {result.status}
              </span>
            </div>

            {/* Public Non-Private Fields Only */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Student Name
                  </div>
                  <div className="font-display text-base font-bold text-[#0F2557] mt-0.5">
                    {result.studentName}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Enrollment Number
                  </div>
                  <div className="font-mono-id text-sm font-bold text-slate-800 mt-1">
                    {result.enrollmentNumber}
                  </div>
                </div>

                <div className="sm:col-span-2 bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    College Name
                  </div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">
                    {result.collegeName}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Course
                  </div>
                  <div className="text-sm font-semibold text-slate-800 mt-0.5">{result.course}</div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Academic Session
                  </div>
                  <div className="text-sm font-semibold text-slate-800 mt-0.5">
                    {result.academicSession}
                  </div>
                </div>
              </div>

              {/* Demo / Official Disclaimer */}
              <div
                className={`rounded-2xl p-3.5 border text-xs flex items-start gap-2.5 ${
                  result.isDemo || !result.isOfficial
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-blue-50 border-blue-200 text-[#0F2557]'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">
                    {result.isDemo
                      ? 'Demonstration Sample Record'
                      : result.isOfficial
                      ? 'Officially Managed Record'
                      : 'Unverified Student Draft'}
                  </span>
                  <span>{result.disclaimer}</span>
                </div>
              </div>

              {/* Privacy Assurance */}
              <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  Privacy Protected: Personal contact details, residential address, DOB, and blood
                  group are hidden from public QR verification.
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2557] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Campus ID Maker
          </Link>
        </div>
      </div>
    </div>
  );
}
